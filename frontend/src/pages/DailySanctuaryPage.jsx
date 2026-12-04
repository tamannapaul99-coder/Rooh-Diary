import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../api/client';
import { useAuth } from '../context/AuthContext';
import EntryDetailModal, { formatEntryDate } from '../components/EntryDetailModal';
import SeoHead from '../components/SeoHead';

const MOOD_PILLS = [
  { label: 'Quiet', bg: 'bg-[#E8EFEA]', text: 'text-[#2F4D3C]', dot: 'bg-[#7A9A85]' },
  { label: 'Fragile', bg: 'bg-[#EDE8F2]', text: 'text-[#4B4359]', dot: 'bg-[#8F81A3]' },
  { label: 'Grateful', bg: 'bg-[#F7EFE6]', text: 'text-[#534436]', dot: 'bg-[#D8A77E]' },
  { label: 'Heavy', bg: 'bg-[#E6EAEB]', text: 'text-[#364245]', dot: 'bg-[#7A8E91]' },
  { label: 'Yearning', bg: 'bg-[#F5ECEB]', text: 'text-[#593F3E]', dot: 'bg-[#B88684]' },
];

const ENTRY_MOOD_BADGE = {
  Quiet: { bg: 'bg-[#E8EFEA]', text: 'text-[#2F4D3C]', dot: 'bg-primary' },
  Fragile: { bg: 'bg-[#EDE8F2]', text: 'text-[#4B4359]', dot: 'bg-[#8F81A3]' },
  Grateful: { bg: 'bg-[#F7EFE6]', text: 'text-[#534436]', dot: 'bg-[#D8A77E]' },
  Heavy: { bg: 'bg-[#E6EAEB]', text: 'text-[#364245]', dot: 'bg-[#7A8E91]' },
  Yearning: { bg: 'bg-[#F5ECEB]', text: 'text-[#593F3E]', dot: 'bg-[#B88684]' },
  Reflective: { bg: 'bg-[#EDE8F2]', text: 'text-[#4B4359]', dot: 'bg-[#8F81A3]' },
  Hopeful: { bg: 'bg-[#E8EFEA]', text: 'text-[#2F4D3C]', dot: 'bg-primary' },
  Vulnerable: { bg: 'bg-[#F5ECEB]', text: 'text-[#593F3E]', dot: 'bg-[#B88684]' },
  Tired: { bg: 'bg-[#E6EAEB]', text: 'text-[#364245]', dot: 'bg-[#7A8E91]' },
};

function getTimeGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

export default function DailySanctuaryPage() {
  const navigate = useNavigate();
  const { user, showToast } = useAuth();

  const [entries, setEntries] = useState([]);
  const [allCount, setAllCount] = useState(0);
  const [memoryHighlight, setMemoryHighlight] = useState(null);
  const [todayMomentsCount, setTodayMomentsCount] = useState(4);
  const [dailyInquiry, setDailyInquiry] = useState(
    'What thought has been lingering in the back of your mind?'
  );
  const [selectedMood, setSelectedMood] = useState('');
  const [breathText, setBreathText] = useState('Breathe');
  const [isBreathing, setIsBreathing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [activeEntry, setActiveEntry] = useState(null);

  const breathTimers = useRef([]);

  const fetchSanctuaryData = useCallback(async () => {
    try {
      const [entriesRes, tapestryRes] = await Promise.all([
        api.get('/entries'),
        api.get('/moods/tapestry'),
      ]);
      setEntries(entriesRes.data.entries || []);
      setAllCount(entriesRes.data.allCount || 0);
      setMemoryHighlight(entriesRes.data.memoryHighlight || null);
      setTodayMomentsCount(entriesRes.data.todayMomentsCount || 4);
      if (entriesRes.data.dailyInquiry) {
        setDailyInquiry(entriesRes.data.dailyInquiry);
      }
      if (tapestryRes.data.todayMood?.mood) {
        setSelectedMood(tapestryRes.data.todayMood.mood);
      }
    } catch (err) {
      console.error('Failed to load sanctuary:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (user) {
      fetchSanctuaryData();
    }
    return () => {
      breathTimers.current.forEach((id) => clearTimeout(id));
    };
  }, [user, fetchSanctuaryData]);

  const handleBreatheToggle = () => {
    breathTimers.current.forEach((id) => clearTimeout(id));
    breathTimers.current = [];

    if (isBreathing) {
      setIsBreathing(false);
      setBreathText('Breathe');
      return;
    }

    setIsBreathing(true);
    setBreathText('Inhale...');
    breathTimers.current.push(
      setTimeout(() => setBreathText('Hold...'), 3000),
      setTimeout(() => setBreathText('Exhale...'), 6000),
      setTimeout(() => {
        setBreathText('Breathe');
        setIsBreathing(false);
      }, 9000)
    );
  };

  const handleSelectMood = async (moodLabel) => {
    setSelectedMood(moodLabel);
    try {
      await api.post('/moods', { mood: moodLabel });
      showToast(`Heart checked in as ${moodLabel}.`, 'spa');
    } catch {
      showToast('Could not record mood right now.', 'error');
    }
  };

  const handleToggleBookmark = async (entryId, e) => {
    if (e) e.stopPropagation();
    try {
      const { data } = await api.patch(`/entries/${entryId}/bookmark`);
      setEntries((prev) =>
        prev.map((item) => (item._id === entryId ? data.entry : item))
      );
      if (activeEntry?._id === entryId) {
        setActiveEntry(data.entry);
      }
      showToast(
        data.entry.isBookmarked ? 'Page tucked into bookmarks.' : 'Bookmark lifted softly.',
        'bookmark'
      );
    } catch {
      showToast('Could not update bookmark.', 'error');
    }
  };

  const handleDeleteEntry = async (entryId) => {
    try {
      await api.delete(`/entries/${entryId}`);
      setActiveEntry(null);
      setEntries((prev) => prev.filter((item) => item._id !== entryId));
      setAllCount((c) => Math.max(0, c - 1));
      showToast('Reflection dissolved into ash and released.', 'mode_heat');
    } catch {
      showToast('Could not dissolve page.', 'error');
    }
  };

  const renderEntryCard = (entry, idx) => {
    const badge = ENTRY_MOOD_BADGE[entry.mood] || ENTRY_MOOD_BADGE.Quiet;
    const isQuoteStyle = idx === 0;

    return (
      <article
        key={entry._id}
        onClick={() => setActiveEntry(entry)}
        className="p-5 rounded-2xl bg-surface-container-lowest shadow-sm flex flex-col space-y-3 transition-transform hover:-translate-y-0.5 duration-200 cursor-pointer"
      >
        <div className="flex items-start justify-between gap-2">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-label-sm text-label-sm text-tertiary">
                {formatEntryDate(entry.recordedAt || entry.createdAt)}
              </span>
              <span
                className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium ${badge.bg} ${badge.text}`}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${badge.dot}`} />
                {entry.mood}
              </span>
            </div>
            <h3 className="font-headline-md text-headline-md text-on-surface mt-1">
              {entry.title}
            </h3>
          </div>

          {entry.ambience ? (
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface-container-low text-primary text-[11px] font-medium shrink-0">
              <span className="material-symbols-outlined text-[14px]">water_drop</span>
              <span>{entry.ambience}</span>
            </div>
          ) : (
            <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-surface-container-low text-on-surface-variant/80 shrink-0">
              <span className="material-symbols-outlined text-[13px] text-primary">lock</span>
              <span className="font-label-sm text-[10px] uppercase tracking-wider font-semibold">
                Strictly Private
              </span>
            </div>
          )}
        </div>

        <p
          className={
            isQuoteStyle
              ? 'font-quote text-quote text-on-surface-variant/90 leading-relaxed italic line-clamp-3'
              : 'font-body-md text-body-md text-on-surface-variant leading-relaxed line-clamp-3'
          }
        >
          {isQuoteStyle ? `“${entry.content}”` : entry.content}
        </p>

        <div className="flex items-center justify-between pt-1">
          <div className="flex items-center gap-1.5 flex-wrap">
            {entry.tags?.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-0.5 rounded-full bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm"
              >
                #{tag}
              </span>
            ))}
          </div>

          <button
            type="button"
            aria-label="Bookmark entry"
            onClick={(e) => handleToggleBookmark(entry._id, e)}
            className="p-1 rounded-full hover:bg-surface-container-low transition-colors"
          >
            <span
              className={`material-symbols-outlined text-[18px] transition-colors ${
                entry.isBookmarked
                  ? 'text-primary material-symbols-filled'
                  : 'text-outline-variant hover:text-primary'
              }`}
            >
              bookmark
            </span>
          </button>
        </div>
      </article>
    );
  };

  const firstEntry = entries[0];
  const remainingEntries = entries.slice(1, 3);

  return (
    <>
      <SeoHead
        title="My Sanctuary Journal | Rooh Diary"
        description="Private emotional sanctuary dashboard."
        path="/journal"
        noindex
      />
      <div className="flex flex-col w-full max-w-2xl mx-auto px-margin pb-10 space-y-space-xl">
      {/* Atmospheric Greeting & Breathing Anchor */}
      <section className="flex flex-col pt-2">
        <div className="flex items-center justify-between mb-2">
          <button
            type="button"
            onClick={handleBreatheToggle}
            className="flex items-center gap-1 text-primary cursor-pointer hover:opacity-80 transition-opacity"
          >
            <span className="material-symbols-outlined text-[18px] animate-pulse">air</span>
            <span className="font-label-sm text-label-sm font-medium">{breathText}</span>
          </button>
        </div>

        <h1 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface tracking-tight mt-1">
          {getTimeGreeting()}, {user?.name || 'Noor'}.
        </h1>

        {/* Interactive Subtle Breathing Stone/Droplet */}
        <div
          onClick={handleBreatheToggle}
          className="relative mt-5 p-4 rounded-2xl bg-surface-container-low shadow-sm flex items-center gap-4 overflow-hidden group cursor-pointer"
        >
          <div className="relative w-12 h-12 flex-shrink-0 flex items-center justify-center">
            <div
              className={`absolute inset-0 rounded-full bg-primary-fixed-dim/40 animate-ping ${
                isBreathing ? 'opacity-60' : 'opacity-30'
              }`}
            />
            <div
              className={`w-10 h-10 rounded-[50%_50%_50%_15%] rotate-45 bg-primary-container/80 flex items-center justify-center shadow-inner transition-transform duration-700 ${
                isBreathing ? 'scale-110' : 'group-hover:scale-105'
              }`}
            >
              <div className="w-2.5 h-2.5 rounded-full bg-surface-container-lowest shadow-sm -rotate-45" />
            </div>
          </div>

          <div className="flex flex-col">
            <span className="font-label-md text-label-md text-primary font-medium tracking-wide">
              Sanctuary Rhythm
            </span>
            <span className="font-body-sm text-body-sm text-on-surface-variant">
              {isBreathing
                ? `${breathText} Gently settle into this moment.`
                : `${todayMomentsCount} quiet moments today`}
            </span>
          </div>
        </div>
      </section>

      {/* Emotional Weather Check-In */}
      <section className="flex flex-col -mx-margin">
        <div className="flex items-center justify-between px-margin mb-3">
          <h2 className="font-headline-sm text-headline-sm text-on-surface">
            How is your heart feeling today?
          </h2>
        </div>

        <div className="flex gap-2.5 overflow-x-auto px-margin no-scrollbar py-1">
          {MOOD_PILLS.map((pill) => {
            const active = selectedMood === pill.label;
            return (
              <button
                key={pill.label}
                type="button"
                onClick={() => handleSelectMood(pill.label)}
                className={`flex-shrink-0 flex items-center gap-2 px-4 py-2 rounded-full ${pill.bg} ${
                  pill.text
                } text-label-lg font-label-lg transition-all duration-300 shadow-sm active:scale-95 ${
                  active ? 'ring-2 ring-primary font-bold' : ''
                }`}
              >
                <span className={`w-2 h-2 rounded-full ${pill.dot}`} />
                <span>{pill.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Mindful Prompt Card (Almond Ambient Wash) */}
      <section className="rounded-2xl bg-gradient-to-br from-tertiary-fixed/30 to-surface-container-low p-6 shadow-sm relative overflow-hidden">
        <div className="absolute -right-8 -bottom-8 w-32 h-32 rounded-full bg-tertiary-fixed-dim/20 blur-2xl pointer-events-none" />
        <div className="flex items-center gap-2 text-tertiary mb-2">
          <span className="material-symbols-outlined text-[18px]">spa</span>
          <span className="font-label-sm text-label-sm uppercase tracking-wider font-semibold">
            Gentle Inquiry
          </span>
        </div>
        <p className="font-headline-md text-headline-md text-on-surface leading-snug">
          “{dailyInquiry}”
        </p>
        <div className="mt-5 flex items-center justify-between">
          <Link
            to="/write"
            state={{ prompt: dailyInquiry }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary-container text-on-primary font-label-lg text-label-lg shadow-sm hover:bg-primary transition-all duration-200 active:scale-95"
          >
            <span>Pour it out…</span>
            <span className="material-symbols-outlined text-[16px]">draw</span>
          </Link>
        </div>
      </section>

      {/* Timeline of Private Journal Entries */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h2 className="font-headline-sm text-headline-sm text-on-surface">Sanctuary Pages</h2>
            <span className="px-2 py-0.5 rounded-full bg-surface-container text-tertiary font-label-sm text-label-sm">
              {allCount} recorded
            </span>
          </div>
          <Link
            to="/scrolls"
            className="text-primary font-label-md text-label-md hover:underline flex items-center gap-0.5"
          >
            <span>Past scrolls</span>
            <span className="material-symbols-outlined text-[14px]">chevron_right</span>
          </Link>
        </div>

        {loading ? (
          <div className="space-y-4">
            {[1, 2].map((skeleton) => (
              <div
                key={skeleton}
                className="p-5 rounded-2xl bg-surface-container-lowest shadow-sm animate-pulse h-36"
              />
            ))}
          </div>
        ) : entries.length === 0 && !memoryHighlight ? (
          <div className="p-6 rounded-2xl bg-surface-container-lowest shadow-sm text-center space-y-3">
            <p className="font-quote text-quote text-on-surface-variant italic">
              “Your sanctuary awaits its first quiet page.”
            </p>
            <button
              type="button"
              onClick={() => navigate('/write')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary-container text-on-primary font-label-lg text-label-lg"
            >
              <span>Begin a page</span>
            </button>
          </div>
        ) : (
          <>
            {firstEntry && renderEntryCard(firstEntry, 0)}

            {memoryHighlight && (
              <article
                onClick={() =>
                  navigate('/write', {
                    state: {
                      prompt: memoryHighlight.content,
                      defaultTitle: 'Honoring a quiet memory',
                    },
                  })
                }
                className="p-5 rounded-2xl bg-secondary-container/40 text-on-secondary-container shadow-sm relative overflow-hidden cursor-pointer hover:bg-secondary-container/50 transition-colors"
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="material-symbols-outlined text-[18px] text-secondary">
                    history_edu
                  </span>
                  <span className="font-label-sm text-label-sm font-semibold tracking-wide uppercase text-secondary">
                    {memoryHighlight.memoryDateLabel || 'One year ago today — March 29'}
                  </span>
                </div>
                <div className="p-4 rounded-xl bg-surface-container-lowest/80 backdrop-blur-sm mt-1 shadow-sm">
                  <p className="font-quote text-quote text-on-surface leading-relaxed italic">
                    “{memoryHighlight.content}”
                  </p>
                </div>
              </article>
            )}

            {remainingEntries.map((entry, idx) => renderEntryCard(entry, idx + 1))}
          </>
        )}
      </section>

      <EntryDetailModal
        entry={activeEntry}
        onClose={() => setActiveEntry(null)}
        onToggleBookmark={(id) => handleToggleBookmark(id)}
        onDelete={handleDeleteEntry}
      />
    </div>
    </>
  );
}

import React, { useCallback, useEffect, useState } from 'react';
import { api } from '../api/client';
import { useAuth } from '../context/AuthContext';
import SeoHead from '../components/SeoHead';

const FILTER_PILLS = [
  { id: 'all', label: 'All Whispers' },
  { id: 'grief', label: 'Grief & Loss' },
  { id: 'solace', label: 'Quiet Solace' },
  { id: 'letters', label: 'Unsent Letters' },
  { id: 'midnight', label: 'Midnight Thoughts' },
  { id: 'hope', label: 'Late-Blooming Hope' },
];

const TOPIC_CHIPS = [
  { id: 'letters', label: 'Unsent Letters' },
  { id: 'solace', label: 'Quiet Solace' },
  { id: 'grief', label: 'Grief & Loss' },
  { id: 'midnight', label: 'Midnight Thoughts' },
  { id: 'hope', label: 'Late-Blooming Hope' },
];

const THEME_STYLES = {
  lavender: {
    card: 'bg-secondary-container/40',
    iconBg: 'bg-secondary-container text-on-secondary-container',
    gradient: 'from-secondary-container/60 via-transparent to-transparent',
  },
  almond: {
    card: 'bg-tertiary-fixed/30',
    iconBg: 'bg-tertiary-container/30 text-on-tertiary-container',
    gradient: 'from-surface/60 via-transparent to-transparent',
  },
  ivory: {
    card: 'bg-surface-container-low',
    iconBg: 'bg-surface-container-high text-on-surface-variant',
    gradient: 'from-surface/60 via-transparent to-transparent',
  },
};

export default function WhisperStreamPage() {
  const { user, showToast } = useAuth();
  const [whispers, setWhispers] = useState([]);
  const [activeCategory, setActiveCategory] = useState('all');
  const [loading, setLoading] = useState(true);

  const [modalOpen, setModalOpen] = useState(false);
  const [whisperText, setWhisperText] = useState('');
  const [selectedHarbor, setSelectedHarbor] = useState('solace');
  const [submitting, setSubmitting] = useState(false);

  const loadWhispers = useCallback(async (category) => {
    setLoading(true);
    try {
      const { data } = await api.get('/whispers', { params: { category } });
      setWhispers(data.whispers || []);
    } catch {
      showToast('Could not load the Whisper Stream.', 'error');
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    if (user) {
      loadWhispers(activeCategory);
    }
  }, [user, activeCategory, loadWhispers]);

  const handleToggleWarmth = async (whisperId) => {
    try {
      const { data } = await api.post(`/whispers/${whisperId}/warmth`);
      setWhispers((prev) =>
        prev.map((w) =>
          w._id === whisperId ? { ...w, hasSentWarmth: data.hasSentWarmth } : w
        )
      );
      if (data.hasSentWarmth) {
        showToast('Warmth sent quietly across the stream.', 'favorite');
      }
    } catch {
      showToast('Could not send warmth right now.', 'error');
    }
  };

  const handleToggleHoldComfort = async (whisper) => {
    try {
      const { data } = await api.post('/comforts', {
        whisperId: whisper._id,
        quote: whisper.content,
        sourceLabel: 'Anonymous whisper',
      });
      setWhispers((prev) =>
        prev.map((w) => (w._id === whisper._id ? { ...w, isHeld: data.held } : w))
      );
      showToast(
        data.held
          ? 'Saved gently to your Comforts Held.'
          : 'Removed from Comforts Held.',
        'bookmark'
      );
    } catch {
      showToast('Could not save comfort.', 'error');
    }
  };

  const handleSubmitWhisper = async (e) => {
    e.preventDefault();
    if (!whisperText.trim()) {
      showToast('Write a soft thought before releasing.', 'air');
      return;
    }
    setSubmitting(true);
    try {
      const { data } = await api.post('/whispers', {
        content: whisperText.trim(),
        category: selectedHarbor,
      });
      setModalOpen(false);
      setWhisperText('');
      if (activeCategory === 'all' || activeCategory === selectedHarbor) {
        setWhispers((prev) => [data.whisper, ...prev]);
      } else {
        setActiveCategory('all');
      }
      showToast('Your words have found gentle harbor.', 'spa');
    } catch (err) {
      showToast(err.response?.data?.message || 'Could not release whisper.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <SeoHead
        title="The Whisper Stream | Rooh Diary"
        description="Anonymous emotional reflection stream."
        path="/whispers"
        noindex
      />
      <div className="flex flex-col w-full max-w-2xl mx-auto">
      <div className="relative w-full px-gutter pt-3 pb-space-lg flex flex-col gap-space-md">
        {/* Reassuring Sanctuary Banner */}
        <div className="w-full rounded-xl bg-surface-container-low p-space-md shadow-sm flex items-center gap-3 relative overflow-hidden">
          <div className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center shrink-0 text-primary">
            <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24">
              <path
                d="M12 3C8 8.5 6 12 6 15.5C6 18.8 8.7 21.5 12 21.5C15.3 21.5 18 18.8 18 15.5C18 12 16 8.5 12 3Z"
                fill="currentColor"
                fillOpacity="0.2"
              />
              <circle cx="12" cy="14.5" fill="currentColor" r="3" />
            </svg>
          </div>
          <div className="flex flex-col gap-1 min-w-0 pr-1">
            <span className="font-headline-sm text-headline-sm text-on-surface">
              The Whisper Stream
            </span>
          </div>
        </div>

        {/* Feeling Filter Pills (Horizontal Scrollable) */}
        <div className="w-full -mx-gutter px-gutter overflow-x-auto no-scrollbar flex items-center gap-2 py-1">
          {FILTER_PILLS.map((pill) => {
            const active = activeCategory === pill.id;
            return (
              <button
                key={pill.id}
                type="button"
                onClick={() => setActiveCategory(pill.id)}
                className={`whitespace-nowrap px-4 py-2 rounded-full font-label-md text-label-md transition-all duration-200 ${
                  active
                    ? 'bg-primary text-on-primary shadow-sm'
                    : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container'
                }`}
              >
                {pill.label}
              </button>
            );
          })}
        </div>

        {/* Feed Container */}
        <div className="flex flex-col gap-space-md w-full mt-1">
          {loading ? (
            [1, 2, 3].map((s) => (
              <div
                key={s}
                className="w-full rounded-xl bg-surface-container-low p-space-lg h-40 animate-pulse"
              />
            ))
          ) : whispers.length === 0 ? (
            <div className="w-full rounded-xl bg-surface-container-low p-space-lg text-center space-y-2">
              <p className="font-quote text-quote text-on-surface-variant italic">
                “The water is still in this harbor tonight.”
              </p>
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="text-primary font-label-md text-label-md hover:underline"
              >
                Leave the first whisper
              </button>
            </div>
          ) : (
            whispers.map((whisper) => {
              const theme = THEME_STYLES[whisper.cardTheme] || THEME_STYLES.lavender;
              return (
                <article
                  key={whisper._id}
                  className={`w-full rounded-xl ${theme.card} p-space-lg shadow-sm flex flex-col gap-space-md transition-all duration-300`}
                >
                  {/* Card Header */}
                  <div className="flex items-center justify-between w-full">
                    <div className="flex items-center gap-2.5">
                      <div
                        className={`w-8 h-8 rounded-full ${theme.iconBg} flex items-center justify-center shadow-inner`}
                      >
                        <span className="material-symbols-outlined text-[17px]">
                          {whisper.iconName || 'water_drop'}
                        </span>
                      </div>
                      <span className="font-label-md text-label-md text-on-surface font-semibold">
                        Anonymous soul
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleToggleHoldComfort(whisper)}
                      aria-label={whisper.isHeld ? 'Remove from Comforts Held' : 'Save to Comforts Held'}
                      title={whisper.isHeld ? 'Held in Reflections' : 'Hold this comfort'}
                      className="p-1.5 rounded-full hover:bg-surface-container-lowest/60 transition-colors"
                    >
                      <span
                        className={`material-symbols-outlined text-[19px] transition-colors ${
                          whisper.isHeld
                            ? 'text-primary material-symbols-filled'
                            : 'text-outline-variant hover:text-primary'
                        }`}
                      >
                        bookmark
                      </span>
                    </button>
                  </div>

                  {/* Whisper Quote */}
                  <p className="font-quote text-quote text-on-surface italic leading-relaxed">
                    “{whisper.content}”
                  </p>

                  {/* Optional Vignette Image */}
                  {whisper.imageUrl && (
                    <div className="relative w-full h-36 rounded-lg overflow-hidden bg-surface-container shadow-inner">
                      <img
                        src={whisper.imageUrl}
                        alt="Calm sanctuary vignette"
                        className="w-full h-full object-cover"
                      />
                      <div
                        className={`absolute inset-0 bg-gradient-to-t ${theme.gradient}`}
                      />
                    </div>
                  )}

                  {/* Emotional Resonance Control */}
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => handleToggleWarmth(whisper._id)}
                      className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full transition-all duration-200 active:scale-95 ${
                        whisper.hasSentWarmth
                          ? 'bg-surface-container shadow-inner text-on-surface'
                          : 'bg-surface-container-lowest/90 hover:bg-surface-container text-on-surface shadow-sm'
                      }`}
                    >
                      <span
                        className={`material-symbols-outlined text-[16px] text-secondary ${
                          whisper.hasSentWarmth ? 'material-symbols-filled' : ''
                        }`}
                      >
                        favorite
                      </span>
                      <span className="font-label-sm text-label-sm">
                        {whisper.hasSentWarmth ? 'Warmth sent' : 'Send warmth'}
                      </span>
                      <span
                        className={`w-1.5 h-1.5 rounded-full bg-secondary transition-opacity ${
                          whisper.hasSentWarmth ? 'opacity-100' : 'opacity-0'
                        }`}
                      />
                    </button>
                  </div>
                </article>
              );
            })
          )}
        </div>

        {/* Bottom Action Trigger Bar */}
        <div className="w-full pt-2 pb-6">
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="w-full py-3.5 px-space-md rounded-full bg-surface-container-lowest shadow-md hover:shadow-lg transition-all duration-200 flex items-center justify-between text-left group"
          >
            <div className="flex items-center gap-2.5 mx-auto">
              <span className="material-symbols-outlined text-[18px] text-primary">edit_note</span>
              <span className="font-body-sm text-body-sm text-on-surface-variant font-medium">
                Whisper gently...
              </span>
            </div>
          </button>
        </div>
      </div>

      {/* Introspective Whisper Creation Sheet Modal */}
      <div
        className={`fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-inverse-surface/40 backdrop-blur-md transition-opacity duration-300 ${
          modalOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <form
          onSubmit={handleSubmitWhisper}
          className={`w-full max-w-lg bg-surface-bright rounded-t-2xl sm:rounded-2xl p-space-lg shadow-xl flex flex-col gap-space-md transform transition-transform duration-300 ${
            modalOpen ? 'translate-y-0' : 'translate-y-8'
          }`}
        >
          <div className="flex items-center justify-between pb-1">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[20px] text-primary">air</span>
              <span className="font-headline-sm text-headline-sm text-on-surface">
                Release a Whisper
              </span>
            </div>
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant hover:text-on-surface"
            >
              <span className="material-symbols-outlined text-[18px]">close</span>
            </button>
          </div>

          <p className="font-body-sm text-body-sm text-on-surface-variant">
            No usernames, profiles, or public replies. Your words drift into the stream like a
            folded paper boat on calm water.
          </p>

          <textarea
            value={whisperText}
            onChange={(e) => setWhisperText(e.target.value)}
            placeholder="Speak softly here... What is sitting on your chest?"
            rows={4}
            className="w-full p-space-md rounded-xl bg-surface-container-low text-on-surface placeholder:text-on-surface-variant/60 placeholder:italic font-body-md text-body-md focus:outline-none focus:bg-surface-container-lowest transition-all duration-200 resize-none shadow-inner"
          />

          <div className="flex flex-col gap-2">
            <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
              Choose a gentle harbor
            </span>
            <div className="flex flex-wrap gap-2">
              {TOPIC_CHIPS.map((topic) => {
                const active = selectedHarbor === topic.id;
                return (
                  <button
                    key={topic.id}
                    type="button"
                    onClick={() => setSelectedHarbor(topic.id)}
                    className={`px-3 py-1.5 rounded-full font-label-sm text-label-sm transition-colors ${
                      active
                        ? 'bg-primary text-on-primary'
                        : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'
                    }`}
                  >
                    {topic.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center justify-between pt-2">
            <div className="flex items-center gap-1.5 text-on-surface-variant font-label-sm text-label-sm">
              <span className="material-symbols-outlined text-[16px] text-primary">
                visibility_off
              </span>
              <span>Fully anonymous</span>
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="px-6 py-2.5 rounded-full bg-primary-container text-on-primary font-label-lg text-label-lg shadow-sm hover:bg-primary transition-colors active:scale-95 flex items-center gap-2 disabled:opacity-60"
            >
              <span>{submitting ? 'Releasing…' : 'Drift into Night'}</span>
              <span className="material-symbols-outlined text-[18px]">cloud_upload</span>
            </button>
          </div>
        </form>
      </div>
    </div>
    </>
  );
}

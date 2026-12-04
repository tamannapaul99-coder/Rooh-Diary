import React, { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { api } from '../api/client';
import { useAuth } from '../context/AuthContext';
import { ambientAudio } from '../utils/ambientAudio';
import SeoHead from '../components/SeoHead';

const EDITOR_MOODS = ['Tired', 'Reflective', 'Hopeful', 'Vulnerable', 'Quiet'];
const ENTRY_CATEGORIES = [
  'Daily Reflection',
  'Self-Discovery',
  'Emotional Expression',
  'Gratitude',
  'Personal Growth',
  'Healing & Reflection',
  'Life Experiences',
];
const HARBOR_OPTIONS = [
  { id: 'solace', label: 'Quiet Solace' },
  { id: 'letters', label: 'Unsent Letters' },
  { id: 'grief', label: 'Grief & Loss' },
  { id: 'midnight', label: 'Midnight Thoughts' },
  { id: 'hope', label: 'Late-Blooming Hope' },
];
const SOUND_EMOJI = {
  'Soft Rain': '🌧️',
  'Wind Chimes': '🎐',
  'Forest Dusk': '🌲',
};

function toDateInputValue(dateLike) {
  const d = dateLike ? new Date(dateLike) : new Date();
  if (Number.isNaN(d.getTime())) return new Date().toISOString().slice(0, 10);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export default function MindfulEditorPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { user, showToast, updateProfile } = useAuth();

  const isEditing = Boolean(id);
  const incomingState = location.state || {};
  const draftStorageKey = `rooh_editor_draft_${id || 'new'}`;

  const [mode, setMode] = useState('private'); // 'private' | 'whisper'
  const [whisperCategory, setWhisperCategory] = useState('solace');
  const [selectedMood, setSelectedMood] = useState(incomingState.defaultMood || 'Reflective');
  const [category, setCategory] = useState(incomingState.category || 'Daily Reflection');
  const [entryDate, setEntryDate] = useState(toDateInputValue());
  const [title, setTitle] = useState(incomingState.defaultTitle || '');
  const [content, setContent] = useState('');
  const [promptUsed] = useState(incomingState.prompt || '');
  const [tags, setTags] = useState(['boundaries', 'healing', 'solitude']);
  const [addingTag, setAddingTag] = useState(false);
  const [newTagInput, setNewTagInput] = useState('');

  const [autosaveStatus, setAutosaveStatus] = useState('');
  const [isPlayingSound, setIsPlayingSound] = useState(false);
  const [volume, setVolume] = useState(user?.ambientVolume ?? 45);
  const [releaseModalOpen, setReleaseModalOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [dissolving, setDissolving] = useState(false);
  const [burnVisible, setBurnVisible] = useState(false);

  const loadedRef = useRef(false);
  const activeSound = user?.ambientSound || 'Soft Rain';

  useEffect(() => {
    if (typeof user?.ambientVolume === 'number') {
      setVolume(user.ambientVolume);
    }
  }, [user?.ambientVolume]);

  useEffect(() => {
    return () => {
      ambientAudio.stop();
    };
  }, []);

  // Load existing entry OR restore local draft on new page
  useEffect(() => {
    if (!id) {
      if (!incomingState.prompt && !incomingState.defaultTitle) {
        try {
          const saved = localStorage.getItem(draftStorageKey);
          if (saved) {
            const parsed = JSON.parse(saved);
            if (parsed.title) setTitle(parsed.title);
            if (parsed.content) setContent(parsed.content);
            if (parsed.mood) setSelectedMood(parsed.mood);
            if (parsed.category) setCategory(parsed.category);
            if (parsed.entryDate) setEntryDate(parsed.entryDate);
            if (Array.isArray(parsed.tags)) setTags(parsed.tags);
            if (parsed.content) setAutosaveStatus('Draft restored');
          }
        } catch {
          // Ignore malformed draft
        }
      }
      loadedRef.current = true;
      return;
    }

    let mounted = true;
    (async () => {
      try {
        const { data } = await api.get(`/entries/${id}`);
        if (!mounted) return;
        const e = data.entry;
        setTitle(e.title || '');
        setContent(e.content || '');
        setSelectedMood(e.mood || 'Reflective');
        setCategory(e.category || 'Daily Reflection');
        setEntryDate(toDateInputValue(e.recordedAt || e.createdAt));
        setTags(e.tags?.length ? e.tags : []);
        loadedRef.current = true;
      } catch {
        showToast('Could not load that sanctuary page.', 'error');
        navigate('/journal');
      }
    })();
    return () => {
      mounted = false;
    };
  }, [id, draftStorageKey, incomingState.prompt, incomingState.defaultTitle, navigate, showToast]);

  // Autosave (local draft for new pages, debounced server sync when editing existing page)
  useEffect(() => {
    if (!loadedRef.current || mode !== 'private') return;
    if (!title.trim() && !content.trim()) return;

    setAutosaveStatus('Saving draft…');
    const timer = setTimeout(async () => {
      try {
        localStorage.setItem(
          draftStorageKey,
          JSON.stringify({
            title,
            content,
            mood: selectedMood,
            category,
            entryDate,
            tags,
          })
        );
        if (isEditing && content.trim()) {
          await api.put(`/entries/${id}`, {
            title: title.trim() || 'Quiet reflection',
            content: content.trim(),
            mood: selectedMood,
            category,
            tags,
            recordedAt: `${entryDate}T12:00:00`,
          });
          setAutosaveStatus('Autosaved');
        } else {
          setAutosaveStatus('Draft saved locally');
        }
      } catch {
        setAutosaveStatus('Draft saved locally');
      }
    }, 1000);

    return () => clearTimeout(timer);
  }, [title, content, selectedMood, category, entryDate, tags, isEditing, id, mode, draftStorageKey]);

  const handleToggleSound = () => {
    if (isPlayingSound) {
      ambientAudio.stop();
      setIsPlayingSound(false);
    } else {
      ambientAudio.start(activeSound, volume);
      setIsPlayingSound(true);
    }
  };

  const handleVolumeChange = (e) => {
    const val = Number(e.target.value);
    setVolume(val);
    ambientAudio.setVolume(val);
    if (!isPlayingSound && val > 0) {
      ambientAudio.start(activeSound, val);
      setIsPlayingSound(true);
    }
  };

  const handleVolumeCommit = () => {
    updateProfile({ ambientVolume: volume }).catch(() => {});
  };

  const handleAddTag = (e) => {
    e.preventDefault();
    const cleaned = newTagInput.replace(/^#/, '').trim().toLowerCase();
    if (cleaned && !tags.includes(cleaned)) {
      setTags((prev) => [...prev, cleaned]);
    }
    setNewTagInput('');
    setAddingTag(false);
  };

  const handleRemoveTag = (tagToRemove) => {
    setTags((prev) => prev.filter((t) => t !== tagToRemove));
  };

  const handleSubmit = async () => {
    if (!content.trim()) {
      showToast('Speak a few words first before sealing.', 'edit_note');
      return;
    }
    setSaving(true);
    try {
      if (mode === 'private') {
        const nowTime = new Date().toTimeString().slice(0, 8);
        const payload = {
          title: title.trim() || 'Quiet reflection',
          content: content.trim(),
          mood: selectedMood,
          category,
          tags,
          ambience: isPlayingSound ? `${activeSound} ambience` : '',
          promptUsed,
          isPrivate: true,
          recordedAt: `${entryDate}T${nowTime}`,
        };
        if (isEditing) {
          await api.put(`/entries/${id}`, payload);
          showToast('Sanctuary page gently updated.');
        } else {
          await api.post('/entries', payload);
          showToast('Page sealed quietly in your Sanctuary.');
        }
        localStorage.removeItem(draftStorageKey);
        ambientAudio.stop();
        navigate('/journal');
      } else {
        await api.post('/whispers', {
          content: content.trim(),
          category: whisperCategory,
        });
        localStorage.removeItem(draftStorageKey);
        ambientAudio.stop();
        showToast('Your whisper drifted gently into the stream.', 'air');
        navigate('/whispers');
      }
    } catch (err) {
      showToast(err.response?.data?.message || 'Could not save right now.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDissolve = async () => {
    setDissolving(true);
    setBurnVisible(true);
    try {
      localStorage.removeItem(draftStorageKey);
      if (isEditing) {
        await api.delete(`/entries/${id}`);
      }
      setTimeout(() => {
        setBurnVisible(false);
        ambientAudio.stop();
        if (isEditing) {
          navigate('/journal');
        } else {
          setTitle('');
          setContent('');
          setAutosaveStatus('');
          setDissolving(false);
        }
      }, 1500);
    } catch {
      setDissolving(false);
      setBurnVisible(false);
      showToast('Could not dissolve reflection.', 'error');
    }
  };

  return (
    <>
      <SeoHead
        title="Mindful Journal Editor | Rooh Diary"
        description="Private emotional writing editor."
        path="/write"
        noindex
      />
      <div className="flex flex-col w-full max-w-xl mx-auto px-margin space-y-space-md pb-8">
        {/* Top Back Row */}
        <div className="flex items-center justify-between pt-2">
          <button
            type="button"
            onClick={() => navigate('/journal')}
            className="flex items-center gap-1.5 text-on-surface-variant hover:text-on-surface transition-colors py-1"
          >
            <span className="material-symbols-outlined text-[20px]">arrow_back</span>
            <span className="font-label-md text-label-md">Sanctuary</span>
          </button>

          <div className="flex items-center gap-3">
            {autosaveStatus && (
              <span className="font-label-sm text-label-sm text-primary bg-primary-fixed/40 px-2.5 py-0.5 rounded-full">
                {autosaveStatus}
              </span>
            )}
            {(isEditing || content.trim().length > 0) && (
              <button
                type="button"
                onClick={handleDissolve}
                className="flex items-center gap-1 text-on-surface-variant/80 hover:text-tertiary font-label-sm text-label-sm py-1 transition-colors"
                title="Dissolve and release this reflection"
              >
                <span className="material-symbols-outlined text-[16px]">mode_heat</span>
                <span>Dissolve</span>
              </button>
            )}
          </div>
        </div>

        {/* Ambient Sound Bar */}
        <div className="flex items-center justify-between bg-surface-container-low px-4 py-2.5 rounded-full shadow-sm">
          <div className="flex items-center gap-2">
            <span className="text-base leading-none">{SOUND_EMOJI[activeSound] || '🌧️'}</span>
            <span className="font-label-sm text-label-sm text-on-surface font-medium">
              {activeSound}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleToggleSound}
              aria-label={isPlayingSound ? 'Mute ambient sound' : 'Play ambient sound'}
              className={`w-7 h-7 rounded-full flex items-center justify-center transition-colors ${
                isPlayingSound
                  ? 'bg-primary text-on-primary'
                  : 'bg-surface-container text-on-surface-variant hover:text-on-surface'
              }`}
            >
              <span className="material-symbols-outlined text-[16px]">
                {isPlayingSound ? 'volume_up' : 'volume_off'}
              </span>
            </button>
            <input
              type="range"
              min="0"
              max="100"
              value={volume}
              onChange={handleVolumeChange}
              onMouseUp={handleVolumeCommit}
              onTouchEnd={handleVolumeCommit}
              aria-label="Ambient volume"
              className="w-20 accent-primary cursor-pointer h-1.5 bg-surface-container-highest rounded-full appearance-none"
            />
          </div>
        </div>

        {/* Privacy Mode Switcher */}
        <div className="bg-surface-container-low p-1.5 rounded-2xl flex flex-col sm:flex-row gap-1 shadow-sm">
          <button
            type="button"
            onClick={() => setMode('private')}
            className={`flex-1 flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl transition-all duration-200 ${
              mode === 'private'
                ? 'bg-surface-container-lowest text-on-surface shadow-sm'
                : 'text-on-surface-variant hover:bg-surface-container-high'
            }`}
          >
            <span className="material-symbols-outlined text-[18px] text-primary">lock</span>
            <span className="font-label-sm text-label-sm font-semibold">Keep in Sanctuary</span>
          </button>

          <button
            type="button"
            onClick={() => {
              if (mode === 'private') {
                setReleaseModalOpen(true);
              }
            }}
            className={`flex-1 flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl transition-all duration-200 ${
              mode === 'whisper'
                ? 'bg-secondary-container text-on-secondary-container shadow-sm'
                : 'text-on-surface-variant hover:bg-surface-container-high'
            }`}
          >
            <span className="material-symbols-outlined text-[18px] text-secondary">air</span>
            <span className="font-label-sm text-label-sm font-semibold">Release to Whispers</span>
          </button>
        </div>

        {/* Prompt Context Banner */}
        {promptUsed && (
          <div className="px-4 py-3 rounded-2xl bg-tertiary-fixed/30 text-on-tertiary-fixed-variant font-body-sm text-body-sm italic">
            Reflecting on: “{promptUsed}”
          </div>
        )}

        {/* Mood Chips */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          {mode === 'private'
            ? EDITOR_MOODS.map((mood) => {
                const active = selectedMood === mood;
                return (
                  <button
                    key={mood}
                    type="button"
                    onClick={() => setSelectedMood(mood)}
                    className={`px-3.5 py-1.5 rounded-full font-label-md text-label-md transition-all whitespace-nowrap ${
                      active
                        ? 'bg-primary-container text-on-primary shadow-sm'
                        : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container'
                    }`}
                  >
                    {mood}
                  </button>
                );
              })
            : HARBOR_OPTIONS.map((harbor) => {
                const active = whisperCategory === harbor.id;
                return (
                  <button
                    key={harbor.id}
                    type="button"
                    onClick={() => setWhisperCategory(harbor.id)}
                    className={`px-3.5 py-1.5 rounded-full font-label-md text-label-md transition-all whitespace-nowrap ${
                      active
                        ? 'bg-secondary text-on-secondary shadow-sm'
                        : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container'
                    }`}
                  >
                    {harbor.label}
                  </button>
                );
              })}
        </div>

        {/* Category & Entry Date Controls */}
        {mode === 'private' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <select
              aria-label="Entry category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="px-3.5 py-2 rounded-xl bg-surface-container-lowest border border-surface-container text-label-md text-on-surface focus:outline-none"
            >
              {ENTRY_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            <input
              type="date"
              aria-label="Entry date"
              value={entryDate}
              onChange={(e) => setEntryDate(e.target.value)}
              className="px-3.5 py-2 rounded-xl bg-surface-container-lowest border border-surface-container text-label-md text-on-surface focus:outline-none"
            />
          </div>
        )}

        {/* Main Editor Card */}
        <div
          className={`bg-surface-container-lowest rounded-3xl p-5 sm:p-6 shadow-[0_4px_24px_-4px_rgba(44,44,46,0.04)] relative overflow-hidden transition-all duration-500 ${
            dissolving ? 'scale-95 opacity-30' : 'scale-100 opacity-100'
          }`}
        >
          <div className="absolute -right-6 -top-6 w-28 h-28 rounded-full bg-primary-fixed/25 blur-2xl pointer-events-none" />

          {mode === 'private' && (
            <>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Give this feeling a name (optional)..."
                className="w-full bg-transparent font-headline-lg-mobile text-headline-lg-mobile text-on-surface placeholder:text-outline-variant focus:outline-none mb-3 tracking-tight"
              />
              <div className="w-12 h-0.5 bg-surface-container mb-4 rounded-full" />
            </>
          )}

          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Speak freely. There are no rules, no edits expected, and no judgment here..."
            rows={6}
            className="w-full bg-transparent font-body-md text-body-md text-on-surface placeholder:italic placeholder:text-outline-variant focus:outline-none resize-none leading-relaxed"
          />

          {mode === 'private' && (
            <div className="mt-4 pt-4 flex flex-wrap items-center gap-2">
              {tags.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => handleRemoveTag(tag)}
                  title="Tap to remove tag"
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-surface-container-low hover:bg-surface-container text-secondary font-label-sm text-label-sm transition-colors"
                >
                  <span>#{tag}</span>
                </button>
              ))}

              {addingTag ? (
                <form onSubmit={handleAddTag} className="inline-flex items-center gap-1">
                  <input
                    type="text"
                    value={newTagInput}
                    onChange={(e) => setNewTagInput(e.target.value)}
                    placeholder="tag name..."
                    autoFocus
                    onBlur={() => {
                      if (!newTagInput.trim()) setAddingTag(false);
                    }}
                    className="w-28 px-3 py-1 rounded-full bg-surface-container text-on-surface font-label-sm text-label-sm focus:outline-none"
                  />
                </form>
              ) : (
                <button
                  type="button"
                  onClick={() => setAddingTag(true)}
                  className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-surface-container hover:bg-surface-container-high text-on-surface-variant font-label-sm text-label-sm transition-colors"
                >
                  <span className="material-symbols-outlined text-[14px]">add</span>
                  <span>Add feeling tag</span>
                </button>
              )}
            </div>
          )}
        </div>

        {/* Primary Action CTA */}
        <div className="flex flex-col gap-3 pt-2">
          <button
            type="button"
            disabled={saving}
            onClick={handleSubmit}
            className="w-full h-13 py-3.5 px-6 rounded-full bg-primary-container hover:bg-primary text-on-primary font-label-lg text-label-lg tracking-wide flex items-center justify-center gap-2 shadow-[0_4px_16px_rgba(122,154,133,0.25)] transition-all duration-200 active:scale-[0.99] disabled:opacity-60"
          >
            <span className="material-symbols-outlined text-[20px]">
              {mode === 'private' ? 'auto_stories' : 'send'}
            </span>
            <span>
              {saving
                ? 'Holding softly…'
                : mode === 'private'
                ? isEditing
                  ? 'Save & Rest'
                  : 'Seal & Rest'
                : 'Release to Stream'}
            </span>
          </button>
        </div>

        {/* Release to Whispers Confirmation Modal */}
        <div
          className={`fixed inset-0 z-50 flex items-center justify-center p-6 bg-inverse-surface/30 backdrop-blur-md transition-opacity duration-300 ${
            releaseModalOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
          }`}
        >
          <div
            className={`bg-surface-container-lowest max-w-xs w-full p-6 rounded-3xl shadow-xl flex flex-col items-center text-center transition-transform duration-300 ${
              releaseModalOpen ? 'scale-100' : 'scale-95'
            }`}
          >
            <div className="w-12 h-12 rounded-full bg-secondary-container flex items-center justify-center text-secondary mb-3">
              <span className="material-symbols-outlined text-[24px]">air</span>
            </div>
            <h3 className="font-headline-sm text-headline-sm text-on-surface mb-1">
              Release to Whispers
            </h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant mb-5">
              Your thought will drift into the collective stream completely anonymously. No author,
              no history, only shared presence.
            </p>
            <div className="w-full flex flex-col gap-2">
              <button
                type="button"
                onClick={() => {
                  setMode('whisper');
                  setReleaseModalOpen(false);
                }}
                className="w-full py-2.5 rounded-full bg-primary-container hover:bg-primary text-on-primary font-label-md text-label-md transition-colors"
              >
                Release gently
              </button>
              <button
                type="button"
                onClick={() => setReleaseModalOpen(false)}
                className="w-full py-2 text-on-surface-variant font-label-md text-label-md hover:text-on-surface"
              >
                Keep private instead
              </button>
            </div>
          </div>
        </div>

        {/* Burn / Dissolve Notice */}
        <div
          className={`fixed bottom-24 left-1/2 -translate-x-1/2 bg-inverse-surface text-inverse-on-surface px-5 py-3 rounded-full shadow-lg flex items-center gap-2.5 transition-all duration-300 z-50 ${
            burnVisible ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
          }`}
        >
          <span className="material-symbols-outlined text-[18px] text-tertiary-fixed">mode_heat</span>
          <span className="font-label-sm text-label-sm">
            Reflection dissolved into ash and released
          </span>
        </div>
      </div>
    </>
  );
}

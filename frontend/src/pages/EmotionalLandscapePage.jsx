import React, { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api/client';
import { useAuth } from '../context/AuthContext';
import PasscodeModal from '../components/PasscodeModal';
import SeoHead from '../components/SeoHead';

const PEBBLE_SHAPES = [
  'rounded-[48%_52%_60%_40%/50%_45%_55%_50%]',
  'rounded-[55%_45%_48%_52%/42%_58%_42%_58%]',
  'rounded-[40%_60%_52%_48%/60%_40%_60%_40%]',
  'rounded-[50%_50%_40%_60%/45%_55%_45%_55%]',
  'rounded-[62%_38%_58%_42%/48%_52%_48%_52%]',
  'rounded-[45%_55%_65%_35%/55%_45%_55%_45%]',
  'rounded-[52%_48%_44%_56%/50%_50%_50%_50%]',
  'rounded-[46%_54%_50%_50%/40%_60%_40%_60%]',
  'rounded-[58%_42%_45%_55%/52%_48%_52%_48%]',
  'rounded-[48%_52%_62%_38%/44%_56%_44%_56%]',
];

const PEBBLE_COLORS = {
  Peaceful: {
    container: 'bg-primary-fixed text-on-primary-fixed',
    dot: 'bg-primary/40',
  },
  Reflective: {
    container: 'bg-secondary-fixed text-on-secondary-container',
    dot: 'bg-on-secondary-container/40',
  },
  Radiant: {
    container: 'bg-tertiary-fixed text-on-tertiary-fixed',
    dot: 'bg-tertiary/40',
  },
  Dusk: {
    container: 'bg-surface-container-highest text-on-surface-variant',
    dot: 'bg-on-surface-variant/40',
  },
};

export default function EmotionalLandscapePage() {
  const navigate = useNavigate();
  const { user, showToast, updateProfile } = useAuth();

  const [pebbles, setPebbles] = useState([]);
  const [selectedPebble, setSelectedPebble] = useState(null);
  const [comforts, setComforts] = useState([]);
  const [comfortIndex, setComfortIndex] = useState(0);
  const [letters, setLetters] = useState([]);
  const [savedPrompts, setSavedPrompts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Vault / Letter modal & Passcode gate
  const [passcodePromptOpen, setPasscodePromptOpen] = useState(false);
  const [pendingLetterAction, setPendingLetterAction] = useState(null);
  const [vaultUnlockedSession, setVaultUnlockedSession] = useState(false);

  const [letterModalOpen, setLetterModalOpen] = useState(false);
  const [editingLetter, setEditingLetter] = useState(null);
  const [letterTitle, setLetterTitle] = useState('');
  const [letterBody, setLetterBody] = useState('');
  const [savingLetter, setSavingLetter] = useState(false);

  // Settings modal
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [passcodeEnabled, setPasscodeEnabled] = useState(true);
  const [newPin, setNewPin] = useState('');
  const [ambientSound, setAmbientSound] = useState('Soft Rain');
  const [exporting, setExporting] = useState(false);

  const loadReflections = useCallback(async () => {
    setLoading(true);
    try {
      const [tapestryRes, comfortsRes, lettersRes, promptsRes] = await Promise.all([
        api.get('/moods/tapestry'),
        api.get('/comforts'),
        api.get('/letters'),
        api.get('/prompts/saved'),
      ]);
      const pebbleList = tapestryRes.data.pebbles || [];
      setPebbles(pebbleList);
      setComforts(comfortsRes.data.comforts || []);
      setLetters(lettersRes.data.letters || []);
      setSavedPrompts(promptsRes.data.savedPrompts || []);
    } catch {
      showToast('Could not load emotional landscape.', 'error');
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    if (user) {
      setPasscodeEnabled(Boolean(user.passcodeEnabled));
      setAmbientSound(user.ambientSound || 'Soft Rain');
      loadReflections();
    }
  }, [user, loadReflections]);

  const activeComfort = comforts[comfortIndex] || null;

  const handleToggleGratitude = async (comfortId) => {
    try {
      const { data } = await api.patch(`/comforts/${comfortId}/gratitude`);
      setComforts((prev) =>
        prev.map((c) => (c._id === comfortId ? data.comfort : c))
      );
      showToast(
        data.comfort.gratitudeSent
          ? 'Gentle gratitude held in your heart.'
          : 'Gratitude reflection cleared.',
        'favorite'
      );
    } catch {
      showToast('Could not update comfort.', 'error');
    }
  };

  const handleRemoveComfort = async (comfortId) => {
    try {
      await api.delete(`/comforts/${comfortId}`);
      setComforts((prev) => prev.filter((c) => c._id !== comfortId));
      setComfortIndex(0);
      showToast('Removed from Comforts Held.', 'bookmark');
    } catch {
      showToast('Could not remove comfort.', 'error');
    }
  };

  const openLetterEditor = (letter = null) => {
    setEditingLetter(letter);
    setLetterTitle(letter ? letter.recipientTitle : '');
    setLetterBody(letter ? letter.body : '');
    setLetterModalOpen(true);
  };

  const handleRequestOpenLetter = (letter) => {
    if (user?.passcodeEnabled && user?.hasPasscodePin && !vaultUnlockedSession) {
      setPendingLetterAction(() => () => openLetterEditor(letter));
      setPasscodePromptOpen(true);
    } else {
      openLetterEditor(letter);
    }
  };

  const handleSaveLetter = async (e) => {
    e.preventDefault();
    if (!letterTitle.trim() || !letterBody.trim()) {
      showToast('Add both a recipient and your unsent words.', 'mail');
      return;
    }
    setSavingLetter(true);
    try {
      if (editingLetter) {
        const { data } = await api.put(`/letters/${editingLetter._id}`, {
          recipientTitle: letterTitle.trim(),
          body: letterBody.trim(),
        });
        setLetters((prev) =>
          prev.map((l) => (l._id === editingLetter._id ? data.letter : l))
        );
        showToast('Unsent letter sealed again.', 'lock');
      } else {
        const { data } = await api.post('/letters', {
          recipientTitle: letterTitle.trim(),
          body: letterBody.trim(),
        });
        setLetters((prev) => [...prev, data.letter]);
        showToast('Sealed safely in Unsent Letters Vault.', 'lock');
      }
      setLetterModalOpen(false);
    } catch (err) {
      showToast(err.response?.data?.message || 'Could not seal letter.', 'error');
    } finally {
      setSavingLetter(false);
    }
  };

  const handleDeleteLetter = async (letterId) => {
    try {
      await api.delete(`/letters/${letterId}`);
      setLetters((prev) => prev.filter((l) => l._id !== letterId));
      setLetterModalOpen(false);
      showToast('Unsent letter dissolved quietly.', 'mode_heat');
    } catch {
      showToast('Could not remove letter.', 'error');
    }
  };

  const handleExportArchive = async () => {
    setExporting(true);
    try {
      const { data } = await api.get('/archive/export');
      const blob = new Blob([JSON.stringify(data, null, 2)], {
        type: 'application/json',
      });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `rooh-sanctuary-archive-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      showToast('Sanctuary archive compiled safely.');
    } catch {
      showToast('Could not export archive right now.', 'error');
    } finally {
      setExporting(false);
    }
  };

  const handleSaveSettings = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        passcodeEnabled,
        ambientSound,
      };
      if (newPin && /^\d{4}$/.test(newPin)) {
        payload.passcodePin = newPin;
      }
      await updateProfile(payload);
      setNewPin('');
      setSettingsOpen(false);
      showToast('Sanctuary settings updated softly.');
    } catch (err) {
      showToast(err.response?.data?.message || 'Could not save settings.', 'error');
    }
  };

  return (
    <>
      <SeoHead
        title="Emotional Landscape & Reflections | Rooh Diary"
        description="Private mood tapestry and unsent letters vault."
        path="/reflections"
        noindex
      />
      <div className="flex flex-col w-full max-w-2xl mx-auto px-gutter pb-8 space-y-space-xl">
      <section className="flex flex-col pt-2">
        <h2 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface">
          Your Emotional Landscape
        </h2>
      </section>

      {/* Organic Mood Tapestry Section */}
      <section className="flex flex-col space-y-space-md">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[18px] text-tertiary">grain</span>
            <h3 className="font-headline-sm text-headline-sm text-on-surface">Mood Tapestry</h3>
          </div>
          <span className="font-label-sm text-label-sm text-on-surface-variant/70">
            Past 30 Days
          </span>
        </div>

        {/* Interactive Pebble Garden Card */}
        <div className="p-6 rounded-[24px] bg-surface-container-lowest shadow-[0_4px_24px_-2px_rgba(44,44,46,0.03)] space-y-5">
          <div className="grid grid-cols-6 gap-2.5 sm:gap-3 py-1">
            {loading
              ? Array.from({ length: 30 }).map((_, idx) => (
                  <div
                    key={idx}
                    className="aspect-square rounded-full bg-surface-container animate-pulse"
                  />
                ))
              : pebbles.map((pebble, idx) => {
                  const color = PEBBLE_COLORS[pebble.tapestryCategory] || PEBBLE_COLORS.Reflective;
                  const shapeClass = PEBBLE_SHAPES[(pebble.shapeIndex ?? idx) % PEBBLE_SHAPES.length];
                  const isToday = idx === pebbles.length - 1;
                  const isSelected = selectedPebble?._id === pebble._id;

                  return (
                    <button
                      key={pebble._id || idx}
                      type="button"
                      aria-label={`${pebble.dayLabel}: ${pebble.moodTitle}`}
                      onClick={() => setSelectedPebble(pebble)}
                      className={`group relative aspect-square flex items-center justify-center ${shapeClass} ${
                        color.container
                      } transition-all duration-300 hover:scale-105 active:scale-95 ${
                        isSelected ? 'scale-110 ring-2 ring-primary' : ''
                      }`}
                    >
                      <span
                        className={`rounded-full ${
                          isToday
                            ? 'w-2 h-2 bg-on-secondary-container animate-pulse'
                            : `w-1.5 h-1.5 ${color.dot}`
                        }`}
                      />
                    </button>
                  );
                })}
          </div>

          {/* Pebble Detail Preview Drawer (Revealed upon tap) */}
          {selectedPebble && (
            <div className="p-4 rounded-2xl bg-surface-container-low transition-colors duration-300 space-y-1">
              <div className="flex items-center justify-between">
                <span className="font-label-sm text-label-sm text-primary font-semibold">
                  {selectedPebble.dayLabel} · {selectedPebble.moodTitle}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedPebble(null)}
                  className="text-on-surface-variant hover:text-on-surface"
                >
                  <span className="material-symbols-outlined text-[16px]">close</span>
                </button>
              </div>
              <p className="font-body-sm text-body-sm text-on-surface-variant italic">
                “{selectedPebble.note}”
              </p>
            </div>
          )}

          {/* Color Legend */}
          <div className="flex items-center justify-between pt-2 px-1">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-primary-fixed inline-block" />
              <span className="font-label-sm text-label-sm text-on-surface-variant">Peaceful</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-secondary-fixed inline-block" />
              <span className="font-label-sm text-label-sm text-on-surface-variant">
                Reflective
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-tertiary-fixed inline-block" />
              <span className="font-label-sm text-label-sm text-on-surface-variant">Radiant</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-surface-container-highest inline-block" />
              <span className="font-label-sm text-label-sm text-on-surface-variant">Dusk</span>
            </div>
          </div>
        </div>
      </section>

      {/* Comforts Held (Saved Words of Kindness) */}
      <section className="flex flex-col space-y-space-md">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[18px] text-primary">favorite</span>
            <h3 className="font-headline-sm text-headline-sm text-on-surface">Comforts Held</h3>
          </div>
          <span className="font-label-sm text-label-sm text-primary font-medium">
            {comforts.length} Saved
          </span>
        </div>

        {activeComfort ? (
          <div className="relative p-6 rounded-[24px] bg-surface-container-lowest shadow-[0_4px_20px_-2px_rgba(44,44,46,0.03)] flex flex-col space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px] text-tertiary">air</span>
                <span className="font-label-sm text-label-sm text-on-surface-variant font-medium">
                  {activeComfort.sourceLabel} • {activeComfort.receivedDateLabel}
                </span>
              </div>
              <button
                type="button"
                aria-label="Remove saved comfort"
                onClick={() => handleRemoveComfort(activeComfort._id)}
                className="text-primary hover:text-on-primary-container transition-colors"
              >
                <span className="material-symbols-outlined text-[20px] material-symbols-filled">
                  bookmark
                </span>
              </button>
            </div>

            <blockquote className="font-quote text-quote text-on-surface leading-relaxed pl-3 italic">
              "{activeComfort.quote}"
            </blockquote>

            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                onClick={() => handleToggleGratitude(activeComfort._id)}
                className={`px-3 py-1 rounded-full transition-colors text-label-sm font-label-sm flex items-center gap-1 ${
                  activeComfort.gratitudeSent
                    ? 'bg-primary-fixed text-on-primary-fixed'
                    : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container'
                }`}
              >
                <span className="material-symbols-outlined text-[14px]">reply</span>
                <span>{activeComfort.gratitudeSent ? 'Gratitude Held' : 'Gentle Gratitude'}</span>
              </button>

              {comforts.length > 1 && (
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    aria-label="Previous comfort"
                    onClick={() =>
                      setComfortIndex((i) => (i - 1 + comforts.length) % comforts.length)
                    }
                    className="w-7 h-7 rounded-full bg-surface-container-low hover:bg-surface-container flex items-center justify-center text-on-surface-variant"
                  >
                    <span className="material-symbols-outlined text-[16px]">chevron_left</span>
                  </button>
                  <span className="font-label-sm text-label-sm text-on-surface-variant">
                    {comfortIndex + 1}/{comforts.length}
                  </span>
                  <button
                    type="button"
                    aria-label="Next comfort"
                    onClick={() => setComfortIndex((i) => (i + 1) % comforts.length)}
                    className="w-7 h-7 rounded-full bg-surface-container-low hover:bg-surface-container flex items-center justify-center text-on-surface-variant"
                  >
                    <span className="material-symbols-outlined text-[16px]">chevron_right</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="p-6 rounded-[24px] bg-surface-container-lowest shadow-[0_4px_20px_-2px_rgba(44,44,46,0.03)] text-center">
            <p className="font-body-sm text-body-sm text-on-surface-variant italic">
              Bookmark any whisper from The Whisper Stream to keep its comfort close.
            </p>
          </div>
        )}
      </section>

      {/* Saved Prompts */}
      {savedPrompts.length > 0 && (
        <section className="flex flex-col space-y-space-md">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px] text-primary">bookmark</span>
              <h3 className="font-headline-sm text-headline-sm text-on-surface">Saved Prompts</h3>
            </div>
            <span className="font-label-sm text-label-sm text-tertiary">
              {savedPrompts.length} Saved
            </span>
          </div>
          <div className="space-y-3">
            {savedPrompts.map((sp) => (
              <div
                key={sp.promptId}
                className="p-4 rounded-2xl bg-surface-container-lowest shadow-sm flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <span className="font-label-sm text-label-sm text-tertiary">{sp.category}</span>
                  <p className="font-body-sm text-body-sm text-on-surface truncate">
                    “{sp.promptText}”
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    navigate('/write', {
                      state: { prompt: sp.promptText },
                    })
                  }
                  className="px-3.5 py-1.5 rounded-full bg-primary-container hover:bg-primary text-on-primary font-label-sm text-label-sm shrink-0"
                >
                  Write
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Unsent Letters Vault */}
      <section className="flex flex-col space-y-space-md">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[18px] text-tertiary">drafts</span>
            <h3 className="font-headline-sm text-headline-sm text-on-surface">
              Unsent Letters Vault
            </h3>
          </div>
          <button
            type="button"
            onClick={() => openLetterEditor(null)}
            className="font-label-sm text-label-sm text-primary hover:underline"
          >
            + Sealed &amp; Private
          </button>
        </div>

        <div className="grid grid-cols-1 gap-3 pt-1">
          {letters.map((letter) => (
            <div
              key={letter._id}
              onClick={() => handleRequestOpenLetter(letter)}
              className="group cursor-pointer p-4 rounded-2xl bg-surface-container-lowest hover:bg-surface-container-low shadow-[0_2px_12px_rgba(44,44,46,0.02)] transition-all duration-200 flex items-center justify-between"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-11 h-11 rounded-xl bg-surface-container flex items-center justify-center text-tertiary group-hover:bg-tertiary-fixed transition-colors">
                  <span className="material-symbols-outlined text-[22px]">
                    {letter.iconType || 'mail'}
                  </span>
                </div>
                <div className="flex flex-col min-w-0">
                  <h4 className="font-headline-sm text-headline-sm text-on-surface truncate group-hover:text-primary transition-colors">
                    {letter.recipientTitle}
                  </h4>
                </div>
              </div>
              <div className="flex items-center gap-1.5 text-on-surface-variant/70 shrink-0">
                <span className="material-symbols-outlined text-[18px]">lock</span>
                <span className="material-symbols-outlined text-[20px] group-hover:translate-x-0.5 transition-transform">
                  chevron_right
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Sanctuary Security & Quiet Settings */}
      <section className="flex flex-col space-y-space-md">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-[18px] text-primary">security</span>
          <h3 className="font-headline-sm text-headline-sm text-on-surface">Sanctuary Settings</h3>
        </div>

        <div className="rounded-[24px] bg-surface-container-lowest shadow-[0_4px_20px_-2px_rgba(44,44,46,0.03)] p-5 space-y-4">
          <button
            type="button"
            onClick={() => setSettingsOpen(true)}
            className="w-full flex items-center justify-between pb-3 text-left group"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary-fixed flex items-center justify-center text-primary shrink-0">
                <span className="material-symbols-outlined text-[20px]">fingerprint</span>
              </div>
              <div>
                <div className="font-body-md text-body-md text-on-surface font-medium group-hover:text-primary transition-colors">
                  Biometric &amp; Sanctuary Passcode
                </div>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-surface-container-low text-primary text-label-sm font-label-sm">
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  user?.passcodeEnabled ? 'bg-primary' : 'bg-outline-variant'
                }`}
              />
              {user?.passcodeEnabled ? 'Protected' : 'Open'}
            </span>
          </button>

          <div className="pt-3">
            <button
              type="button"
              disabled={exporting}
              onClick={handleExportArchive}
              className="w-full py-3.5 px-4 rounded-full bg-surface-container-low hover:bg-surface-container text-on-surface transition-colors duration-200 flex items-center justify-center gap-2 font-label-lg text-label-lg group"
            >
              <span className="material-symbols-outlined text-[20px] text-tertiary group-hover:scale-110 transition-transform">
                cloud_download
              </span>
              <span>{exporting ? 'Compiling Archive…' : 'Export Sanctuary Archive'}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Unsent Letter Modal */}
      {letterModalOpen && (
        <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center bg-inverse-surface/40 backdrop-blur-md p-0 sm:p-4">
          <form
            onSubmit={handleSaveLetter}
            className="w-full max-w-lg bg-surface-container-lowest rounded-t-3xl sm:rounded-3xl p-6 shadow-xl space-y-4"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[20px] text-tertiary">lock</span>
                <h3 className="font-headline-sm text-headline-sm text-on-surface">
                  {editingLetter ? 'Sealed Letter' : 'New Unsent Letter'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLetterModalOpen(false)}
                className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant"
              >
                <span className="material-symbols-outlined text-[18px]">close</span>
              </button>
            </div>

            <input
              type="text"
              value={letterTitle}
              onChange={(e) => setLetterTitle(e.target.value)}
              placeholder="To whom is this letter addressed..."
              required
              className="w-full px-4 py-2.5 rounded-xl bg-surface-container-low font-headline-sm text-headline-sm text-on-surface focus:outline-none"
            />

            <textarea
              value={letterBody}
              onChange={(e) => setLetterBody(e.target.value)}
              placeholder="Write what never needed to be sent aloud..."
              rows={6}
              required
              className="w-full p-4 rounded-xl bg-surface-container-low font-body-md text-body-md text-on-surface leading-relaxed focus:outline-none resize-none"
            />

            <div className="flex items-center justify-between gap-2 pt-1">
              {editingLetter ? (
                <button
                  type="button"
                  onClick={() => handleDeleteLetter(editingLetter._id)}
                  className="px-4 py-2 rounded-full bg-surface-container-low hover:bg-error-container/50 text-on-surface-variant hover:text-error font-label-sm text-label-sm transition-colors"
                >
                  Dissolve Letter
                </button>
              ) : (
                <span className="font-label-sm text-label-sm text-on-surface-variant">
                  Strictly sealed in vault
                </span>
              )}
              <button
                type="submit"
                disabled={savingLetter}
                className="px-6 py-2.5 rounded-full bg-primary-container hover:bg-primary text-on-primary font-label-lg text-label-lg transition-colors"
              >
                {savingLetter ? 'Sealing…' : 'Seal Letter'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Settings & Passcode Configuration Modal */}
      {settingsOpen && (
        <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center bg-inverse-surface/40 backdrop-blur-md p-0 sm:p-4">
          <form
            onSubmit={handleSaveSettings}
            className="w-full max-w-md bg-surface-container-lowest rounded-t-3xl sm:rounded-3xl p-6 shadow-xl space-y-5"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-headline-sm text-headline-sm text-on-surface">
                Sanctuary Protection &amp; Sound
              </h3>
              <button
                type="button"
                onClick={() => setSettingsOpen(false)}
                className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant"
              >
                <span className="material-symbols-outlined text-[18px]">close</span>
              </button>
            </div>

            <div className="flex items-center justify-between p-3.5 rounded-2xl bg-surface-container-low">
              <div>
                <p className="font-body-md text-body-md text-on-surface font-medium">
                  Vault Passcode Lock
                </p>
                <p className="font-label-sm text-label-sm text-on-surface-variant">
                  Protects Unsent Letters &amp; Sanctuary lock
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPasscodeEnabled((v) => !v)}
                className={`px-3.5 py-1.5 rounded-full font-label-sm text-label-sm transition-colors ${
                  passcodeEnabled
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-container-high text-on-surface-variant'
                }`}
              >
                {passcodeEnabled ? 'Protected' : 'Off'}
              </button>
            </div>

            <div>
              <label className="block font-label-sm text-label-sm text-on-surface-variant mb-1.5">
                Set or Change 4-Digit Passcode (optional)
              </label>
              <input
                type="password"
                inputMode="numeric"
                maxLength={4}
                value={newPin}
                onChange={(e) => setNewPin(e.target.value.replace(/\D/g, '').slice(0, 4))}
                placeholder="Enter 4 digits (e.g. 2026)"
                className="w-full px-4 py-2.5 rounded-xl bg-surface-container-low text-on-surface focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-label-sm text-label-sm text-on-surface-variant mb-2">
                Default Ambient Soundscape
              </label>
              <div className="grid grid-cols-3 gap-2">
                {['Soft Rain', 'Wind Chimes', 'Forest Dusk'].map((sound) => (
                  <button
                    key={sound}
                    type="button"
                    onClick={() => setAmbientSound(sound)}
                    className={`py-2.5 px-2 rounded-full font-label-sm text-label-sm transition-all ${
                      ambientSound === sound
                        ? 'bg-primary text-on-primary shadow-sm'
                        : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container'
                    }`}
                  >
                    {sound}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-full bg-primary-container hover:bg-primary text-on-primary font-label-lg text-label-lg transition-colors"
            >
              Save Sanctuary Settings
            </button>
          </form>
        </div>
      )}

      {/* Passcode Gate for Unsent Letters */}
      <PasscodeModal
        isOpen={passcodePromptOpen}
        title="Unlock Unsent Vault"
        subtitle="Enter your 4-digit passcode to unseal this private letter."
        onSuccess={() => {
          setVaultUnlockedSession(true);
          setPasscodePromptOpen(false);
          if (pendingLetterAction) {
            pendingLetterAction();
            setPendingLetterAction(null);
          }
        }}
        onClose={() => {
          setPasscodePromptOpen(false);
          setPendingLetterAction(null);
        }}
      />
    </div>
    </>
  );
}

import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';

export default function ProfileModal({ isOpen, onClose, onLockNow }) {
  const {
    user,
    updateProfile,
    login,
    register,
    switchToDemo,
    deleteAccount,
    showToast,
    getAvatarSrc,
  } = useAuth();
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [tab, setTab] = useState('profile'); // 'profile' | 'signin' | 'register'
  const [name, setName] = useState('');
  const [locationLabel, setLocationLabel] = useState('');
  const [avatarStyle, setAvatarStyle] = useState('realistic');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (user) {
      setName(user.name || '');
      setLocationLabel(user.locationLabel || 'Kyoto');
      setAvatarStyle(user.avatarStyle || 'realistic');
    }
  }, [user, isOpen]);

  if (!isOpen) return null;

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      await updateProfile({ name, locationLabel, avatarStyle });
      showToast('Sanctuary profile gently updated.');
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || 'Could not update profile.');
    } finally {
      setSaving(false);
    }
  };

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      if (tab === 'signin') {
        await login(email, password);
      } else {
        await register(name || 'Soul', email, password);
      }
      setEmail('');
      setPassword('');
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || 'Authentication failed.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center bg-inverse-surface/40 backdrop-blur-md p-0 sm:p-4">
      <div className="w-full max-w-md bg-surface-bright rounded-t-3xl sm:rounded-3xl p-6 shadow-xl space-y-5 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src={getAvatarSrc()}
              alt={user?.name || 'Profile'}
              className="w-11 h-11 rounded-full object-cover shadow-sm"
            />
            <div>
              <h3 className="font-headline-sm text-headline-sm text-on-surface">
                {user?.name || 'Sanctuary'}
              </h3>
              <p className="font-label-sm text-label-sm text-on-surface-variant">
                {user?.email}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant hover:text-on-surface"
          >
            <span className="material-symbols-outlined text-[18px]">close</span>
          </button>
        </div>

        <div className="flex gap-1.5 bg-surface-container-low p-1 rounded-full">
          {[
            { id: 'profile', label: 'Sanctuary' },
            { id: 'signin', label: 'Sign In' },
            { id: 'register', label: 'New Account' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setTab(item.id);
                setError('');
              }}
              className={`flex-1 py-2 rounded-full font-label-md text-label-md transition-all ${
                tab === item.id
                  ? 'bg-surface-container-lowest text-on-surface shadow-sm'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {tab === 'profile' ? (
          <form onSubmit={handleSaveProfile} className="space-y-4">
            <div>
              <label className="block font-label-sm text-label-sm text-on-surface-variant mb-1.5">
                How Rooh greets you
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full px-4 py-2.5 rounded-xl bg-surface-container-lowest border border-surface-container-high text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/25"
              />
            </div>

            <div>
              <label className="block font-label-sm text-label-sm text-on-surface-variant mb-1.5">
                Quiet place label
              </label>
              <input
                type="text"
                value={locationLabel}
                onChange={(e) => setLocationLabel(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-surface-container-lowest border border-surface-container-high text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/25"
              />
            </div>

            <div>
              <label className="block font-label-sm text-label-sm text-on-surface-variant mb-2">
                Portrait Style
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setAvatarStyle('realistic')}
                  className={`p-2.5 rounded-2xl border flex items-center gap-2.5 transition-all ${
                    avatarStyle === 'realistic'
                      ? 'border-primary bg-primary-fixed/30'
                      : 'border-surface-container-high bg-surface-container-lowest'
                  }`}
                >
                  <img
                    src="/images/avatar-realistic.png"
                    alt="Realistic"
                    className="w-9 h-9 rounded-full object-cover"
                  />
                  <span className="font-label-md text-label-md text-on-surface">Warm Photo</span>
                </button>
                <button
                  type="button"
                  onClick={() => setAvatarStyle('illustrated')}
                  className={`p-2.5 rounded-2xl border flex items-center gap-2.5 transition-all ${
                    avatarStyle === 'illustrated'
                      ? 'border-primary bg-primary-fixed/30'
                      : 'border-surface-container-high bg-surface-container-lowest'
                  }`}
                >
                  <img
                    src="/images/avatar-illustrated.png"
                    alt="Illustrated"
                    className="w-9 h-9 rounded-full object-cover"
                  />
                  <span className="font-label-md text-label-md text-on-surface">Illustrated</span>
                </button>
              </div>
            </div>

            {error && <p className="font-label-sm text-label-sm text-error">{error}</p>}

            <div className="flex items-center gap-2 pt-1">
              <button
                type="submit"
                disabled={saving}
                className="flex-1 py-2.5 rounded-full bg-primary-container hover:bg-primary text-on-primary font-label-lg text-label-lg transition-colors"
              >
                {saving ? 'Saving…' : 'Save Preferences'}
              </button>
              {user?.passcodeEnabled && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onLockNow();
                  }}
                  className="px-4 py-2.5 rounded-full bg-surface-container-low hover:bg-surface-container text-on-surface font-label-md text-label-md flex items-center gap-1"
                >
                  <span className="material-symbols-outlined text-[16px] text-primary">lock</span>
                  <span>Lock</span>
                </button>
              )}
            </div>

            {!user?.isDemo && (
              <div className="pt-3 border-t border-surface-container space-y-2">
                {!confirmDelete ? (
                  <button
                    type="button"
                    onClick={() => setConfirmDelete(true)}
                    className="w-full py-2 text-center font-label-sm text-label-sm text-error hover:underline"
                  >
                    Delete my account &amp; all journal data
                  </button>
                ) : (
                  <div className="p-3 rounded-2xl bg-error-container/50 space-y-2 text-center">
                    <p className="font-label-sm text-label-sm text-on-error-container">
                      This permanently deletes all your entries, mood logs, and letters.
                    </p>
                    <div className="flex gap-2 justify-center">
                      <button
                        type="button"
                        onClick={() => setConfirmDelete(false)}
                        className="px-4 py-1.5 rounded-full bg-surface-container-lowest text-on-surface font-label-sm"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={async () => {
                          await deleteAccount();
                          setConfirmDelete(false);
                          onClose();
                        }}
                        className="px-4 py-1.5 rounded-full bg-error text-on-error font-label-sm"
                      >
                        Confirm Delete
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </form>
        ) : (
          <form onSubmit={handleAuthSubmit} className="space-y-3.5">
            {tab === 'register' && (
              <div>
                <label className="block font-label-sm text-label-sm text-on-surface-variant mb-1">
                  First name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  required
                  className="w-full px-4 py-2.5 rounded-xl bg-surface-container-lowest border border-surface-container-high text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/25"
                />
              </div>
            )}
            <div>
              <label className="block font-label-sm text-label-sm text-on-surface-variant mb-1">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
                className="w-full px-4 py-2.5 rounded-xl bg-surface-container-lowest border border-surface-container-high text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/25"
              />
            </div>
            <div>
              <label className="block font-label-sm text-label-sm text-on-surface-variant mb-1">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 6 characters"
                required
                minLength={6}
                className="w-full px-4 py-2.5 rounded-xl bg-surface-container-lowest border border-surface-container-high text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/25"
              />
            </div>

            {error && <p className="font-label-sm text-label-sm text-error">{error}</p>}

            <button
              type="submit"
              disabled={saving}
              className="w-full py-2.5 rounded-full bg-primary-container hover:bg-primary text-on-primary font-label-lg text-label-lg transition-colors"
            >
              {saving ? 'Entering…' : tab === 'signin' ? 'Enter Sanctuary' : 'Create My Sanctuary'}
            </button>

            {!user?.isDemo && (
              <button
                type="button"
                onClick={async () => {
                  await switchToDemo();
                  onClose();
                }}
                className="w-full py-2 text-center font-label-sm text-label-sm text-primary hover:underline"
              >
                Return to Noor’s Sanctuary Demo
              </button>
            )}
          </form>
        )}
      </div>
    </div>
  );
}

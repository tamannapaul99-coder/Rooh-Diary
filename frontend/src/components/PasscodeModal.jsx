import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export default function PasscodeModal({
  isOpen,
  title = 'Sanctuary Passcode',
  subtitle = 'Enter your 4-digit passcode to continue.',
  allowDismiss = true,
  onSuccess,
  onClose,
}) {
  const { verifyPasscode, user } = useAuth();
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const [checking, setChecking] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!/^\d{4}$/.test(pin)) {
      setError('Please enter your 4-digit PIN.');
      return;
    }
    setChecking(true);
    setError('');
    try {
      const ok = await verifyPasscode(pin);
      if (ok) {
        setPin('');
        onSuccess?.();
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Passcode did not match.');
    } finally {
      setChecking(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-6 bg-surface/80 backdrop-blur-md">
      <div className="bg-surface-container-lowest max-w-xs w-full p-6 rounded-3xl shadow-xl border border-surface-container flex flex-col items-center text-center">
        <div className="w-12 h-12 rounded-full bg-primary-fixed flex items-center justify-center text-primary mb-3">
          <span className="material-symbols-outlined text-[24px]">fingerprint</span>
        </div>
        <h3 className="font-headline-sm text-headline-sm text-on-surface mb-1">{title}</h3>
        <p className="font-body-sm text-body-sm text-on-surface-variant mb-4">{subtitle}</p>
        {user?.isDemo && (
          <p className="font-label-sm text-label-sm text-tertiary mb-3 px-3 py-1 rounded-full bg-surface-container-low">
            Demo Sanctuary PIN: 2026
          </p>
        )}

        <form onSubmit={handleSubmit} className="w-full space-y-3">
          <input
            type="password"
            inputMode="numeric"
            maxLength={4}
            value={pin}
            onChange={(e) => {
              setPin(e.target.value.replace(/\D/g, '').slice(0, 4));
              setError('');
            }}
            placeholder="••••"
            autoFocus
            className="w-full text-center tracking-[0.6em] text-xl py-3 px-4 rounded-2xl bg-surface-container-low text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
          {error && <p className="font-label-sm text-label-sm text-error">{error}</p>}

          <button
            type="submit"
            disabled={checking}
            className="w-full py-2.5 rounded-full bg-primary-container hover:bg-primary text-on-primary font-label-lg text-label-lg transition-colors disabled:opacity-60"
          >
            {checking ? 'Verifying…' : 'Unlock'}
          </button>

          {allowDismiss && (
            <button
              type="button"
              onClick={() => {
                setPin('');
                setError('');
                onClose?.();
              }}
              className="w-full py-2 text-on-surface-variant font-label-md text-label-md hover:text-on-surface"
            >
              Keep sealed
            </button>
          )}
        </form>
      </div>
    </div>
  );
}

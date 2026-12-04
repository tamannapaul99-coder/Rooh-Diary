import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import BottomNav from './BottomNav';
import ProfileModal from './ProfileModal';
import PasscodeModal from './PasscodeModal';
import { useAuth } from '../context/AuthContext';

const WORKSPACE_PREFIXES = ['/journal', '/sanctuary', '/write', '/whispers', '/reflections', '/scrolls'];

export default function Layout({ children }) {
  const location = useLocation();
  const { toast, user, isAppLocked, setIsAppLocked, showToast } = useAuth();
  const [profileOpen, setProfileOpen] = useState(false);

  const isJournalWorkspace = WORKSPACE_PREFIXES.some(
    (prefix) => location.pathname === prefix || location.pathname.startsWith(`${prefix}/`)
  );

  const handlePrivacyClick = () => {
    if (user?.passcodeEnabled && user?.hasPasscodePin) {
      setIsAppLocked(true);
    } else {
      showToast('Your sanctuary entries stay private to your account.', 'lock');
    }
  };

  return (
    <div className="bg-surface text-on-surface font-body-md text-body-md flex flex-col min-h-screen">
      <Header
        isJournalWorkspace={isJournalWorkspace}
        onOpenProfile={() => setProfileOpen(true)}
        onOpenPrivacy={handlePrivacyClick}
      />

      <main
        className={`flex-1 w-full pt-16 bg-surface flex flex-col relative ${
          isJournalWorkspace ? 'pb-24' : 'pb-0'
        }`}
      >
        {children}
      </main>

      {isJournalWorkspace ? <BottomNav /> : <Footer />}

      {/* Global Gentle Toast */}
      <div
        role="status"
        aria-live="polite"
        className={`fixed bottom-24 left-1/2 -translate-x-1/2 z-[65] transition-all duration-300 px-4 py-2.5 rounded-full bg-inverse-surface text-inverse-on-surface text-label-sm font-label-sm flex items-center gap-2 shadow-lg whitespace-nowrap ${
          toast.visible
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-2 pointer-events-none'
        }`}
      >
        <span className="material-symbols-outlined text-[18px] text-primary-fixed">
          {toast.icon || 'check_circle'}
        </span>
        <span>{toast.message}</span>
      </div>

      <ProfileModal
        isOpen={profileOpen}
        onClose={() => setProfileOpen(false)}
        onLockNow={() => setIsAppLocked(true)}
      />

      <PasscodeModal
        isOpen={isAppLocked && isJournalWorkspace}
        title="Sanctuary Sealed"
        subtitle="Enter your 4-digit passcode to re-enter your private sanctuary."
        allowDismiss={false}
        onSuccess={() => {
          setIsAppLocked(false);
          showToast('Sanctuary unlocked softly.');
        }}
      />
    </div>
  );
}

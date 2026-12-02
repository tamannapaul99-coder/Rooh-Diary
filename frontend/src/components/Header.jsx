import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ROUTE_SUBTITLES = {
  '/': 'Sanctuary',
  '/write': 'Write',
  '/whispers': 'Whispers',
  '/reflections': 'Reflections',
  '/scrolls': 'Past Scrolls',
};

export default function Header({ onOpenProfile, onOpenPrivacy }) {
  const location = useLocation();
  const { user, getAvatarSrc } = useAuth();

  const baseRoute = location.pathname.startsWith('/write')
    ? '/write'
    : location.pathname;
  const subtitle = ROUTE_SUBTITLES[baseRoute] || 'Sanctuary';

  return (
    <header className="fixed top-0 w-full z-50 pt-safe bg-surface/85 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.03)]">
      <div className="h-16 px-gutter flex items-center justify-between">
        <Link to="/" className="flex items-center gap-space-sm group">
          <img
            alt="Rooh Brand Emblem"
            className="h-8 w-8 rounded-full object-contain"
            src="/images/rooh-emblem.png"
          />
          <span className="font-headline-sm text-headline-sm text-on-surface tracking-tight ml-1">
            Rooh
          </span>
          <span className="font-label-sm text-label-sm text-on-surface-variant/80 ml-2 hidden sm:inline-block">
            • {subtitle}
          </span>
        </Link>

        <div className="flex items-center gap-space-md">
          <button
            type="button"
            onClick={onOpenPrivacy}
            className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-low text-on-surface-variant shadow-[0_1px_4px_rgba(44,44,46,0.02)] hover:bg-surface-container transition-colors"
            title={user?.passcodeEnabled ? 'Lock Sanctuary' : 'Private Sanctuary'}
          >
            <span className="material-symbols-outlined text-[16px] text-primary">lock</span>
            <span className="font-label-sm text-label-sm text-on-surface-variant">Private</span>
          </button>

          <button
            type="button"
            aria-label="Profile"
            onClick={onOpenProfile}
            className="w-11 h-11 flex items-center justify-center rounded-full hover:bg-surface-container transition-colors duration-200"
          >
            <img
              alt={user?.name || 'Profile'}
              className="w-8 h-8 rounded-full object-cover shadow-[0_2px_6px_rgba(0,0,0,0.04)]"
              src={getAvatarSrc()}
            />
          </button>
        </div>
      </div>
    </header>
  );
}

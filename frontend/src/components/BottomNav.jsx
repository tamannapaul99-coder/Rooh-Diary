import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';

export default function BottomNav() {
  const location = useLocation();
  const isSanctuaryActive =
    location.pathname === '/journal' ||
    location.pathname === '/sanctuary' ||
    location.pathname === '/scrolls';
  const isWriteActive = location.pathname.startsWith('/write');
  const isWhispersActive = location.pathname === '/whispers';
  const isReflectionsActive = location.pathname === '/reflections';

  return (
    <nav
      aria-label="Private Sanctuary Navigation"
      className="fixed bottom-0 w-full z-50 pb-safe bg-surface/95 backdrop-blur-xl border-t border-surface-container/60 shadow-[0_-2px_12px_rgba(48,45,43,0.03)]"
    >
      <div className="flex justify-around items-center h-20 px-gutter max-w-lg mx-auto">
        <NavLink
          to="/journal"
          className={`flex flex-col items-center justify-center min-w-[56px] min-h-[44px] gap-0.5 transition-all duration-200 ${
            isSanctuaryActive
              ? 'text-primary font-semibold'
              : 'text-on-surface-variant hover:text-on-surface'
          }`}
        >
          <span className="material-symbols-outlined text-[24px]">spa</span>
          <span className="font-label-sm text-label-sm tracking-wide">Sanctuary</span>
        </NavLink>

        <NavLink
          to="/write"
          className={`flex flex-col items-center justify-center min-w-[56px] min-h-[44px] -translate-y-2 group transition-all duration-200 ${
            isWriteActive ? 'text-primary font-semibold' : ''
          }`}
        >
          <div className="w-12 h-12 rounded-full bg-primary-container text-on-primary flex items-center justify-center shadow-[0_4px_16px_rgba(122,154,133,0.35)] hover:bg-primary transition-all duration-200">
            <span className="material-symbols-outlined text-[24px]">edit_note</span>
          </div>
          <span
            className={`font-label-sm text-label-sm tracking-wide mt-1 ${
              isWriteActive
                ? 'text-primary font-semibold'
                : 'text-on-surface-variant group-hover:text-on-surface'
            }`}
          >
            Write
          </span>
        </NavLink>

        <NavLink
          to="/whispers"
          className={`flex flex-col items-center justify-center min-w-[56px] min-h-[44px] gap-0.5 transition-all duration-200 ${
            isWhispersActive
              ? 'text-primary font-semibold'
              : 'text-on-surface-variant hover:text-on-surface'
          }`}
        >
          <span className="material-symbols-outlined text-[24px]">air</span>
          <span className="font-label-sm text-label-sm tracking-wide">Whispers</span>
        </NavLink>

        <NavLink
          to="/reflections"
          className={`flex flex-col items-center justify-center min-w-[56px] min-h-[44px] gap-0.5 transition-all duration-200 ${
            isReflectionsActive
              ? 'text-primary font-semibold'
              : 'text-on-surface-variant hover:text-on-surface'
          }`}
        >
          <span className="material-symbols-outlined text-[24px]">cloud_circle</span>
          <span className="font-label-sm text-label-sm tracking-wide">Reflections</span>
        </NavLink>
      </div>
    </nav>
  );
}

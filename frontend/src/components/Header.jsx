import React, { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const PUBLIC_NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/explore', label: 'Explore' },
  { to: '/prompts', label: 'Prompts' },
  { to: '/blog', label: 'Blog' },
  { to: '/about', label: 'About' },
  { to: '/faq', label: 'FAQ' },
  { to: '/contact', label: 'Contact' },
];

export default function Header({ onOpenProfile, onOpenPrivacy, isJournalWorkspace }) {
  const location = useLocation();
  const { user, getAvatarSrc } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 w-full z-50 pt-safe bg-surface/90 backdrop-blur-xl border-b border-surface-container/80 shadow-[0_1px_8px_rgba(48,45,43,0.03)]">
      <div className="max-w-6xl mx-auto h-16 px-4 sm:px-6 flex items-center justify-between gap-4">
        {/* Brand */}
        <Link
          to="/"
          onClick={() => setMobileMenuOpen(false)}
          className="flex items-center gap-2.5 shrink-0 group"
        >
          <img
            alt="Rooh Diary emblem"
            className="h-8 w-8 rounded-full object-contain"
            src="/images/rooh-emblem.png"
            width="32"
            height="32"
          />
          <div className="flex items-baseline gap-2">
            <span className="font-headline-sm text-headline-sm text-on-surface tracking-tight">
              Rooh Diary
            </span>
            {isJournalWorkspace && (
              <span className="font-label-sm text-label-sm text-tertiary hidden sm:inline-block">
                • Private Sanctuary
              </span>
            )}
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-6">
          {PUBLIC_NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `font-label-md text-[14px] transition-colors duration-200 ${
                  isActive
                    ? 'text-primary font-semibold'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          {isJournalWorkspace ? (
            <button
              type="button"
              onClick={onOpenPrivacy}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-container-low text-on-surface-variant hover:bg-surface-container transition-colors"
              title={user?.passcodeEnabled ? 'Lock Sanctuary' : 'Private Sanctuary'}
            >
              <span className="material-symbols-outlined text-[16px] text-primary">lock</span>
              <span className="font-label-sm text-label-sm">Private</span>
            </button>
          ) : (
            <Link
              to="/journal"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary-container hover:bg-primary text-on-primary font-label-md text-[13px] font-semibold shadow-sm transition-all duration-200"
            >
              <span className="material-symbols-outlined text-[16px]">edit_note</span>
              <span>My Journal</span>
            </Link>
          )}

          <button
            type="button"
            aria-label="Account & Sanctuary Profile"
            onClick={onOpenProfile}
            className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-container transition-colors"
          >
            <img
              alt={user?.name || 'Profile'}
              className="w-8 h-8 rounded-full object-cover shadow-sm"
              src={getAvatarSrc()}
              width="32"
              height="32"
            />
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((open) => !open)}
            className="lg:hidden w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-container text-on-surface transition-colors"
          >
            <span className="material-symbols-outlined text-[24px]">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Hamburger Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-surface border-t border-surface-container px-5 py-5 space-y-2 shadow-lg animate-gentle-in">
          <div className="grid grid-cols-1 gap-1">
            {PUBLIC_NAV_LINKS.map((item) => {
              const active =
                item.to === '/'
                  ? location.pathname === '/'
                  : location.pathname.startsWith(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-4 py-2.5 rounded-xl font-body-md text-[15px] transition-colors ${
                    active
                      ? 'bg-primary-fixed/40 text-primary font-semibold'
                      : 'text-on-surface hover:bg-surface-container-low'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
          <div className="pt-3 border-t border-surface-container flex flex-col gap-2">
            <Link
              to="/journal"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-3 rounded-full bg-primary-container hover:bg-primary text-on-primary font-label-lg text-label-lg text-center flex items-center justify-center gap-2 transition-colors"
            >
              <span className="material-symbols-outlined text-[18px]">spa</span>
              <span>Open My Journal</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

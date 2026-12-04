import React from 'react';
import { Link } from 'react-router-dom';
import SeoHead from '../components/SeoHead';

export default function NotFoundPage() {
  return (
    <>
      <SeoHead
        title="Page Not Found | Rooh Diary"
        description="The page you requested could not be found on Rooh Diary."
        path="/404"
        noindex
      />

      <div className="max-w-xl mx-auto px-5 py-24 text-center space-y-6 animate-gentle-in">
        <div className="w-14 h-14 mx-auto rounded-[50%_50%_50%_15%] rotate-45 bg-primary-fixed flex items-center justify-center">
          <span className="w-3.5 h-3.5 rounded-full bg-primary -rotate-45" />
        </div>
        <div className="space-y-2">
          <p className="font-label-sm text-label-sm uppercase tracking-wider text-tertiary">
            404 • Quiet Detour
          </p>
          <h1 className="font-headline-lg text-headline-lg text-on-surface">
            This page could not be found
          </h1>
          <p className="font-body-md text-body-md text-on-surface-variant">
            Take a slow breath—you can return home, browse guided prompts, or open your private
            journal.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="px-6 py-2.5 rounded-full bg-primary-container hover:bg-primary text-on-primary font-label-lg text-label-lg"
          >
            Go Home
          </Link>
          <Link
            to="/prompts"
            className="px-5 py-2.5 rounded-full bg-surface-container-lowest border border-surface-container text-on-surface font-label-lg text-label-lg hover:bg-surface-container-low"
          >
            Browse Prompts
          </Link>
          <Link
            to="/journal"
            className="px-5 py-2.5 rounded-full bg-surface-container-lowest border border-surface-container text-on-surface font-label-lg text-label-lg hover:bg-surface-container-low"
          >
            My Journal
          </Link>
        </div>
      </div>
    </>
  );
}

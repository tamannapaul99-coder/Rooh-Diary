import React from 'react';
import { Link } from 'react-router-dom';
import SeoHead from '../components/SeoHead';

export default function PrivacyPage() {
  return (
    <>
      <SeoHead
        title="Privacy Policy | Rooh Diary"
        description="Read how Rooh Diary protects your private journal entries, mood logs, and personal data—with zero public indexing and full data deletion."
        path="/privacy-policy"
      />

      <article className="max-w-3xl mx-auto px-5 sm:px-6 py-12 sm:py-16 space-y-8 animate-gentle-in">
        <header className="space-y-3">
          <span className="inline-block px-3.5 py-1 rounded-full bg-surface-container-low text-tertiary font-label-sm text-label-sm">
            Trust &amp; Privacy
          </span>
          <h1 className="font-headline-xl-mobile sm:font-headline-lg text-headline-xl-mobile sm:text-headline-lg text-on-surface">
            Privacy Policy
          </h1>
          <p className="font-label-sm text-label-sm text-tertiary">Last updated: December 2026</p>
        </header>

        <section className="space-y-3">
          <h2 className="font-headline-md text-headline-md text-on-surface">
            1. Your Journal Entries Belong Only to You
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
            Rooh Diary is an emotional sanctuary journal. Private journal entries, mood logs,
            saved prompts, comforts held, and unsent letters are stored in association with your
            authenticated account (`userId`) and are accessible solely when you are signed in with
            your private session token.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-headline-md text-headline-md text-on-surface">
            2. Zero Public Indexing of Private Content
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
            Private sanctuary routes (`/journal`, `/write`, `/scrolls`, `/reflections`,
            `/whispers`) are strictly protected with `noindex, nofollow` meta directives, excluded
            from our XML sitemap, and disallowed in `robots.txt`. Private journal entries are never
            exposed through public APIs or search engine results.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-headline-md text-headline-md text-on-surface">
            3. Anonymous Whisper Stream
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
            Only when you explicitly choose <strong>Release to Whispers</strong> does a short
            reflection appear in The Whisper Stream—and it is published anonymously without your
            name, email, or user profile attached.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-headline-md text-headline-md text-on-surface">
            4. Data Export &amp; Permanent Deletion
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
            You may export your complete Sanctuary Archive as JSON at any time from{' '}
            <Link to="/reflections" className="text-primary hover:underline">
              Reflections → Sanctuary Settings
            </Link>
            . Registered account holders can also permanently delete their account and all
            associated entries, mood logs, saved prompts, and unsent letters from the same settings
            panel.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-headline-md text-headline-md text-on-surface">
            5. Contact &amp; Privacy Questions
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
            If you have any questions regarding privacy or data deletion, please reach out via our{' '}
            <Link to="/contact" className="text-primary hover:underline">
              Contact page
            </Link>
            .
          </p>
        </section>
      </article>
    </>
  );
}

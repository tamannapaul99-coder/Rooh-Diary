import React from 'react';
import { Link } from 'react-router-dom';
import SeoHead, { getOrganizationSchema } from '../components/SeoHead';

export default function AboutPage() {
  return (
    <>
      <SeoHead
        title="About Rooh Diary – Our Emotional Wellness Journal & Vision"
        description="Learn the story behind Rooh Diary, why emotional journaling matters, and how our minimalist sanctuary supports self-expression and self-discovery."
        path="/about"
        structuredData={[
          getOrganizationSchema(),
          {
            '@context': 'https://schema.org',
            '@type': 'AboutPage',
            name: 'About Rooh Diary',
            description:
              'The vision, mission, and emotional philosophy behind Rooh Diary.',
          },
        ]}
      />

      <article className="max-w-4xl mx-auto px-5 sm:px-6 py-12 sm:py-16 space-y-12 animate-gentle-in">
        <header className="space-y-5 text-center max-w-2xl mx-auto">
          <span className="inline-block px-3.5 py-1 rounded-full bg-surface-container-low text-tertiary font-label-sm text-label-sm">
            About Rooh Diary
          </span>
          <h1 className="font-headline-xl-mobile sm:font-headline-xl text-headline-xl-mobile sm:text-headline-xl text-on-surface">
            A quiet digital room built for your honest inner voice
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
            The word <em>Rooh</em> means spirit, essence, or soul. Rooh Diary was created for the
            feelings we carry quietly—the ones that deserve patience, privacy, and gentle clarity.
          </p>
        </header>

        <div className="rounded-3xl overflow-hidden bg-surface-container-low border border-surface-container">
          <img
            src="/images/about-sanctuary.svg"
            alt="Rooh Diary brand illustration symbolizing inner stillness and sanctuary"
            width="760"
            height="520"
            className="w-full max-h-[380px] object-cover"
          />
        </div>

        <section className="space-y-4">
          <h2 className="font-headline-lg-mobile sm:font-headline-lg text-headline-lg-mobile sm:text-headline-lg text-on-surface">
            Why we built an emotional wellness journal instead of another notes app
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
            Most digital tools treat your mind like a task list—filled with notification badges,
            streak anxiety, and bright clutter. When you sit down to process grief, confusion,
            gratitude, or quiet joy, harsh interfaces get in the way.
          </p>
          <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
            Rooh Diary replaces urgency with stillness. Warm ivory surfaces, unhurried serif
            typography, ambient rainfall soundscapes, and a 30-day Mood Tapestry work together to
            make private reflection feel like opening fine linen stationery at the end of a long day.
          </p>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <section className="p-7 rounded-2xl bg-surface-container-lowest border border-surface-container space-y-3 shadow-sm">
            <h2 className="font-headline-md text-headline-md text-on-surface">Our Vision</h2>
            <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
              A world where pausing to check in with your own heart feels as natural and respected
              as caring for your physical health—free from judgment or performative metrics.
            </p>
          </section>

          <section className="p-7 rounded-2xl bg-surface-container-lowest border border-surface-container space-y-3 shadow-sm">
            <h2 className="font-headline-md text-headline-md text-on-surface">Our Mission</h2>
            <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
              To offer a strictly private, deeply comforting personal journal online paired with
              thoughtful guided prompts and editorial guides for lifelong self-discovery.
            </p>
          </section>
        </div>

        <section className="space-y-4">
          <h2 className="font-headline-md text-headline-md text-on-surface">
            How Rooh Diary supports self-expression and self-discovery
          </h2>
          <ul className="space-y-3 font-body-md text-body-md text-on-surface-variant">
            <li className="flex items-start gap-3">
              <span className="material-symbols-outlined text-primary mt-0.5">check_circle</span>
              <span>
                <strong>Strictly Private Entries:</strong> Your pages, unsent letters, and mood
                history belong solely to your authenticated account and are never exposed to search engines.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="material-symbols-outlined text-primary mt-0.5">check_circle</span>
              <span>
                <strong>Guided Prompts &amp; Reflection Tools:</strong> Over 70 categorized prompts,
                emotional check-ins, and an Unsent Letters Vault help when words feel hard to start.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="material-symbols-outlined text-primary mt-0.5">check_circle</span>
              <span>
                <strong>Anonymous Whisper Stream:</strong> When you want to release a heavy thought
                anonymously without profiles or metrics, you can drift it gently into the stream.
              </span>
            </li>
          </ul>
        </section>

        <div className="p-8 rounded-3xl bg-gradient-to-br from-tertiary-fixed/35 to-surface-container-low border border-surface-container flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1">
            <h2 className="font-headline-md text-headline-md text-on-surface">
              Ready to write your first page?
            </h2>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Explore our prompts or step directly into your private journal.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/prompts"
              className="px-5 py-2.5 rounded-full bg-surface-container-lowest border border-surface-container text-on-surface font-label-lg text-label-lg hover:bg-surface-container transition-colors"
            >
              Browse Prompts
            </Link>
            <Link
              to="/journal"
              className="px-6 py-2.5 rounded-full bg-primary-container hover:bg-primary text-on-primary font-label-lg text-label-lg transition-colors"
            >
              Open My Journal
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}

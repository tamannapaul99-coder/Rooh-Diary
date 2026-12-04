import React from 'react';
import { Link } from 'react-router-dom';
import SeoHead from '../components/SeoHead';

export default function TermsPage() {
  return (
    <>
      <SeoHead
        title="Terms and Conditions | Rooh Diary"
        description="Review the Terms and Conditions for using Rooh Diary's emotional journaling platform, prompt library, and anonymous Whisper Stream."
        path="/terms"
      />

      <article className="max-w-3xl mx-auto px-5 sm:px-6 py-12 sm:py-16 space-y-8 animate-gentle-in">
        <header className="space-y-3">
          <span className="inline-block px-3.5 py-1 rounded-full bg-surface-container-low text-tertiary font-label-sm text-label-sm">
            Legal &amp; Guidelines
          </span>
          <h1 className="font-headline-xl-mobile sm:font-headline-lg text-headline-xl-mobile sm:text-headline-lg text-on-surface">
            Terms and Conditions
          </h1>
          <p className="font-label-sm text-label-sm text-tertiary">Last updated: December 2026</p>
        </header>

        <section className="space-y-3">
          <h2 className="font-headline-md text-headline-md text-on-surface">
            1. Purpose of Rooh Diary
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
            Rooh Diary provides a digital space for personal reflection, emotional journaling, and
            mindful self-discovery. Rooh Diary is not a medical, psychiatric, or emergency mental
            health service. If you are experiencing severe distress or crisis, please reach out to
            a qualified professional or local support helpline immediately.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-headline-md text-headline-md text-on-surface">
            2. Respectful Use &amp; Whisper Stream Conduct
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
            When releasing thoughts into the anonymous Whisper Stream, users agree not to post
            harassment, hate speech, personal identifying information of others, spam, or harmful
            material.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-headline-md text-headline-md text-on-surface">
            3. Ownership of Your Writing
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
            You retain full ownership of all private journal entries and unsent letters you create
            in Rooh Diary. You may edit, export, or delete your entries at any time.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-headline-md text-headline-md text-on-surface">
            4. Questions
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
            For questions about these Terms and Conditions, please visit our{' '}
            <Link to="/contact" className="text-primary hover:underline">
              Contact page
            </Link>{' '}
            or read our{' '}
            <Link to="/privacy-policy" className="text-primary hover:underline">
              Privacy Policy
            </Link>
            .
          </p>
        </section>
      </article>
    </>
  );
}

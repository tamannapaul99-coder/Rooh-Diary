import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import SeoHead from '../components/SeoHead';

const FAQS = [
  {
    q: 'What is emotional journaling?',
    a: 'Emotional journaling is the practice of writing honestly about how experiences feel inside you rather than simply listing events. It gives unspoken sadness, anxiety, gratitude, or relief a calm, private space so you can process feelings and build emotional clarity.',
  },
  {
    q: 'How can I start journaling?',
    a: 'Start small and remove perfectionism. Open Rooh Diary for three to five minutes, select how your heart feels right now, and answer one guided prompt—or begin with a single honest sentence such as "Right now, I notice..."',
  },
  {
    q: 'How often should I write?',
    a: 'Write as often as feels supportive rather than obligatory. Many people enjoy a brief evening check-in three to five times a week, while others write daily during intense seasons or once on quiet Sundays.',
  },
  {
    q: 'What should I write in my journal?',
    a: 'You can write anything sitting on your chest: a conversation you cannot stop replaying, physical tension you noticed, a quiet moment of gratitude, an unsent letter to someone, or a response to one of Rooh Diary’s 70 guided prompts.',
  },
  {
    q: 'Are digital journals useful?',
    a: 'Yes. A digital journal lets you write wherever you are, search past scrolls by mood or tag, visualize patterns in a 30-day Mood Tapestry, and lock entries behind authentication and a private passcode.',
  },
  {
    q: 'How can journaling improve self-awareness?',
    a: 'Over weeks, private entries reveal patterns invisible in a single day—such as which boundaries protect your peace, what triggers emotional fatigue, and how your values evolve over time.',
  },
  {
    q: 'Are my journal entries private?',
    a: 'Yes. Private journal entries, mood logs, and unsent letters inside Rooh Diary are protected by account authentication, excluded from search engine indexing via noindex and robots.txt, and never shared publicly unless you explicitly choose to release an anonymous whisper.',
  },
];

export default function FaqPage() {
  const [openIndex, setOpenIndex] = useState(0);

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };

  return (
    <>
      <SeoHead
        title="Frequently Asked Questions About Emotional Journaling | Rooh Diary"
        description="Find clear answers on how to start an emotional journal, how often to write, privacy protections, and how digital journaling improves self-awareness."
        path="/faq"
        structuredData={faqSchema}
      />

      <div className="max-w-3xl mx-auto px-5 sm:px-6 py-12 sm:py-16 space-y-10 animate-gentle-in">
        <header className="space-y-4">
          <span className="inline-block px-3.5 py-1 rounded-full bg-surface-container-low text-tertiary font-label-sm text-label-sm">
            Help &amp; Guidance
          </span>
          <h1 className="font-headline-xl-mobile sm:font-headline-xl text-headline-xl-mobile sm:text-headline-xl text-on-surface">
            Frequently Asked Questions
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
            Honest answers about beginning an emotional journaling practice and keeping your
            sanctuary strictly private.
          </p>
        </header>

        <div className="space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.q}
                className="rounded-2xl bg-surface-container-lowest border border-surface-container shadow-sm overflow-hidden"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-surface-container-low/50 transition-colors"
                >
                  <h2 className="font-headline-sm text-[19px] text-on-surface">{item.q}</h2>
                  <span className="material-symbols-outlined text-primary shrink-0">
                    {isOpen ? 'remove' : 'add'}
                  </span>
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 pt-1 font-body-md text-body-md text-on-surface-variant leading-relaxed border-t border-surface-container/60">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="p-7 rounded-3xl bg-surface-container-low border border-surface-container flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="font-headline-sm text-headline-sm text-on-surface">
              Still have a question?
            </h2>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Send us a quiet note anytime or explore our prompt library.
            </p>
          </div>
          <div className="flex gap-3">
            <Link
              to="/contact"
              className="px-5 py-2.5 rounded-full bg-surface-container-lowest border border-surface-container font-label-md text-label-md text-on-surface hover:bg-surface-container"
            >
              Contact Us
            </Link>
            <Link
              to="/journal"
              className="px-5 py-2.5 rounded-full bg-primary-container hover:bg-primary text-on-primary font-label-md text-label-md"
            >
              Open Journal
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

import React from 'react';
import { Link } from 'react-router-dom';
import SeoHead from '../components/SeoHead';

const PILLARS = [
  {
    icon: 'self_improvement',
    title: '1. Understanding Yourself',
    summary:
      'True self-knowledge comes from noticing what restores you, what drains you, and which choices feel authentically yours rather than borrowed from expectations.',
    practice:
      'Try ending each week by rereading two recent entries and highlighting any sentence that surprised you with its honesty.',
    blogLink: '/blog/how-journaling-helps-you-understand-yourself-better',
    blogLabel: 'Read: How Journaling Helps You Understand Yourself Better',
    promptLink: '/prompts',
  },
  {
    icon: 'water_drop',
    title: '2. Exploring Emotions',
    summary:
      'Feelings like heaviness, longing, or quiet anxiety carry information—not weakness. Naming emotions accurately helps your nervous system soften.',
    practice:
      'Move past "I feel stressed" and ask: "Is this exhaustion, disappointment, grief, or an unspoken boundary?"',
    blogLink: '/blog/20-journal-prompts-to-understand-your-emotions',
    blogLabel: 'Read: 20 Journal Prompts to Understand Your Emotions',
    promptLink: '/prompts',
  },
  {
    icon: 'visibility',
    title: '3. Building Self-Awareness',
    summary:
      'Self-awareness is the quiet pause between a feeling and your reaction. Tracking moods across thirty days makes emotional rhythms clear without shame.',
    practice:
      'Check in with your Mood Tapestry once daily so you notice how sleep, solitude, and conversations shape your inner weather.',
    blogLink: '/blog/what-is-emotional-journaling-and-why-does-it-matter',
    blogLabel: 'Read: What Is Emotional Journaling and Why Does It Matter?',
    promptLink: '/reflections',
  },
  {
    icon: 'spa',
    title: '4. Developing Positive Habits',
    summary:
      'Lasting emotional habits grow through gentleness, not perfectionism. Five minutes of honest writing beats an exhausting hour you abandon next week.',
    practice:
      'Pair your journal with an existing ritual—morning tea or turning off lights at night—and keep the bar small on tired days.',
    blogLink: '/blog/how-to-start-a-daily-journaling-habit',
    blogLabel: 'Read: How to Start a Daily Journaling Habit',
    promptLink: '/journal',
  },
  {
    icon: 'air',
    title: '5. Practicing Mindfulness',
    summary:
      'Mindfulness in writing means staying present with the breath, the sound of soft rain, and what is genuinely true right now.',
    practice:
      'Take three slow breaths with Rooh Diary’s breathing anchor before typing your first sentence.',
    blogLink: '/blog/gratitude-journaling-a-simple-practice-for-everyday-life',
    blogLabel: 'Read: Gratitude Journaling for Everyday Life',
    promptLink: '/write',
  },
  {
    icon: 'trending_up',
    title: '6. Understanding Personal Growth',
    summary:
      'Personal growth rarely looks dramatic day to day. It appears quietly when old triggers sting less and your inner voice sounds kinder.',
    practice:
      'Use monthly reflection challenges and unsent letters to honor how far you have walked.',
    blogLink: '/blog/30-days-of-self-reflection-a-journaling-challenge',
    blogLabel: 'Read: 30 Days of Self-Reflection Challenge',
    promptLink: '/prompts',
  },
];

export default function ExplorePage() {
  return (
    <>
      <SeoHead
        title="Explore Self-Discovery & Emotional Awareness | Rooh Diary"
        description="Explore emotional awareness, mindful habits, and self-discovery guides with Rooh Diary. Practical reflection pathways and internal journaling prompts."
        path="/explore"
      />

      <div className="max-w-6xl mx-auto px-5 sm:px-6 py-12 sm:py-16 space-y-12 animate-gentle-in">
        <header className="max-w-3xl space-y-4">
          <span className="inline-block px-3.5 py-1 rounded-full bg-surface-container-low text-tertiary font-label-sm text-label-sm">
            Explore • Self-Discovery Pathways
          </span>
          <h1 className="font-headline-xl-mobile sm:font-headline-xl text-headline-xl-mobile sm:text-headline-xl text-on-surface">
            Understanding your emotions, habits, and inner growth
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
            Explore six grounded pillars of emotional wellness—each connected to deeper reading
            and guided prompts you can bring directly into your private journal.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PILLARS.map((pillar) => (
            <section
              key={pillar.title}
              className="p-7 rounded-3xl bg-surface-container-lowest border border-surface-container shadow-sm flex flex-col justify-between space-y-5"
            >
              <div className="space-y-3">
                <div className="w-11 h-11 rounded-full bg-primary-fixed/60 text-primary flex items-center justify-center">
                  <span className="material-symbols-outlined text-[22px]">{pillar.icon}</span>
                </div>
                <h2 className="font-headline-md text-headline-md text-on-surface">
                  {pillar.title}
                </h2>
                <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                  {pillar.summary}
                </p>
                <div className="p-4 rounded-2xl bg-surface-container-low">
                  <p className="font-body-sm text-body-sm text-on-surface">
                    <strong>Gentle practice:</strong> {pillar.practice}
                  </p>
                </div>
              </div>

              <div className="pt-2 border-t border-surface-container flex flex-col gap-2">
                <Link
                  to={pillar.blogLink}
                  className="font-label-md text-label-md text-primary hover:underline inline-flex items-center gap-1"
                >
                  <span>{pillar.blogLabel}</span>
                  <span className="material-symbols-outlined text-[15px]">arrow_forward</span>
                </Link>
                <Link
                  to={pillar.promptLink}
                  className="font-label-sm text-label-sm text-tertiary hover:text-on-surface"
                >
                  Open related journaling exercise →
                </Link>
              </div>
            </section>
          ))}
        </div>

        <section className="rounded-3xl bg-gradient-to-br from-secondary-container/40 to-surface-container-low border border-surface-container p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h2 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface">
              Put insight into quiet practice
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Self-discovery deepens when reflection moves from reading into your own words.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/blog"
              className="px-5 py-3 rounded-full bg-surface-container-lowest border border-surface-container font-label-lg text-label-lg text-on-surface hover:bg-surface-container"
            >
              Read the Blog
            </Link>
            <Link
              to="/write"
              className="px-6 py-3 rounded-full bg-primary-container hover:bg-primary text-on-primary font-label-lg text-label-lg"
            >
              Start Writing
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}

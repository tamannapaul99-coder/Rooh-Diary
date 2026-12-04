import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../api/client';
import SeoHead, { getOrganizationSchema, getWebsiteSchema } from '../components/SeoHead';

const BENEFITS = [
  {
    icon: 'psychology',
    title: 'Clear Mental Clutter',
    desc: 'Moving tangled thoughts onto a private page slows racing worries and restores quiet mental room.',
  },
  {
    icon: 'favorite_border',
    title: 'Honest Emotional Release',
    desc: 'Express sadness, gratitude, fear, or quiet relief without editing yourself for anyone else.',
  },
  {
    icon: 'grain',
    title: 'Track Emotional Patterns',
    desc: 'Notice recurring feelings across your 30-day Mood Tapestry and learn what genuinely restores your peace.',
  },
  {
    icon: 'lock',
    title: 'Strictly Private Sanctuary',
    desc: 'Protected by authentication, optional passcode lock, and never indexed by search engines.',
  },
];

const FEATURED_PROMPTS = [
  {
    category: 'Self-Discovery',
    text: 'When do I feel most unmistakably like myself, without performing for anyone?',
  },
  {
    category: 'Emotional Expression',
    text: 'What emotion have I been carrying all week that I haven’t named yet?',
  },
  {
    category: 'Healing & Reflection',
    text: 'What am I still blaming myself for that deserves compassion instead?',
  },
];

const MOOD_PREVIEW = [
  { label: 'Quiet', bg: 'bg-[#E8EFEA]', text: 'text-[#2F4D3C]', dot: 'bg-[#7A9A85]' },
  { label: 'Fragile', bg: 'bg-[#EDE8F2]', text: 'text-[#4B4359]', dot: 'bg-[#8F81A3]' },
  { label: 'Grateful', bg: 'bg-[#F7EFE6]', text: 'text-[#534436]', dot: 'bg-[#D8A77E]' },
  { label: 'Heavy', bg: 'bg-[#E6EAEB]', text: 'text-[#364245]', dot: 'bg-[#7A8E91]' },
  { label: 'Yearning', bg: 'bg-[#F5ECEB]', text: 'text-[#593F3E]', dot: 'bg-[#B88684]' },
];

export default function HomePage() {
  const navigate = useNavigate();
  const [articles, setArticles] = useState([]);
  const [articlesLoading, setArticlesLoading] = useState(true);
  const [selectedPreviewMood, setSelectedPreviewMood] = useState('Quiet');

  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState({ type: '', message: '' });
  const [subscribing, setSubscribing] = useState(false);

  useEffect(() => {
    let active = true;
    api
      .get('/blog', { params: { featured: 'true' } })
      .then((res) => {
        if (active) setArticles((res.data.articles || []).slice(0, 3));
      })
      .catch(() => {})
      .finally(() => {
        if (active) setArticlesLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    const cleaned = newsletterEmail.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setNewsletterStatus({
        type: 'error',
        message: 'Please enter a valid email address.',
      });
      return;
    }

    setSubscribing(true);
    setNewsletterStatus({ type: '', message: '' });
    try {
      const { data } = await api.post('/newsletter', {
        email: cleaned,
        source: 'homepage',
      });
      setNewsletterStatus({ type: 'success', message: data.message });
      setNewsletterEmail('');
    } catch (err) {
      setNewsletterStatus({
        type: 'error',
        message: err.response?.data?.message || 'Could not subscribe right now.',
      });
    } finally {
      setSubscribing(false);
    }
  };

  return (
    <>
      <SeoHead
        title="Rooh Diary – Emotional Journaling & Self-Discovery"
        description="Explore Rooh Diary, your personal space for emotional journaling, self-reflection and self-discovery. Find meaningful journaling prompts and reconnect with yourself."
        path="/"
        structuredData={[
          getOrganizationSchema(),
          getWebsiteSchema(),
          {
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            name: 'Rooh Diary – Emotional Journaling & Self-Discovery',
            description:
              'Explore Rooh Diary, your personal space for emotional journaling, self-reflection and self-discovery.',
          },
        ]}
      />

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-5 sm:px-6 pt-10 pb-16 sm:pt-14 sm:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-6 animate-gentle-in">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface-container-low border border-surface-container text-tertiary font-label-sm text-label-sm tracking-wide">
              <span className="w-2 h-2 rounded-full bg-primary-container" />
              <span>Rooh Diary • Emotional Sanctuary Journal</span>
            </div>

            <h1 className="font-headline-xl-mobile sm:font-headline-xl text-headline-xl-mobile sm:text-headline-xl text-on-surface leading-tight">
              Some feelings are too deep for words, but they deserve a place to live.
            </h1>

            <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed max-w-2xl">
              Welcome to Rooh Diary, your personal space to pause, reflect, express and reconnect
              with yourself. Let your thoughts flow freely, one page at a time.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
              <Link
                to="/journal"
                className="px-7 py-3.5 rounded-full bg-primary-container hover:bg-primary text-on-primary font-label-lg text-label-lg shadow-sm transition-all duration-200 inline-flex items-center justify-center gap-2"
              >
                <span>Start Your Journey</span>
                <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </Link>
              <Link
                to="/explore"
                className="px-7 py-3.5 rounded-full bg-surface-container-lowest border border-surface-container hover:bg-surface-container-low text-on-surface font-label-lg text-label-lg transition-all duration-200 inline-flex items-center justify-center gap-2"
              >
                <span>Explore Journaling</span>
              </Link>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-2 text-label-md text-tertiary">
              <span className="inline-flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[16px] text-primary">lock</span>
                Private &amp; Unindexed Entries
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[16px] text-primary">spa</span>
                70+ Guided Prompts
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[16px] text-primary">grain</span>
                30-Day Mood Tapestry
              </span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl overflow-hidden bg-surface-container-low border border-surface-container shadow-[0_12px_32px_-8px_rgba(48,45,43,0.08)]">
              <img
                src="/images/hero-sanctuary.svg"
                alt="Open Rooh Diary emotional wellness journal on linen surface beside sage leaves"
                width="760"
                height="580"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Why Emotional Journaling Matters */}
      <section className="bg-surface-container-low/70 border-y border-surface-container py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 space-y-10">
          <div className="max-w-2xl space-y-3">
            <span className="font-label-sm text-label-sm uppercase tracking-wider text-tertiary font-semibold">
              Why Emotional Journaling Matters
            </span>
            <h2 className="font-headline-lg-mobile sm:font-headline-lg text-headline-lg-mobile sm:text-headline-lg text-on-surface">
              A quieter alternative to noisy productivity apps
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
              Rooh Diary is crafted for emotional clarity rather than streaks or metrics—giving you
              a calm self-reflection journal where every feeling is welcome.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {BENEFITS.map((item) => (
              <div
                key={item.title}
                className="p-6 rounded-2xl bg-surface-container-lowest border border-surface-container/70 shadow-sm space-y-3"
              >
                <div className="w-10 h-10 rounded-full bg-primary-fixed/60 text-primary flex items-center justify-center">
                  <span className="material-symbols-outlined text-[20px]">{item.icon}</span>
                </div>
                <h3 className="font-headline-sm text-headline-sm text-on-surface">{item.title}</h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Journaling Prompts */}
      <section className="max-w-6xl mx-auto px-5 sm:px-6 py-16 sm:py-20 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2 max-w-xl">
            <span className="font-label-sm text-label-sm uppercase tracking-wider text-tertiary font-semibold">
              Guided Journaling
            </span>
            <h2 className="font-headline-lg-mobile sm:font-headline-lg text-headline-lg-mobile sm:text-headline-lg text-on-surface">
              Begin with a gentle question
            </h2>
          </div>
          <Link
            to="/prompts"
            className="inline-flex items-center gap-1.5 font-label-lg text-label-lg text-primary hover:underline"
          >
            <span>Explore all 70 prompts</span>
            <span className="material-symbols-outlined text-[18px]">chevron_right</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {FEATURED_PROMPTS.map((prompt) => (
            <div
              key={prompt.text}
              className="p-6 rounded-2xl bg-gradient-to-br from-tertiary-fixed/35 to-surface-container-lowest border border-surface-container flex flex-col justify-between space-y-5 shadow-sm"
            >
              <div className="space-y-2">
                <span className="inline-block px-3 py-1 rounded-full bg-surface-container-low text-tertiary font-label-sm text-label-sm">
                  {prompt.category}
                </span>
                <p className="font-headline-md text-[21px] leading-snug text-on-surface">
                  “{prompt.text}”
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  navigate('/write', {
                    state: { prompt: prompt.text, category: prompt.category },
                  })
                }
                className="self-start inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary-container hover:bg-primary text-on-primary font-label-md text-label-md transition-colors"
              >
                <span>Write with this prompt</span>
                <span className="material-symbols-outlined text-[16px]">draw</span>
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Self-Reflection Emotional Weather Check-In */}
      <section className="max-w-6xl mx-auto px-5 sm:px-6 pb-16 sm:pb-20">
        <div className="rounded-3xl bg-surface-container-lowest border border-surface-container p-7 sm:p-10 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="font-label-sm text-label-sm uppercase tracking-wider text-primary font-semibold">
              Daily Self-Reflection
            </span>
            <h2 className="font-headline-lg-mobile sm:font-headline-lg text-headline-lg-mobile sm:text-headline-lg text-on-surface">
              How is your heart feeling today?
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
              Naming your emotional weather is often the first step toward calm. Choose a tone
              below to open your private sanctuary and write freely.
            </p>
            <div className="flex flex-wrap gap-2.5 pt-2">
              {MOOD_PREVIEW.map((mood) => {
                const active = selectedPreviewMood === mood.label;
                return (
                  <button
                    key={mood.label}
                    type="button"
                    onClick={() => setSelectedPreviewMood(mood.label)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-full ${mood.bg} ${
                      mood.text
                    } font-label-lg text-label-lg transition-all ${
                      active ? 'ring-2 ring-primary font-bold' : 'opacity-85 hover:opacity-100'
                    }`}
                  >
                    <span className={`w-2 h-2 rounded-full ${mood.dot}`} />
                    <span>{mood.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5 bg-surface-container-low rounded-2xl p-6 space-y-4">
            <div className="flex items-center gap-2 text-tertiary">
              <span className="material-symbols-outlined text-[20px]">auto_stories</span>
              <span className="font-label-md text-label-md font-semibold">
                Selected tone: {selectedPreviewMood}
              </span>
            </div>
            <p className="font-quote text-[19px] italic text-on-surface leading-relaxed">
              “I am arriving in this moment feeling {selectedPreviewMood.toLowerCase()}, without
              rushing to change it.”
            </p>
            <button
              type="button"
              onClick={() =>
                navigate('/write', {
                  state: { defaultMood: selectedPreviewMood },
                })
              }
              className="w-full py-3 rounded-full bg-primary-container hover:bg-primary text-on-primary font-label-lg text-label-lg transition-colors"
            >
              Continue in My Journal
            </button>
          </div>
        </div>
      </section>

      {/* Latest Blog Articles */}
      <section className="bg-surface-container-low/60 border-t border-surface-container py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2 max-w-xl">
              <span className="font-label-sm text-label-sm uppercase tracking-wider text-tertiary font-semibold">
                From the Journal Guide
              </span>
              <h2 className="font-headline-lg-mobile sm:font-headline-lg text-headline-lg-mobile sm:text-headline-lg text-on-surface">
                Latest articles on mindful writing
              </h2>
            </div>
            <Link
              to="/blog"
              className="inline-flex items-center gap-1.5 font-label-lg text-label-lg text-primary hover:underline"
            >
              <span>Read all articles</span>
              <span className="material-symbols-outlined text-[18px]">chevron_right</span>
            </Link>
          </div>

          {articlesLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="h-80 rounded-2xl bg-surface-container-lowest animate-pulse"
                />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {articles.map((post) => (
                <article
                  key={post.slug}
                  className="rounded-2xl bg-surface-container-lowest border border-surface-container overflow-hidden shadow-sm flex flex-col hover:-translate-y-0.5 transition-transform duration-200"
                >
                  <Link to={`/blog/${post.slug}`} className="block aspect-[16/10] bg-surface-container-low">
                    <img
                      src={post.imageUrl}
                      alt={post.imageAlt}
                      width="800"
                      height="500"
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </Link>
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-label-sm text-tertiary">
                        <span>{post.category}</span>
                        <span>{post.readingTime}</span>
                      </div>
                      <h3 className="font-headline-sm text-headline-sm text-on-surface leading-snug">
                        <Link to={`/blog/${post.slug}`} className="hover:text-primary transition-colors">
                          {post.title}
                        </Link>
                      </h3>
                      <p className="font-body-sm text-body-sm text-on-surface-variant line-clamp-3">
                        {post.excerpt}
                      </p>
                    </div>
                    <Link
                      to={`/blog/${post.slug}`}
                      className="inline-flex items-center gap-1 font-label-md text-label-md text-primary hover:underline"
                    >
                      <span>Read article</span>
                      <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Newsletter Subscription */}
      <section className="max-w-4xl mx-auto px-5 sm:px-6 py-16 sm:py-20">
        <div className="rounded-3xl bg-gradient-to-br from-secondary-container/45 via-surface-container-lowest to-tertiary-fixed/30 border border-surface-container p-8 sm:p-12 text-center space-y-5 shadow-sm">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-lowest text-primary font-label-sm text-label-sm">
            <span className="material-symbols-outlined text-[15px]">mail</span>
            Quiet Weekly Letters
          </span>
          <h2 className="font-headline-lg-mobile sm:font-headline-lg text-headline-lg-mobile sm:text-headline-lg text-on-surface">
            Receive a gentle Sunday reflection prompt
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-xl mx-auto">
            No clutter, no aggressive marketing. Just one thoughtful reflection prompt and our
            newest emotional wellness essay delivered calmly.
          </p>

          <form
            onSubmit={handleSubscribe}
            className="max-w-md mx-auto flex flex-col sm:flex-row gap-2.5 pt-2"
          >
            <input
              type="email"
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              placeholder="you@example.com"
              aria-label="Email address for newsletter"
              required
              className="flex-1 px-5 py-3 rounded-full bg-surface-container-lowest border border-surface-container text-on-surface placeholder:text-outline-variant focus:outline-none focus:ring-2 focus:ring-primary/25"
            />
            <button
              type="submit"
              disabled={subscribing}
              className="px-6 py-3 rounded-full bg-primary-container hover:bg-primary text-on-primary font-label-lg text-label-lg transition-colors disabled:opacity-60 shrink-0"
            >
              {subscribing ? 'Joining…' : 'Subscribe'}
            </button>
          </form>

          {newsletterStatus.message && (
            <p
              className={`font-label-md text-label-md ${
                newsletterStatus.type === 'error' ? 'text-error' : 'text-primary'
              }`}
            >
              {newsletterStatus.message}
            </p>
          )}
        </div>
      </section>
    </>
  );
}

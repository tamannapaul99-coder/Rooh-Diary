import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../api/client';
import { useAuth } from '../context/AuthContext';
import SeoHead from '../components/SeoHead';

export default function PromptsPage() {
  const navigate = useNavigate();
  const { user, showToast } = useAuth();

  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [search, setSearch] = useState('');
  const [savedIds, setSavedIds] = useState(new Set());
  const [randomPrompt, setRandomPrompt] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const res = await api.get('/prompts');
        if (!active) return;
        const cats = res.data.categories || [];
        setCategories(cats);
        if (cats[0]?.prompts?.[0]) {
          setRandomPrompt({
            ...cats[0].prompts[0],
            category: cats[0].name,
            journalCategory: cats[0].journalCategory,
          });
        }
      } catch {
        showToast('Could not load journaling prompts.', 'error');
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, [showToast]);

  useEffect(() => {
    if (!user) return;
    api
      .get('/prompts/saved')
      .then((res) => {
        const ids = new Set((res.data.savedPrompts || []).map((p) => p.promptId));
        setSavedIds(ids);
      })
      .catch(() => {});
  }, [user]);

  const allFlatPrompts = useMemo(() => {
    return categories.flatMap((cat) =>
      cat.prompts.map((p) => ({
        ...p,
        category: cat.name,
        categoryId: cat.id,
        journalCategory: cat.journalCategory,
      }))
    );
  }, [categories]);

  const handlePickRandom = () => {
    const pool =
      selectedCategory === 'all'
        ? allFlatPrompts
        : allFlatPrompts.filter((p) => p.categoryId === selectedCategory);
    if (!pool.length) return;
    const picked = pool[Math.floor(Math.random() * pool.length)];
    setRandomPrompt(picked);
  };

  const handleToggleSave = async (prompt) => {
    if (!user) {
      showToast('Sign in inside My Journal to save prompts.', 'lock');
      navigate('/journal');
      return;
    }
    try {
      const { data } = await api.post('/prompts/saved', {
        promptId: prompt.id,
        promptText: prompt.text,
        category: prompt.category,
      });
      setSavedIds((prev) => {
        const next = new Set(prev);
        if (data.saved) next.add(prompt.id);
        else next.delete(prompt.id);
        return next;
      });
      showToast(
        data.saved ? 'Prompt saved to your Sanctuary.' : 'Prompt removed from saved list.',
        'bookmark'
      );
    } catch {
      showToast('Could not save prompt.', 'error');
    }
  };

  const visibleCategories = useMemo(() => {
    const q = search.trim().toLowerCase();
    return categories
      .filter((c) => selectedCategory === 'all' || c.id === selectedCategory)
      .map((c) => ({
        ...c,
        prompts: q
          ? c.prompts.filter(
              (p) => p.text.toLowerCase().includes(q) || c.name.toLowerCase().includes(q)
            )
          : c.prompts,
      }))
      .filter((c) => c.prompts.length > 0);
  }, [categories, selectedCategory, search]);

  return (
    <>
      <SeoHead
        title="70 Daily Journaling Prompts for Self-Discovery & Healing | Rooh Diary"
        description="Explore 70 categorized daily journaling prompts across self-discovery, emotional expression, gratitude, personal growth, and healing. Pick a random prompt and start writing."
        path="/prompts"
      />

      <div className="max-w-6xl mx-auto px-5 sm:px-6 py-10 sm:py-14 space-y-10 animate-gentle-in">
        <header className="max-w-3xl space-y-4">
          <span className="inline-block px-3.5 py-1 rounded-full bg-surface-container-low text-tertiary font-label-sm text-label-sm">
            Guided Journaling Library • 70 Prompts
          </span>
          <h1 className="font-headline-xl-mobile sm:font-headline-xl text-headline-xl-mobile sm:text-headline-xl text-on-surface">
            Daily Journaling Prompts for Self-Discovery &amp; Healing
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
            Browse seven emotional themes—with ten gentle questions in each—or draw a random
            prompt whenever you are unsure where to begin.
          </p>
        </header>

        {/* Random Prompt Picker Card */}
        {randomPrompt && (
          <section className="rounded-3xl bg-gradient-to-br from-tertiary-fixed/40 via-surface-container-lowest to-primary-fixed/25 border border-surface-container p-6 sm:p-8 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center gap-2 text-primary font-label-sm text-label-sm uppercase tracking-wider font-semibold">
                <span className="material-symbols-outlined text-[18px]">shuffle</span>
                <span>Prompt for Right Now • {randomPrompt.category}</span>
              </div>
              <p className="font-headline-md text-headline-md text-on-surface leading-snug">
                “{randomPrompt.text}”
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={handlePickRandom}
                className="px-5 py-2.5 rounded-full bg-surface-container-lowest border border-surface-container hover:bg-surface-container-low text-on-surface font-label-md text-label-md inline-flex items-center gap-1.5 transition-colors"
              >
                <span className="material-symbols-outlined text-[18px]">casino</span>
                <span>Another Prompt</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  navigate('/write', {
                    state: {
                      prompt: randomPrompt.text,
                      category: randomPrompt.journalCategory,
                    },
                  })
                }
                className="px-5 py-2.5 rounded-full bg-primary-container hover:bg-primary text-on-primary font-label-lg text-label-lg inline-flex items-center gap-1.5 transition-colors"
              >
                <span>Begin Writing</span>
                <span className="material-symbols-outlined text-[16px]">draw</span>
              </button>
            </div>
          </section>
        )}

        {/* Search & Category Filter */}
        <div className="space-y-4">
          <div className="relative max-w-md">
            <span className="material-symbols-outlined text-[18px] text-outline absolute left-4 top-1/2 -translate-y-1/2">
              search
            </span>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search prompts by feeling or keyword..."
              aria-label="Search journaling prompts"
              className="w-full pl-11 pr-4 py-3 rounded-2xl bg-surface-container-lowest border border-surface-container text-on-surface placeholder:text-outline-variant focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={`px-4 py-2 rounded-full font-label-md text-label-md transition-colors ${
                selectedCategory === 'all'
                  ? 'bg-primary text-on-primary shadow-sm'
                  : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container'
              }`}
            >
              All Categories (70)
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-full font-label-md text-label-md transition-colors ${
                  selectedCategory === cat.id
                    ? 'bg-primary text-on-primary shadow-sm'
                    : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container'
                }`}
              >
                {cat.name} ({cat.prompts.length})
              </button>
            ))}
          </div>
        </div>

        {/* Categorized Prompt Lists */}
        {loading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-44 rounded-2xl bg-surface-container-low animate-pulse" />
            ))}
          </div>
        ) : visibleCategories.length === 0 ? (
          <div className="p-10 rounded-2xl bg-surface-container-lowest border border-surface-container text-center space-y-2">
            <p className="font-quote text-quote text-on-surface-variant italic">
              “No prompts matched your search.”
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch('');
                setSelectedCategory('all');
              }}
              className="text-primary font-label-md text-label-md hover:underline"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="space-y-10">
            {visibleCategories.map((cat) => (
              <section key={cat.id} className="space-y-4">
                <div className="space-y-1">
                  <h2 className="font-headline-md text-headline-md text-on-surface">{cat.name}</h2>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    {cat.description}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {cat.prompts.map((prompt, index) => {
                    const isSaved = savedIds.has(prompt.id);
                    return (
                      <div
                        key={prompt.id}
                        className="p-5 rounded-2xl bg-surface-container-lowest border border-surface-container shadow-sm flex flex-col justify-between gap-4"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="space-y-1">
                            <span className="font-label-sm text-label-sm text-tertiary">
                              Prompt {index + 1}
                            </span>
                            <p className="font-body-md text-body-md text-on-surface leading-relaxed">
                              “{prompt.text}”
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleToggleSave({ ...prompt, category: cat.name })}
                            aria-label={isSaved ? 'Unsave prompt' : 'Save prompt'}
                            className="p-1.5 rounded-full hover:bg-surface-container-low shrink-0"
                          >
                            <span
                              className={`material-symbols-outlined text-[20px] ${
                                isSaved
                                  ? 'text-primary material-symbols-filled'
                                  : 'text-outline-variant hover:text-primary'
                              }`}
                            >
                              bookmark
                            </span>
                          </button>
                        </div>

                        <div className="flex items-center justify-between pt-1">
                          <Link
                            to="/explore"
                            className="font-label-sm text-label-sm text-tertiary hover:text-primary"
                          >
                            Self-discovery guide
                          </Link>
                          <button
                            type="button"
                            onClick={() =>
                              navigate('/write', {
                                state: {
                                  prompt: prompt.text,
                                  category: cat.journalCategory,
                                },
                              })
                            }
                            className="px-4 py-1.5 rounded-full bg-surface-container-low hover:bg-primary-container hover:text-on-primary text-on-surface font-label-md text-label-md inline-flex items-center gap-1.5 transition-colors"
                          >
                            <span>Write</span>
                            <span className="material-symbols-outlined text-[15px]">draw</span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

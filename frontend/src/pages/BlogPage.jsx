import React, { useCallback, useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { api } from '../api/client';
import SeoHead from '../components/SeoHead';

export default function BlogPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';

  const [articles, setArticles] = useState([]);
  const [categories, setCategories] = useState(['All']);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [search, setSearch] = useState(initialQuery);
  const [loading, setLoading] = useState(true);

  const loadArticles = useCallback(async () => {
    setLoading(true);
    try {
      const params = {};
      if (selectedCategory !== 'All') params.category = selectedCategory;
      if (search.trim()) params.search = search.trim();
      const { data } = await api.get('/blog', { params });
      setArticles(data.articles || []);
      if (data.categories?.length) {
        setCategories(data.categories);
      }
    } catch {
      setArticles([]);
    } finally {
      setLoading(false);
    }
  }, [selectedCategory, search]);

  useEffect(() => {
    const timer = setTimeout(loadArticles, 200);
    return () => clearTimeout(timer);
  }, [loadArticles]);

  const featuredArticle = !search.trim() && selectedCategory === 'All' ? articles[0] : null;
  const gridArticles = featuredArticle ? articles.slice(1) : articles;

  return (
    <>
      <SeoHead
        title="Rooh Diary Blog – Guided Journaling, Habits & Emotional Clarity"
        description="Read original guides on emotional journaling, self-discovery prompts, daily reflection habits, and mindful writing on the Rooh Diary Blog."
        path="/blog"
      />

      <div className="max-w-6xl mx-auto px-5 sm:px-6 py-12 sm:py-16 space-y-10 animate-gentle-in">
        <header className="max-w-3xl space-y-4">
          <span className="inline-block px-3.5 py-1 rounded-full bg-surface-container-low text-tertiary font-label-sm text-label-sm">
            The Rooh Diary Journal Guide
          </span>
          <h1 className="font-headline-xl-mobile sm:font-headline-xl text-headline-xl-mobile sm:text-headline-xl text-on-surface">
            Quiet essays on emotional journaling &amp; self-discovery
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
            Practical, calming articles to help you name your feelings, build a gentle daily
            writing ritual, and listen closely to your inner life.
          </p>
        </header>

        {/* Search & Category Tabs */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full font-label-md text-label-md transition-colors ${
                  selectedCategory === cat
                    ? 'bg-primary text-on-primary shadow-sm'
                    : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <span className="material-symbols-outlined text-[18px] text-outline absolute left-4 top-1/2 -translate-y-1/2">
              search
            </span>
            <input
              type="text"
              value={search}
              onChange={(e) => {
                const v = e.target.value;
                setSearch(v);
                if (v.trim()) setSearchParams({ q: v });
                else setSearchParams({});
              }}
              placeholder="Search articles..."
              aria-label="Search blog articles"
              className="w-full pl-11 pr-4 py-2.5 rounded-full bg-surface-container-lowest border border-surface-container text-on-surface placeholder:text-outline-variant focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="h-80 rounded-2xl bg-surface-container-low animate-pulse" />
            ))}
          </div>
        ) : articles.length === 0 ? (
          <div className="p-10 rounded-2xl bg-surface-container-lowest border border-surface-container text-center space-y-3">
            <p className="font-quote text-quote text-on-surface-variant italic">
              “No articles found matching your search.”
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch('');
                setSelectedCategory('All');
                setSearchParams({});
              }}
              className="text-primary font-label-md text-label-md hover:underline"
            >
              View all articles
            </button>
          </div>
        ) : (
          <div className="space-y-10">
            {/* Featured Article */}
            {featuredArticle && (
              <article className="rounded-3xl bg-surface-container-lowest border border-surface-container overflow-hidden shadow-sm grid grid-cols-1 lg:grid-cols-12">
                <Link
                  to={`/blog/${featuredArticle.slug}`}
                  className="lg:col-span-6 block bg-surface-container-low"
                >
                  <img
                    src={featuredArticle.imageUrl}
                    alt={featuredArticle.imageAlt}
                    width="800"
                    height="500"
                    className="w-full h-full object-cover min-h-[260px]"
                  />
                </Link>
                <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between space-y-5">
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 text-label-sm text-tertiary">
                      <span className="px-2.5 py-0.5 rounded-full bg-primary-fixed/50 text-primary font-semibold">
                        Featured
                      </span>
                      <span>{featuredArticle.category}</span>
                      <span>•</span>
                      <span>{featuredArticle.readingTime}</span>
                    </div>
                    <h2 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface leading-snug">
                      <Link
                        to={`/blog/${featuredArticle.slug}`}
                        className="hover:text-primary transition-colors"
                      >
                        {featuredArticle.title}
                      </Link>
                    </h2>
                    <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                      {featuredArticle.excerpt}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <span className="font-label-sm text-label-sm text-tertiary">
                      By {featuredArticle.authorName} • {featuredArticle.authorRole}
                    </span>
                    <Link
                      to={`/blog/${featuredArticle.slug}`}
                      className="px-5 py-2.5 rounded-full bg-primary-container hover:bg-primary text-on-primary font-label-md text-label-md inline-flex items-center gap-1.5 transition-colors"
                    >
                      <span>Read Guide</span>
                      <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                    </Link>
                  </div>
                </div>
              </article>
            )}

            {/* Articles Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {gridArticles.map((post) => (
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
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-label-sm text-tertiary">
                        <span>{post.category}</span>
                        <span>{post.readingTime}</span>
                      </div>
                      <h2 className="font-headline-sm text-headline-sm text-on-surface leading-snug">
                        <Link
                          to={`/blog/${post.slug}`}
                          className="hover:text-primary transition-colors"
                        >
                          {post.title}
                        </Link>
                      </h2>
                      <p className="font-body-sm text-body-sm text-on-surface-variant line-clamp-3">
                        {post.excerpt}
                      </p>
                    </div>
                    <div className="flex items-center justify-between pt-2 border-t border-surface-container/70">
                      <span className="font-label-sm text-label-sm text-tertiary">
                        By {post.authorName}
                      </span>
                      <Link
                        to={`/blog/${post.slug}`}
                        className="font-label-md text-label-md text-primary hover:underline inline-flex items-center gap-1"
                      >
                        <span>Read</span>
                        <span className="material-symbols-outlined text-[15px]">arrow_forward</span>
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}

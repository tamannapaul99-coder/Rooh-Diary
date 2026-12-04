import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api } from '../api/client';
import { useAuth } from '../context/AuthContext';
import SeoHead from '../components/SeoHead';

const SITE_URL =
  import.meta.env.VITE_SITE_URL || 'https://rooh-diary.tamannapaul99.workers.dev';

export default function BlogPostPage() {
  const { slug } = useParams();
  const { showToast } = useAuth();
  const [article, setArticle] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setNotFound(false);
    api
      .get(`/blog/${slug}`)
      .then((res) => {
        if (!active) return;
        setArticle(res.data.article);
        setRelated(res.data.related || []);
      })
      .catch(() => {
        if (active) setNotFound(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto px-5 py-16 space-y-6">
        <div className="h-10 w-3/4 bg-surface-container-low rounded-xl animate-pulse" />
        <div className="h-72 bg-surface-container-low rounded-3xl animate-pulse" />
        <div className="h-40 bg-surface-container-low rounded-2xl animate-pulse" />
      </div>
    );
  }

  if (notFound || !article) {
    return (
      <>
        <SeoHead
          title="Article Not Found | Rooh Diary"
          description="The article you were looking for could not be found."
          path={`/blog/${slug}`}
          noindex
        />
        <div className="max-w-2xl mx-auto px-5 py-20 text-center space-y-4">
          <h1 className="font-headline-lg text-headline-lg text-on-surface">Article not found</h1>
          <p className="font-body-md text-body-md text-on-surface-variant">
            This essay may have moved, or the link is incomplete.
          </p>
          <Link
            to="/blog"
            className="inline-flex px-6 py-2.5 rounded-full bg-primary-container text-on-primary font-label-lg text-label-lg"
          >
            Back to Blog
          </Link>
        </div>
      </>
    );
  }

  const canonicalPath = `/blog/${article.slug}`;
  const fullUrl = `${SITE_URL.replace(/\/$/, '')}${canonicalPath}`;

  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: article.title,
      description: article.metaDescription,
      image: `${SITE_URL.replace(/\/$/, '')}${article.imageUrl}`,
      datePublished: article.publishedAt,
      dateModified: article.updatedAt || article.publishedAt,
      author: {
        '@type': 'Person',
        name: article.authorName || 'Noor',
      },
      publisher: {
        '@type': 'Organization',
        name: 'Rooh Diary',
        logo: {
          '@type': 'ImageObject',
          url: `${SITE_URL.replace(/\/$/, '')}/images/rooh-emblem.png`,
        },
      },
      mainEntityOfPage: fullUrl,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL.replace(/\/$/, '')}/` },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL.replace(/\/$/, '')}/blog` },
        { '@type': 'ListItem', position: 3, name: article.title, item: fullUrl },
      ],
    },
  ];

  const handleCopyLink = () => {
    navigator.clipboard?.writeText(fullUrl);
    showToast('Article link copied.', 'link');
  };

  return (
    <>
      <SeoHead
        title={article.seoTitle}
        description={article.metaDescription}
        path={canonicalPath}
        ogType="article"
        ogImage={article.imageUrl}
        structuredData={structuredData}
      />

      <article className="max-w-3xl mx-auto px-5 sm:px-6 py-10 sm:py-14 space-y-8 animate-gentle-in">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-label-sm text-tertiary flex-wrap">
          <Link to="/" className="hover:text-primary">
            Home
          </Link>
          <span>/</span>
          <Link to="/blog" className="hover:text-primary">
            Blog
          </Link>
          <span>/</span>
          <span className="text-on-surface truncate max-w-[260px] sm:max-w-md">{article.title}</span>
        </nav>

        {/* Header */}
        <header className="space-y-4">
          <div className="flex items-center gap-3 text-label-sm text-tertiary flex-wrap">
            <span className="px-3 py-1 rounded-full bg-surface-container-low text-primary font-semibold">
              {article.category}
            </span>
            <span>{article.readingTime}</span>
            <span>•</span>
            <span>
              {new Date(article.publishedAt).toLocaleDateString('en-US', {
                month: 'long',
                day: 'numeric',
                year: 'numeric',
              })}
            </span>
          </div>

          <h1 className="font-headline-xl-mobile sm:font-headline-xl text-headline-xl-mobile sm:text-headline-xl text-on-surface leading-tight">
            {article.title}
          </h1>

          <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
            {article.intro}
          </p>
        </header>

        {/* Cover */}
        <div className="rounded-3xl overflow-hidden bg-surface-container-low border border-surface-container">
          <img
            src={article.imageUrl}
            alt={article.imageAlt}
            width="800"
            height="500"
            className="w-full h-auto object-cover"
          />
        </div>

        {/* Article Sections */}
        <div className="space-y-8">
          {article.sections?.map((sec) => {
            const HeadingTag = sec.level === 3 ? 'h3' : 'h2';
            const headingStyle =
              sec.level === 3
                ? 'font-headline-sm text-[22px] text-on-surface'
                : 'font-headline-md text-[26px] text-on-surface';

            return (
              <section key={sec.heading} className="space-y-4">
                <HeadingTag className={headingStyle}>{sec.heading}</HeadingTag>

                {sec.paragraphs?.map((para, i) => (
                  <p
                    key={i}
                    className="font-body-md text-[17px] text-on-surface-variant leading-[1.75]"
                  >
                    {para}
                  </p>
                ))}

                {sec.bullets?.length > 0 && (
                  <ul className="space-y-2.5 pl-1">
                    {sec.bullets.map((bullet, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 font-body-md text-[16px] text-on-surface leading-relaxed"
                      >
                        <span className="w-2 h-2 rounded-full bg-primary-container mt-2.5 shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {sec.exampleQuote && (
                  <blockquote className="p-5 rounded-2xl bg-surface-container-low border-l-4 border-primary-container font-quote text-[19px] italic text-on-surface leading-relaxed">
                    {sec.exampleQuote}
                  </blockquote>
                )}
              </section>
            );
          })}

          {/* Conclusion */}
          <section className="space-y-3 pt-2">
            <h2 className="font-headline-md text-[26px] text-on-surface">A Quiet Closing Thought</h2>
            <p className="font-body-md text-[17px] text-on-surface-variant leading-[1.75]">
              {article.conclusion}
            </p>
          </section>
        </div>

        {/* Internal Links */}
        {article.internalLinks?.length > 0 && (
          <div className="p-6 rounded-2xl bg-surface-container-low border border-surface-container space-y-3">
            <h3 className="font-label-lg text-label-lg text-on-surface">
              Continue Exploring Rooh Diary
            </h3>
            <ul className="space-y-2">
              {article.internalLinks.map((lnk) => (
                <li key={lnk.to}>
                  <Link
                    to={lnk.to}
                    className="font-body-sm text-body-sm text-primary hover:underline inline-flex items-center gap-1"
                  >
                    <span>{lnk.label}</span>
                    <span className="material-symbols-outlined text-[15px]">arrow_forward</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* CTA Banner */}
        <div className="p-7 rounded-3xl bg-gradient-to-br from-tertiary-fixed/35 to-primary-fixed/25 border border-surface-container flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="space-y-1">
            <h3 className="font-headline-md text-headline-md text-on-surface">
              {article.ctaTitle}
            </h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">{article.ctaText}</p>
          </div>
          <Link
            to={article.ctaLink || '/write'}
            className="px-6 py-3 rounded-full bg-primary-container hover:bg-primary text-on-primary font-label-lg text-label-lg shrink-0 text-center"
          >
            Start Writing
          </Link>
        </div>

        {/* Author & Social Sharing */}
        <div className="p-6 rounded-2xl bg-surface-container-lowest border border-surface-container flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="flex items-center gap-3.5">
            <img
              src="/images/avatar-realistic.png"
              alt={article.authorName}
              width="48"
              height="48"
              loading="lazy"
              className="w-12 h-12 rounded-full object-cover"
            />
            <div>
              <p className="font-label-lg text-label-lg text-on-surface">
                {article.authorName} — {article.authorRole}
              </p>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                {article.authorBio}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0 flex-wrap">
            <button
              type="button"
              onClick={handleCopyLink}
              className="px-3.5 py-1.5 rounded-full bg-surface-container-low hover:bg-surface-container text-label-sm text-on-surface"
            >
              Copy Link
            </button>
            <a
              href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(article.title)}&url=${encodeURIComponent(fullUrl)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-1.5 rounded-full bg-surface-container-low hover:bg-surface-container text-label-sm text-on-surface"
            >
              Share X
            </a>
            <a
              href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(fullUrl)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-1.5 rounded-full bg-surface-container-low hover:bg-surface-container text-label-sm text-on-surface"
            >
              LinkedIn
            </a>
          </div>
        </div>

        {/* Related Articles */}
        {related.length > 0 && (
          <section className="pt-4 space-y-5">
            <h2 className="font-headline-md text-headline-md text-on-surface">Related Articles</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  to={`/blog/${item.slug}`}
                  className="p-4 rounded-2xl bg-surface-container-lowest border border-surface-container hover:border-primary/40 transition-colors space-y-2"
                >
                  <span className="font-label-sm text-label-sm text-tertiary">
                    {item.category} • {item.readingTime}
                  </span>
                  <h3 className="font-headline-sm text-[17px] text-on-surface leading-snug">
                    {item.title}
                  </h3>
                </Link>
              ))}
            </div>
          </section>
        )}
      </article>
    </>
  );
}

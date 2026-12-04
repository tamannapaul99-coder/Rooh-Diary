import { useEffect } from 'react';
import { trackPageView } from '../utils/analytics';

const DEFAULT_SITE_URL =
  import.meta.env.VITE_SITE_URL || 'https://rooh-diary.tamannapaul99.workers.dev';

function setMetaTag(selector, attrName, attrValue, content) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setCanonical(url) {
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

export function getOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Rooh Diary',
    url: DEFAULT_SITE_URL,
    logo: `${DEFAULT_SITE_URL}/images/rooh-emblem.png`,
    description:
      'Rooh Diary is an emotional sanctuary journal designed for mindful reflection, guided journaling prompts, and gentle self-discovery.',
  };
}

export function getWebsiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Rooh Diary',
    url: DEFAULT_SITE_URL,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${DEFAULT_SITE_URL}/blog?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };
}

export default function SeoHead({
  title = 'Rooh Diary – Emotional Journaling & Self-Discovery',
  description = 'Explore Rooh Diary, your personal space for emotional journaling, self-reflection and self-discovery. Find meaningful journaling prompts and reconnect with yourself.',
  path = '/',
  noindex = false,
  ogType = 'website',
  ogImage = '/images/og-sanctuary.svg',
  structuredData = null,
}) {
  useEffect(() => {
    const cleanPath = path.startsWith('/') ? path : `/${path}`;
    const canonicalUrl = `${DEFAULT_SITE_URL.replace(/\/$/, '')}${cleanPath === '/' ? '/' : cleanPath}`;
    const resolvedImage = ogImage.startsWith('http')
      ? ogImage
      : `${DEFAULT_SITE_URL.replace(/\/$/, '')}${ogImage}`;

    document.title = title;
    setMetaTag('meta[name="description"]', 'name', 'description', description);
    setMetaTag(
      'meta[name="robots"]',
      'name',
      'robots',
      noindex ? 'noindex, nofollow' : 'index, follow'
    );
    setCanonical(canonicalUrl);

    // Open Graph & Twitter
    setMetaTag('meta[property="og:type"]', 'property', 'og:type', ogType);
    setMetaTag('meta[property="og:title"]', 'property', 'og:title', title);
    setMetaTag('meta[property="og:description"]', 'property', 'og:description', description);
    setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    setMetaTag('meta[property="og:image"]', 'property', 'og:image', resolvedImage);
    setMetaTag('meta[property="og:site_name"]', 'property', 'og:site_name', 'Rooh Diary');
    setMetaTag('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
    setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', description);
    setMetaTag('meta[name="twitter:image"]', 'name', 'twitter:image', resolvedImage);

    // Optional Google & Bing site verification codes from env
    const googleVerify = (import.meta.env.VITE_GOOGLE_SITE_VERIFICATION || '').trim();
    if (googleVerify) {
      setMetaTag(
        'meta[name="google-site-verification"]',
        'name',
        'google-site-verification',
        googleVerify
      );
    }
    const bingVerify = (import.meta.env.VITE_BING_SITE_VERIFICATION || '').trim();
    if (bingVerify) {
      setMetaTag('meta[name="msvalidate.01"]', 'name', 'msvalidate.01', bingVerify);
    }

    // Structured Data (JSON-LD) - skip on private noindex routes
    const existingScripts = document.head.querySelectorAll('script[data-rooh-ld="true"]');
    existingScripts.forEach((s) => s.remove());

    if (!noindex) {
      const items = Array.isArray(structuredData)
        ? structuredData
        : structuredData
        ? [structuredData]
        : [
            getOrganizationSchema(),
            {
              '@context': 'https://schema.org',
              '@type': 'WebPage',
              name: title,
              description,
              url: canonicalUrl,
            },
          ];

      items.forEach((schemaObj) => {
        const script = document.createElement('script');
        script.type = 'application/ld+json';
        script.setAttribute('data-rooh-ld', 'true');
        script.textContent = JSON.stringify(schemaObj);
        document.head.appendChild(script);
      });
    }

    if (!noindex) {
      trackPageView(cleanPath, title);
    }
  }, [title, description, path, noindex, ogType, ogImage, structuredData]);

  return null;
}

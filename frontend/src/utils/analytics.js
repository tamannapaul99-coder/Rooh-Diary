// Google Analytics 4 & Google Tag Manager initializer.
// Scripts are loaded ONLY when real measurement/container IDs are configured via environment variables.

let initialized = false;

export function initAnalytics() {
  if (initialized || typeof window === 'undefined') return;
  initialized = true;

  const ga4Id = (import.meta.env.VITE_GA4_MEASUREMENT_ID || '').trim();
  const gtmId = (import.meta.env.VITE_GTM_ID || '').trim();

  if (ga4Id) {
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ga4Id)}`;
    document.head.appendChild(script);

    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() {
      window.dataLayer.push(arguments);
    };
    window.gtag('js', new Date());
    window.gtag('config', ga4Id, { send_page_view: false });
  }

  if (gtmId) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
    const gtmScript = document.createElement('script');
    gtmScript.async = true;
    gtmScript.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gtmId)}`;
    document.head.appendChild(gtmScript);
  }
}

export function trackPageView(pathname, title) {
  if (typeof window === 'undefined') return;
  const ga4Id = (import.meta.env.VITE_GA4_MEASUREMENT_ID || '').trim();
  if (ga4Id && typeof window.gtag === 'function') {
    window.gtag('event', 'page_view', {
      page_path: pathname,
      page_title: title,
    });
  }
}

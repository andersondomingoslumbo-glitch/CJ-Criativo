import { useEffect } from 'react';

interface SeoOptions {
  title: string;
  description: string;
  path?: string;
  noIndex?: boolean;
}

export function usePageSeo({ title, description, path, noIndex = false }: SeoOptions) {
  useEffect(() => {
    const fullTitle = title.includes('CJ Criativo') ? title : `${title} — CJ Criativo`;
    document.title = fullTitle;

    const setMeta = (selector: string, attribute: 'name' | 'property', key: string, content: string) => {
      let el = document.querySelector<HTMLMetaElement>(selector);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attribute, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    setMeta('meta[name="description"]', 'name', 'description', description);
    setMeta('meta[name="robots"]', 'name', 'robots', noIndex ? 'noindex, nofollow' : 'index, follow');
    setMeta('meta[property="og:title"]', 'property', 'og:title', fullTitle);
    setMeta('meta[property="og:description"]', 'property', 'og:description', description);
    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', fullTitle);
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);

    if (typeof window !== 'undefined') {
      const canonicalUrl = `${window.location.origin}${path ?? window.location.pathname}`;
      setMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
      let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
      if (!link) {
        link = document.createElement('link');
        link.rel = 'canonical';
        document.head.appendChild(link);
      }
      link.href = canonicalUrl;
    }
  }, [title, description, path, noIndex]);
}

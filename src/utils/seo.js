import { useEffect } from 'react';

const defaultDescription = 'Interactive astronomy guide with planets, stars, galaxies, and nebulae for curious space lovers.';

export function usePageSeo({ title, description = defaultDescription, image = '/space-social-preview.png' }) {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = title;

    const setMeta = (selector, content) => {
      const element = document.querySelector(selector);
      if (element) {
        element.setAttribute('content', content);
      }
    };

    setMeta('meta[name="description"]', description);
    setMeta('meta[property="og:title"]', title);
    setMeta('meta[property="og:description"]', description);
    setMeta('meta[property="og:image"]', image);
    setMeta('meta[name="twitter:title"]', title);
    setMeta('meta[name="twitter:description"]', description);
    setMeta('meta[name="twitter:image"]', image);

    return () => {
      document.title = previousTitle;
    };
  }, [title, description, image]);
}

export function getReadTimeMinutes(...contentParts) {
  const content = contentParts.filter(Boolean).join(' ');
  const words = content.trim().split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 210));
}

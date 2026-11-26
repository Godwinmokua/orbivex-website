import { useEffect } from 'react';

interface PageMetaOptions {
  title: string;
  description: string;
  path?: string;
}

export function usePageMeta({ title, description, path = '' }: PageMetaOptions) {
  useEffect(() => {
    const fullTitle = title.includes('ORBIVEX')
      ? title
      : `${title} | ORBIVEX TECHNOLOGIES`;
    document.title = fullTitle;

    const setMeta = (selector: string, attr: string, value: string) => {
      let tag = document.querySelector(selector);
      if (!tag) {
        tag = document.createElement('meta');
        if (selector.includes('property=')) {
          const prop = selector.match(/property="([^"]+)"/)?.[1];
          if (prop) tag.setAttribute('property', prop);
        } else {
          const name = selector.match(/name="([^"]+)"/)?.[1];
          if (name) tag.setAttribute('name', name);
        }
        document.head.appendChild(tag);
      }
      tag.setAttribute(attr, value);
    };

    setMeta('meta[name="description"]', 'content', description);
    setMeta('meta[property="og:title"]', 'content', fullTitle);
    setMeta('meta[property="og:description"]', 'content', description);
    setMeta('meta[property="og:type"]', 'content', 'website');
    if (path) {
      setMeta('meta[property="og:url"]', 'content', `${window.location.origin}${path}`);
    }
  }, [title, description, path]);
}

import { useEffect } from 'react';
import { siteConfig } from '../../config/siteConfig';

interface SEOProps {
  title: string;
  description: string;
  path?: string;
}

export function SEO({ title, description, path = '/' }: SEOProps) {
  useEffect(() => {
    const fullTitle = title.includes('Rivisha Studio')
      ? title
      : `${title} | Rivisha Studio`;
    document.title = fullTitle;

    const updateMeta = (selector: string, attribute: 'name' | 'property', key: string, value: string) => {
      let element = document.querySelector(selector) as HTMLMetaElement | null;
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attribute, key);
        document.head.appendChild(element);
      }
      element.setAttribute('content', value);
    };

    updateMeta('meta[name="description"]', 'name', 'description', description);
    updateMeta('meta[property="og:title"]', 'property', 'og:title', fullTitle);
    updateMeta('meta[property="og:description"]', 'property', 'og:description', description);
    updateMeta('meta[property="og:url"]', 'property', 'og:url', `${siteConfig.siteUrl}${path}`);

    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', `${siteConfig.siteUrl}${path}`);
  }, [title, description, path]);

  return null;
}

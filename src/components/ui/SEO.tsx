import { useEffect } from 'react';
import { siteConfig } from '../../config/siteConfig';

interface SEOProps {
  title: string;
  description: string;
  path?: string;
  noindex?: boolean;
  image?: string;
  structuredData?: Record<string, unknown> | Record<string, unknown>[];
}

export function SEO({
  title,
  description,
  path = '/',
  noindex = false,
  image = '/social-preview.svg',
  structuredData,
}: SEOProps) {
  useEffect(() => {
    const fullTitle = title.includes('Ravisha Studios')
      ? title
      : `${title} | Ravisha Studios`;
    const canonicalUrl = `${siteConfig.siteUrl.replace(/\/$/, '')}${path}`;
    const imageUrl = new URL(image, `${siteConfig.siteUrl.replace(/\/$/, '')}/`).toString();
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
    updateMeta('meta[name="robots"]', 'name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large');
    updateMeta('meta[property="og:title"]', 'property', 'og:title', fullTitle);
    updateMeta('meta[property="og:description"]', 'property', 'og:description', description);
    updateMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    updateMeta('meta[property="og:type"]', 'property', 'og:type', 'website');
    updateMeta('meta[property="og:site_name"]', 'property', 'og:site_name', 'Ravisha Studios');
    updateMeta('meta[property="og:image"]', 'property', 'og:image', imageUrl);
    updateMeta('meta[property="og:locale"]', 'property', 'og:locale', 'en_IN');
    updateMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
    updateMeta('meta[name="twitter:title"]', 'name', 'twitter:title', fullTitle);
    updateMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);
    updateMeta('meta[name="twitter:image"]', 'name', 'twitter:image', imageUrl);

    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

    let dataScript = document.querySelector('script[data-ravisha-seo]') as HTMLScriptElement | null;
    if (structuredData) {
      if (!dataScript) {
        dataScript = document.createElement('script');
        dataScript.type = 'application/ld+json';
        dataScript.setAttribute('data-ravisha-seo', 'true');
        document.head.appendChild(dataScript);
      }
      dataScript.textContent = JSON.stringify(structuredData);
    } else if (dataScript) {
      dataScript.remove();
    }
  }, [title, description, path, noindex, image, structuredData]);

  return null;
}

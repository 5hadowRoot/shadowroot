import { useEffect } from 'react';
import { SITE_CONFIG } from '../config/site';

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface PageSEOOptions {
  title: string;
  description: string;
  path: string;
  type?: 'website' | 'article';
  publishedTime?: string;
  section?: string;
  tags?: string[];
  breadcrumbs?: BreadcrumbItem[];
  noindex?: boolean;
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string): void {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href: string): void {
  let el = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function usePageSEO(options: PageSEOOptions): void {
  const {
    title,
    description,
    path,
    type = 'website',
    publishedTime,
    section,
    tags,
    breadcrumbs,
    noindex = false,
  } = options;

  useEffect(() => {
    const siteUrl = SITE_CONFIG.getSiteUrl();
    const cleanPath = path.startsWith('/') ? path : `/${path}`;
    const canonicalUrl = siteUrl ? `${siteUrl}${cleanPath}` : cleanPath;

    document.title = title;
    upsertMeta('name', 'description', description);
    upsertMeta('name', 'robots', noindex ? 'noindex, follow' : 'index, follow');

    // Canonical URL
    upsertCanonical(canonicalUrl);

    // OpenGraph (English-only)
    upsertMeta('property', 'og:type', type);
    upsertMeta('property', 'og:site_name', SITE_CONFIG.brandName);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:locale', 'en_US');

    // Twitter / X
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);

    // Structured data JSON-LD (Page / Article + BreadcrumbList)
    const graph: Record<string, unknown>[] = [];

    if (type === 'article') {
      graph.push({
        '@type': 'TechArticle',
        headline: title,
        description,
        inLanguage: 'en',
        datePublished: publishedTime,
        articleSection: section,
        keywords: tags?.join(', '),
        mainEntityOfPage: canonicalUrl,
        author: {
          '@type': 'Person',
          name: 'ShadowRoot',
          memberOf: {
            '@type': 'Organization',
            name: SITE_CONFIG.teamName,
          },
        },
        publisher: {
          '@type': 'Person',
          name: 'ShadowRoot',
        },
      });
    } else {
      graph.push({
        '@type': 'WebPage',
        name: title,
        description,
        url: canonicalUrl,
        inLanguage: 'en',
      });
    }

    if (breadcrumbs && breadcrumbs.length > 0) {
      graph.push({
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs.map((crumb, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: crumb.name,
          item: siteUrl
            ? `${siteUrl}${crumb.path.startsWith('/') ? crumb.path : `/${crumb.path}`}`
            : crumb.path,
        })),
      });
    }

    let scriptEl = document.getElementById('sr-page-jsonld') as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = 'sr-page-jsonld';
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }
    scriptEl.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': graph,
    });
  }, [title, description, path, type, publishedTime, section, tags, breadcrumbs, noindex]);
}

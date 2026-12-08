// Page details pushed to the dataLayer before Tag Manager loads (see GoogleTagManager.astro), the same job a
// WordPress GTM plugin does. Values are fixed lowercase tokens so reports do not split on spelling.
import type { SeoArticleData, SeoPageType } from '~/utils/seo/resolveSeo';

const LANGS = ['en', 'tr', 'es', 'pt', 'fr'];

export interface PageContext {
  page_language: string;
  page_type: string;
  content_group: string;
  practice_area?: string;
  service?: string;
  article_category?: string;
  article_author?: string;
  article_published?: string;
}

interface Input {
  pathname: string;
  lang: string;
  pageType?: SeoPageType;
  article?: SeoArticleData;
}

export const getPageContext = ({ pathname, lang, pageType, article }: Input): PageContext => {
  const parts = pathname.split('/').filter(Boolean);
  if (parts.length && LANGS.includes(parts[0])) parts.shift();
  const [first, second, third] = parts;
  const base = { page_language: lang };

  if (!first) return { ...base, page_type: 'home', content_group: 'home' };

  if (first === 'practice-area') {
    if (second === 'key-services' && third) {
      return { ...base, page_type: 'service', content_group: 'services', service: third };
    }
    if (second && second !== 'key-services') {
      return { ...base, page_type: 'practice_area', content_group: 'practice-areas', practice_area: second };
    }
    return { ...base, page_type: 'practice_area_index', content_group: 'practice-areas' };
  }

  if (first === 'events') {
    const isEvent = pageType === 'article';
    return { ...base, page_type: isEvent ? 'event' : 'event_listing', content_group: 'events' };
  }

  // Blog posts live at the site root (/<slug>), so the layout's page type is the only way to tell them apart.
  if (pageType === 'article') {
    return {
      ...base,
      page_type: 'blog_post',
      content_group: 'blog',
      ...(article?.articleSection ? { article_category: article.articleSection } : {}),
      ...(article?.authorName ? { article_author: article.authorName } : {}),
      ...(article?.datePublished ? { article_published: article.datePublished.slice(0, 10) } : {}),
    };
  }

  if (first === 'blog' || first === 'category' || first === 'tag') {
    return { ...base, page_type: 'blog_listing', content_group: 'blog' };
  }
  if (first === 'locations') {
    return { ...base, page_type: second ? 'location' : 'location_index', content_group: 'locations' };
  }
  if (first === 'our-team') return { ...base, page_type: 'attorney_profile', content_group: 'team' };
  if (first === 'team') return { ...base, page_type: 'team', content_group: 'team' };
  if (first === 'contact' || first === 'schedule' || first === 'evaluations') {
    return { ...base, page_type: first, content_group: 'contact' };
  }
  if (first === 'confirmation') return { ...base, page_type: 'confirmation', content_group: 'contact' };
  if (first === 'about') return { ...base, page_type: 'about', content_group: 'about' };
  if (first === 'privacy' || first === 'terms') return { ...base, page_type: 'legal', content_group: 'legal' };
  if (first === '404') return { ...base, page_type: 'not_found', content_group: 'other' };

  return { ...base, page_type: 'page', content_group: 'other' };
};

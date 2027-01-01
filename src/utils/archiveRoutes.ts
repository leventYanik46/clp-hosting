import config from '~/config/config.json';
import { BLOG_BASE, CATEGORY_BASE, TAG_BASE, trimSlash } from '~/utils/permalinks';

const { default_language, default_language_in_subdir } = config.settings;
const EVENTS_BASE = 'events';

const joinPath = (...segments: Array<string | undefined>) =>
  segments
    .map((segment) => trimSlash(segment || ''))
    .filter(Boolean)
    .join('/');

const isDefaultLanguageAtRoot = (lang: string) => lang === default_language && !default_language_in_subdir;

const getLanguagePrefix = (lang?: string) => {
  const resolvedLang = lang || default_language;
  return isDefaultLanguageAtRoot(resolvedLang) ? '' : resolvedLang;
};

export const BLOCKED_ROOT_EVENT_CATEGORY_REDIRECTS: Record<string, string> = {
  'anniversary-event': 'events/us-250th-anniversary-celebration',
  'world-cup-event': 'events/fifa-world-cup-2026-community-event',
};

export const BLOCKED_ROOT_EVENT_TAG_REDIRECTS: Record<string, string> = {
  'world-cup-2026': 'events/fifa-world-cup-2026-community-event',
};

export const shouldGenerateEventCategoryRoute = (slug: string, lang: string) =>
  !(isDefaultLanguageAtRoot(lang) && slug in BLOCKED_ROOT_EVENT_CATEGORY_REDIRECTS);

export const shouldGenerateEventTagRoute = (slug: string, lang: string) =>
  !(isDefaultLanguageAtRoot(lang) && slug in BLOCKED_ROOT_EVENT_TAG_REDIRECTS);

export const resolveBlogIndexPath = (lang?: string) => {
  if (!BLOG_BASE) return undefined;
  return joinPath(getLanguagePrefix(lang), BLOG_BASE);
};

export const resolveEventsIndexPath = (lang?: string) => joinPath(getLanguagePrefix(lang), EVENTS_BASE);

export const resolveBlogCategoryArchivePath = (slug: string, lang?: string) => {
  const resolvedLang = lang || default_language;
  if (!CATEGORY_BASE) return resolveBlogIndexPath(resolvedLang);
  return joinPath(getLanguagePrefix(resolvedLang), CATEGORY_BASE, slug);
};

export const resolveBlogTagArchivePath = (slug: string, lang?: string) => {
  const resolvedLang = lang || default_language;
  if (!TAG_BASE) return resolveBlogIndexPath(resolvedLang);
  return joinPath(getLanguagePrefix(resolvedLang), TAG_BASE, slug);
};

export const resolveEventCategoryArchivePath = (slug: string, lang?: string) => {
  const resolvedLang = lang || default_language;
  if (isDefaultLanguageAtRoot(resolvedLang) && BLOCKED_ROOT_EVENT_CATEGORY_REDIRECTS[slug]) {
    return BLOCKED_ROOT_EVENT_CATEGORY_REDIRECTS[slug];
  }
  return joinPath(getLanguagePrefix(resolvedLang), EVENTS_BASE, 'category', slug);
};

export const resolveEventTagArchivePath = (slug: string, lang?: string) => {
  const resolvedLang = lang || default_language;
  if (isDefaultLanguageAtRoot(resolvedLang) && BLOCKED_ROOT_EVENT_TAG_REDIRECTS[slug]) {
    return BLOCKED_ROOT_EVENT_TAG_REDIRECTS[slug];
  }
  return joinPath(getLanguagePrefix(resolvedLang), EVENTS_BASE, 'tag', slug);
};

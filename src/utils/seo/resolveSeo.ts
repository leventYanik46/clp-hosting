import type { SeoData, MetaData } from '~/types';
import {
  buildLanguageAlternates,
  buildPathForLang,
  getLangFromPathname,
  getOgLocaleForLang,
  sanitizeCanonicalUrl,
  stripLangPrefix,
  type HreflangAlternate,
  type SeoLang,
} from '~/data/seo';

export type SeoPageType = 'website' | 'webpage' | 'article' | 'blog' | 'profile' | 'service';

export interface SeoArticleData {
  title: string;
  description?: string;
  image?: string;
  datePublished?: string;
  dateModified?: string;
  authorName?: string;
  articleSection?: string;
  keywords?: string[];
}

export interface ResolveSeoInput {
  pathname: string;
  siteUrl: string;
  metadata?: MetaData;
  seo?: SeoData;
  pageType?: SeoPageType;
  languageAlternates?: HreflangAlternate[];
  ogLocaleAlternates?: string[];
}

export interface ResolvedSeoData {
  lang: string;
  canonical: string;
  title?: string;
  description?: string;
  noindex?: boolean;
  nofollow?: boolean;
  ogImage?: string;
  ogType: 'website' | 'article';
  ogLocale: string;
  ogLocaleAlternates: string[];
  languageAlternates: HreflangAlternate[];
}

const HREFLANG_PATTERN = /^(x-default|[a-z]{2,3}(?:-[a-z0-9]{2,8})*)$/i;

const sanitizeLanguageAlternates = ({
  languageAlternates,
  pathname,
  siteUrl,
}: {
  languageAlternates?: HreflangAlternate[];
  pathname: string;
  siteUrl: string;
}): HreflangAlternate[] => {
  const fallbackAlternates = buildLanguageAlternates(pathname, siteUrl);
  const fallbackByLang = new Map(fallbackAlternates.map((item) => [item.hreflang, item.href]));
  const normalized = (languageAlternates ?? [])
    .filter((item): item is HreflangAlternate => Boolean(item && typeof item === 'object'))
    .map((item) => ({
      hreflang: String(item.hreflang ?? '').trim().toLowerCase(),
      href: String(item.href ?? '').trim(),
    }))
    .filter((item) => item.hreflang.length > 0 && item.href.length > 0 && HREFLANG_PATTERN.test(item.hreflang))
    .map((item) => {
      try {
        return {
          hreflang: item.hreflang,
          href: new URL(item.href, siteUrl).toString(),
        };
      } catch {
        return undefined;
      }
    })
    .filter((item): item is HreflangAlternate => Boolean(item));

  if (normalized.length === 0) {
    return fallbackAlternates;
  }

  const dedupedByLang = new Map<string, string>();
  for (const item of normalized) {
    dedupedByLang.set(item.hreflang, item.href);
  }

  const routeLang = getLangFromPathname(pathname);
  const requiredLangs = [routeLang, 'x-default'];
  for (const required of requiredLangs) {
    if (!dedupedByLang.has(required) && fallbackByLang.has(required)) {
      dedupedByLang.set(required, fallbackByLang.get(required)!);
    }
  }

  return Array.from(dedupedByLang.entries()).map(([hreflang, href]) => ({ hreflang, href }));
};

export const resolveSeo = ({
  pathname,
  siteUrl,
  metadata = {},
  seo = {},
  pageType = 'webpage',
  languageAlternates,
  ogLocaleAlternates,
}: ResolveSeoInput): ResolvedSeoData => {
  const siteHost = new URL(siteUrl).hostname;
  const lang = getLangFromPathname(pathname);

  const canonical = sanitizeCanonicalUrl(seo.canonicalOverride ?? metadata.canonical ?? pathname, {
    siteUrl,
    forceHost: siteHost,
  }) ?? new URL(pathname, siteUrl).toString();

  const noindex = typeof seo.noindex === 'boolean' ? seo.noindex : metadata.robots?.index === false;
  const nofollow = typeof seo.nofollow === 'boolean' ? seo.nofollow : metadata.robots?.follow === false;
  const title = seo.title ?? metadata.title;
  const description = seo.description ?? metadata.description;
  const ogImage = seo.ogImage ?? metadata.openGraph?.images?.[0]?.url;
  const ogType = pageType === 'article' ? 'article' : 'website';
  const ogLocale = metadata.openGraph?.locale ?? getOgLocaleForLang(lang);
  const resolvedLanguageAlternates = sanitizeLanguageAlternates({
    languageAlternates: languageAlternates ?? buildLanguageAlternates(pathname, siteUrl),
    pathname,
    siteUrl,
  });

  return {
    lang,
    canonical,
    title,
    description,
    noindex,
    nofollow,
    ogImage,
    ogType,
    ogLocale,
    languageAlternates: resolvedLanguageAlternates,
    // Same languages as the hreflang tags, so a page never announces a translation it does not have.
    ogLocaleAlternates:
      ogLocaleAlternates ??
      resolvedLanguageAlternates
        .filter(({ hreflang }) => hreflang !== 'x-default' && hreflang !== lang)
        .map(({ hreflang }) => getOgLocaleForLang(hreflang)),
  };
};

export interface BreadcrumbItem {
  name: string;
  url: string;
}

/** What a page knows about its own place on the site; everything here is optional. */
export interface PageBreadcrumb {
  /** Short name of the page. Defaults to the SEO title up to its first " | ". */
  title?: string;
  /** Pages between the section page and this one, e.g. the practice-area hub above a service page. */
  parents?: { name: string; path: string }[];
}

const HOME_LABEL: Record<SeoLang, string> = {
  en: 'Home',
  tr: 'Ana Sayfa',
  es: 'Inicio',
  pt: 'Início',
  fr: 'Accueil',
};

interface BreadcrumbSection {
  path: string;
  labels: Record<SeoLang, string>;
}

const BLOG_SECTION: BreadcrumbSection = {
  path: '/blog',
  labels: { en: 'Blog', tr: 'Blog', es: 'Blog', pt: 'Blog', fr: 'Blog' },
};

/**
 * The page above everything under a URL prefix. Only real pages belong here: a
 * breadcrumb step that 404s (/category, /our-team, /practice-area/key-services)
 * is what Search Console reported as broken links.
 */
const BREADCRUMB_SECTIONS: Record<string, BreadcrumbSection> = {
  'practice-area': {
    path: '/practice-area',
    labels: {
      en: 'Practice Areas',
      tr: 'Çalışma Alanları',
      es: 'Áreas de Práctica',
      pt: 'Áreas de Atuação',
      fr: 'Domaines de pratique',
    },
  },
  'our-team': {
    path: '/team',
    labels: { en: 'Our Team', tr: 'Ekibimiz', es: 'Nuestro Equipo', pt: 'Nossa Equipe', fr: 'Notre équipe' },
  },
  locations: {
    path: '/locations',
    labels: { en: 'Our Locations', tr: 'Ofislerimiz', es: 'Nuestras Oficinas', pt: 'Nossos Escritórios', fr: 'Nos bureaux' },
  },
  events: {
    path: '/events',
    labels: { en: 'Events', tr: 'Etkinlikler', es: 'Eventos', pt: 'Eventos', fr: 'Événements' },
  },
  blog: BLOG_SECTION,
  category: BLOG_SECTION,
  tag: BLOG_SECTION,
};

export const buildBreadcrumbItems = ({
  pathname,
  siteUrl,
  pageTitle,
  breadcrumb,
  isArticle = false,
}: {
  pathname: string;
  siteUrl: string;
  pageTitle?: string;
  breadcrumb?: PageBreadcrumb;
  isArticle?: boolean;
}): BreadcrumbItem[] => {
  const { lang, routePath } = stripLangPrefix(pathname);
  const toUrl = (path: string) => new URL(path, siteUrl).toString();
  const items: BreadcrumbItem[] = [{ name: HOME_LABEL[lang], url: toUrl(buildPathForLang('/', lang)) }];
  if (routePath === '/') return items;

  // Blog posts live at the site root, so the URL alone does not show they belong to the blog.
  const section = BREADCRUMB_SECTIONS[routePath.split('/')[1]] ?? (isArticle ? BLOG_SECTION : undefined);
  if (section && section.path !== routePath) {
    items.push({ name: section.labels[lang], url: toUrl(buildPathForLang(section.path, lang)) });
  }
  for (const parent of breadcrumb?.parents ?? []) {
    items.push({ name: parent.name, url: toUrl(parent.path) });
  }

  const name = breadcrumb?.title ?? pageTitle?.split(' | ')[0];
  if (name?.trim()) items.push({ name: name.trim(), url: toUrl(buildPathForLang(routePath, lang)) });

  return items;
};

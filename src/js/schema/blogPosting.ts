import { buildPathForLang, SEO_BUSINESS, type SeoLang } from '~/data/seo';

/** Bio page of each attorney a post can name as its author, spelled as in the post's `author` field. */
const ATTORNEY_PAGES: Record<string, string> = {
  'Cagatay Ersoy': '/our-team/cagatay',
  'Sena Sahin': '/our-team/sena',
  'Esra Nur Bulan': '/our-team/esra',
  'Omar Bississo': '/our-team/omar',
};

export interface BlogPostingSchemaInput {
  title: string;
  description?: string;
  url: string;
  image?: string;
  datePublished?: string;
  dateModified?: string;
  authorName?: string;
  articleSection?: string;
  keywords?: string[];
  inLanguage?: string;
  siteUrl: string;
}

export const getBlogPostingSchema = ({
  title,
  description,
  url,
  image,
  datePublished,
  dateModified,
  authorName,
  articleSection,
  keywords,
  inLanguage,
  siteUrl,
}: BlogPostingSchemaInput) => {
  const origin = new URL(siteUrl).origin;
  const attorneyPage = authorName ? ATTORNEY_PAGES[authorName] : undefined;

  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: title,
    description,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url,
    },
    url,
    ...(image
      ? {
          image: {
            '@type': 'ImageObject',
            url: image,
          },
        }
      : {}),
    ...(datePublished ? { datePublished } : {}),
    ...(dateModified ? { dateModified } : {}),
    ...(inLanguage ? { inLanguage } : {}),
    ...(articleSection ? { articleSection } : {}),
    ...(keywords?.length ? { keywords: keywords.join(', ') } : {}),
    // The firm is the author unless the post names a person.
    author: authorName
      ? {
          '@type': 'Person',
          name: authorName,
          ...(attorneyPage
            ? { url: new URL(buildPathForLang(attorneyPage, (inLanguage ?? 'en') as SeoLang), origin).toString() }
            : {}),
        }
      : {
          '@type': 'Organization',
          '@id': `${origin}/#organization`,
          name: SEO_BUSINESS.name,
          url: origin,
        },
    publisher: {
      '@id': `${origin}/#organization`,
    },
  };
};

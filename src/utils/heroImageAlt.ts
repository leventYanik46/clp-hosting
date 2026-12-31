import alts from '~/data/heroImageAlt.json';

/**
 * What a service page photo shows, in the page's language. Keyed by file name,
 * because the same photo is used on several pages and in all five languages.
 * An unlisted photo gets an empty alt, which marks it as decorative.
 */
export const getHeroImageAlt = (src: string, lang: string): string => {
  const fileName = src.split('/').pop() ?? '';
  const descriptions = (alts as Record<string, Record<string, string>>)[fileName];
  return descriptions?.[lang] ?? '';
};

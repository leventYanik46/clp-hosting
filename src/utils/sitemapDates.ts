import fs from 'node:fs';
import path from 'node:path';
import yaml from 'js-yaml';
import slugify from 'limax';

/**
 * Address path -> date of the last change, for every published blog post. Reads
 * the files directly because astro.config.ts runs before content collections
 * exist. Set `updateDate` in a post when its text really changes; Google stops
 * trusting sitemap dates that move for no reason.
 */
export const getPostLastModified = (postDir: string): Map<string, string> => {
  const dates = new Map<string, string>();

  for (const file of fs.readdirSync(postDir)) {
    if (!/\.mdx?$/.test(file)) continue;
    const [, frontmatter] = fs.readFileSync(path.join(postDir, file), 'utf8').split(/^---\s*$/m);
    const data = yaml.load(frontmatter ?? '') as Record<string, unknown> | undefined;
    const date = data?.updateDate ?? data?.publishDate;
    if (!data || data.draft === true || !date) continue;

    const lang = typeof data.lang === 'string' && data.lang !== 'en' ? `/${data.lang}` : '';
    // A few file names contain non-breaking spaces, which the site drops from the address.
    const slug = slugify(file.replace(/\.mdx?$/, '').replace(/\u00a0/g, ''));
    dates.set(`${lang}/${slug}`, new Date(date as string).toISOString());
  }

  return dates;
};

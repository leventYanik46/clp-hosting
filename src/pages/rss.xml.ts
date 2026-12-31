import { getRssString } from '@astrojs/rss';

import { SITE, METADATA, APP_BLOG } from 'astrowind:config';
import { fetchPosts, getPostHrefsByLanguage } from '~/utils/blog';

export const GET = async () => {
  if (!APP_BLOG.isEnabled) {
    return new Response(null, {
      status: 404,
      statusText: 'Not found',
    });
  }

  const posts = await fetchPosts();

  const rss = await getRssString({
    title: `${SITE.name}’s Blog`,
    description: METADATA?.description || '',
    site: import.meta.env.SITE,

    // Each post links to the page that exists: /tr/..., /es/... for translations.
    items: posts.flatMap((post) =>
      getPostHrefsByLanguage(post).map(({ href }) => ({
        link: href,
        title: post.title,
        description: post.excerpt,
        pubDate: post.publishDate,
      }))
    ),

    trailingSlash: SITE.trailingSlash,
  });

  return new Response(rss, {
    headers: {
      'Content-Type': 'application/xml',
    },
  });
};

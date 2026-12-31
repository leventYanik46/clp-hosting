import path from 'path';
import { fileURLToPath } from 'url';
import { defineConfig, sharpImageService } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';
import partytown from '@astrojs/partytown';
import icon from 'astro-icon';
import compress from 'astro-compress';
import type { AstroIntegration } from 'astro';
import astrowind from './vendor/integration';
import { getPostLastModified } from './src/utils/sitemapDates';
import { readingTimeRemarkPlugin, responsiveTablesRehypePlugin, lazyImagesRehypePlugin } from './src/utils/frontmatter';
import netlify from '@astrojs/netlify';
import config from "./src/config/config.json";
import languagesJSON from "./src/config/language.json";
const { default_language } = config.settings;
const enableAstroCompress = process.env.ASTRO_COMPRESS === 'true';

const supportedLang = [...languagesJSON.map((lang) => lang.languageCode)];
const disabledLanguages = config.settings.disable_languages as string[];
const filteredSupportedLang = supportedLang.filter(
  (lang) => !disabledLanguages.includes(lang)
);

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Pages that should not be offered to search engines.
const SITEMAP_EXCLUDED = [
  /\/blog\/\d+$/,
  /\/(tag|category|archive)(\/|$)/,
  /^\/terms\//,
  /^\/(tr|es|pt|fr)\/(terms|privacy)$/,
  /\/confirmation$/,
  /\/404$/,
  /^\/counsel-crm-privacy$/,
];
const toPath = (url: string) => new URL(url).pathname.replace(/\/$/, '');
const postLastModified = getPostLastModified(path.join(__dirname, 'src/content/post'));

const hasExternalScripts = false;
const whenExternalScripts = (items: (() => AstroIntegration) | (() => AstroIntegration)[] = []) =>
  hasExternalScripts ? (Array.isArray(items) ? items.map((item) => item()) : [items()]) : [];

export default defineConfig({
  site: 'https://capitollawpartners.com', // Replace with your website URL
  adapter: netlify(),
  output: 'static',
  build: {
    inlineStylesheets: 'auto',
  },
  integrations: [
    tailwind({
      applyBaseStyles: false,
    }),
    sitemap({
      filter: (page) => !SITEMAP_EXCLUDED.some((pattern) => pattern.test(toPath(page))),
      serialize: (item) => {
        const lastmod = postLastModified.get(toPath(item.url));
        return lastmod ? { ...item, lastmod } : item;
      },
    }),

    mdx(),
    icon({
      include: {
        tabler: ['*'],
        'flat-color-icons': [
          'template',
          'gallery',
          'approval',
          'document',
          'advertising',
          'currency-exchange',
          'voice-presentation',
          'business-contact',
          'database',
        ],
      },
    }),

    ...whenExternalScripts(() =>
      partytown({
        config: { forward: ['dataLayer.push'] },
      })
    ),

    ...(enableAstroCompress
      ? [
          compress({
            CSS: true,
            HTML: {
              'html-minifier-terser': {
                removeAttributeQuotes: false,
              },
            },
            Image: false,
            JavaScript: true,
            SVG: false,
            Logger: 1,
          }),
        ]
      : []),

    astrowind({
      config: './src/config.yaml',
    }),
  ],

  image: {
    domains: ['capitollawpartners.com'],
    service: sharpImageService(),
  },

  markdown: {
    remarkPlugins: [readingTimeRemarkPlugin],
    rehypePlugins: [responsiveTablesRehypePlugin, lazyImagesRehypePlugin],
  },

  vite: {
    resolve: {
      alias: {
        '~': path.resolve(__dirname, './src'),
      },
    },
  },
  i18n: {
    locales: filteredSupportedLang,
    defaultLocale: default_language,
  },
});

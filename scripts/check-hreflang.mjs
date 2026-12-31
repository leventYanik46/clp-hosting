#!/usr/bin/env node
/**
 * Fails the build when a page's hreflang tags are wrong. Google ignores a
 * translation pair unless both pages name each other, so for every page that
 * lists translations this checks that:
 *   1. every address listed was built and sits under that language's prefix;
 *   2. no language is listed twice;
 *   3. the page lists itself, and does so at its canonical address;
 *   4. x-default is one of the listed addresses;
 *   5. every page it lists carries exactly the same list.
 * It also checks the language menu: every option must open a built page in its own
 * language, and the same page as the hreflang tag when the page has one.
 *
 * Usage: node scripts/check-hreflang.mjs [distDir]
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const DIST = process.argv[2] ?? 'dist';
const PREFIXED_LANGS = ['tr', 'es', 'pt', 'fr'];

const langOf = (path) => {
  const segment = path.split('/')[1];
  return PREFIXED_LANGS.includes(segment) ? segment : 'en';
};
const toPath = (href) => decodeURI(new URL(href, 'https://capitollawpartners.com').pathname).replace(/\/+$/, '') || '/';
const attribute = (tag, name) => tag.match(new RegExp(`\\s${name}="([^"]*)"`, 'i'))?.[1];

const walk = (dir, out = []) => {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) walk(full, out);
    else if (name === 'index.html') out.push(full);
  }
  return out;
};

if (!existsSync(DIST)) {
  console.error(`check-hreflang: ${DIST} not found; run the build first.`);
  process.exit(1);
}

const pages = new Map();
for (const file of walk(DIST)) {
  const path = `/${file.slice(DIST.length + 1).replace(/\/?index\.html$/, '')}`;
  const html = readFileSync(file, 'utf8');
  const [head] = html.split('</head>', 1);
  const links = head.match(/<link\b[^>]*>/gi) ?? [];
  const menu = html.match(/<select\b[^>]*\bid="language-switcher"[\s\S]*?<\/select>/i)?.[0] ?? '';
  const canonical = links.find((tag) => attribute(tag, 'rel') === 'canonical');
  pages.set(path, {
    canonical: canonical ? toPath(attribute(canonical, 'href')) : undefined,
    alternates: links
      .filter((tag) => attribute(tag, 'hreflang'))
      .map((tag) => ({ lang: attribute(tag, 'hreflang').toLowerCase(), path: toPath(attribute(tag, 'href')) })),
    menu: [...menu.matchAll(/<option\b[^>]*\svalue="([^"]+)"/gi)].map(([, value]) => toPath(value)),
  });
}

const signature = (alternates) =>
  alternates
    .map(({ lang, path }) => `${lang}=${path}`)
    .sort()
    .join(' ');
const problems = [];
let checked = 0;
let translated = 0;

for (const [page, { canonical, alternates, menu }] of pages) {
  const menuLanguages = new Map(menu.map((path) => [langOf(path), path]));
  if (menuLanguages.size !== menu.length) problems.push(`${page} has a language menu that offers a language twice`);
  for (const [lang, path] of menuLanguages) {
    const translation = alternates.find((alternate) => alternate.lang === lang)?.path;
    if (!pages.has(path)) problems.push(`${page} has a language menu option for ${path}, which was not built`);
    else if (translation && translation !== path)
      problems.push(`${page} has a language menu that opens ${path} instead of ${translation}`);
  }

  if (alternates.length === 0) continue;
  checked += 1;
  const languages = alternates.filter(({ lang }) => lang !== 'x-default');
  if (languages.length > 1) translated += 1;

  const own = languages.find(({ lang }) => lang === langOf(page));
  if (own?.path !== page)
    problems.push(`${page} does not list itself (its own language points to ${own?.path ?? 'nothing'})`);
  if (canonical !== page) problems.push(`${page} has a different canonical address: ${canonical}`);
  if (new Set(languages.map(({ lang }) => lang)).size !== languages.length)
    problems.push(`${page} lists a language twice`);

  const fallback = alternates.find(({ lang }) => lang === 'x-default');
  if (!languages.some(({ path }) => path === fallback?.path)) {
    problems.push(`${page} has an x-default that is not one of its translations: ${fallback?.path ?? 'none'}`);
  }

  for (const { lang, path } of languages) {
    const target = pages.get(path);
    if (!target) problems.push(`${page} lists ${lang} at ${path}, which was not built`);
    else if (langOf(path) !== lang) problems.push(`${page} lists ${path} as ${lang}`);
    else if (signature(target.alternates) !== signature(alternates)) {
      problems.push(`${page} and ${path} do not list the same translations`);
    }
  }
}

if (problems.length > 0) {
  console.error(`check-hreflang: ${problems.length} problem(s) found.`);
  for (const problem of problems.slice(0, 40)) console.error(`  ${problem}`);
  if (problems.length > 40) console.error(`  ... and ${problems.length - 40} more`);
  console.error('For posts and events, check translationGroup: one per language, the same value in each.');
  process.exit(1);
}
if (checked === 0) {
  console.error('check-hreflang: no page has any hreflang tag; the tags were lost somewhere in the layout.');
  process.exit(1);
}

console.log(`check-hreflang: OK, ${checked} pages checked, ${translated} of them have translations.`);

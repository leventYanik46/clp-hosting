// Reads the firm's own Google reviews before a build (Google Business Profile Reviews API) and writes
// src/data/generated/google-reviews.json. That file stays out of git: Google allows storing it for 30 days at most.
// Without the four settings below, or when Google does not answer, the build goes on without quotes.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const OUT = path.join(path.dirname(fileURLToPath(import.meta.url)), '../src/data/generated/google-reviews.json');
const API = 'https://businessprofilereviews.googleapis.com/v1alpha';
const PER_LANGUAGE = 3;
const PICKS = JSON.parse(fs.readFileSync(new URL('../src/data/googleReviewPicks.json', import.meta.url), 'utf8'));
const MAX_PAGES = 20;

const WORDS = {
  tr: ['ve', 'bir', 'çok', 'için', 'teşekkür', 'ile', 'bu', 'ederim', 'avukat', 'hukuk'],
  es: ['el', 'los', 'muy', 'gracias', 'con', 'para', 'mi', 'una', 'abogado', 'por'],
  pt: ['muito', 'obrigado', 'obrigada', 'com', 'não', 'uma', 'meu', 'equipe', 'você', 'para'],
  fr: ['le', 'les', 'très', 'merci', 'avec', 'pour', 'une', 'et', 'avocat', 'mon'],
  en: ['the', 'and', 'very', 'with', 'my', 'was', 'for', 'to', 'they', 'is'],
};

export const detectLanguage = (text) => {
  const words =
    text
      .toLocaleLowerCase('tr')
      .replace(/ı/g, 'i')
      .match(/\p{L}+/gu) ?? [];
  const score = ([lang, list]) => [lang, words.filter((word) => list.includes(word)).length];
  const [lang, hits] = Object.entries(WORDS)
    .map(score)
    .sort((a, b) => b[1] - a[1])[0];
  return hits > 0 ? lang : 'other';
};

/** Google adds its English translation to other languages, before or after the original. Keep what the client wrote. */
export const originalText = (comment = '') => {
  const [, original] = comment.split('(Original)');
  return (original ?? comment.split('(Translated by Google)')[0]).trim();
};

const sameName = (a, b) => a.normalize('NFC').trim().toLowerCase() === b.normalize('NFC').trim().toLowerCase();

/**
 * The hand-picked reviews from googleReviewPicks.json first, in that order. A language with fewer than three picks is
 * filled up with its newest 5 star reviews of a readable length. Apart from
 * Google's translation, the text is never changed.
 */
export const selectReviews = (reviews, { picks = [], skipIfTextMentions = [] } = PICKS) => {
  const usable = reviews
    .map((review) => ({
      name: review.reviewer?.displayName?.trim(),
      text: originalText(review.comment),
      date: review.createTime,
      stars: Number(review.starRating),
    }))
    .filter(({ name, text }) => name && text);
  const kept = picks.flatMap((name) => {
    const found = usable.find((review) => review.stars === 5 && sameName(review.name, name));
    return found ? [{ ...found, lang: detectLanguage(found.text) }] : [];
  });
  const skip = skipIfTextMentions.map((word) => word.toLowerCase());
  for (const review of usable) {
    const { stars, text } = review;
    if (stars !== 5 || text.length < 40 || text.length > 450) continue;
    if (skip.some((word) => text.toLowerCase().includes(word)) || kept.some(({ name }) => name === review.name))
      continue;
    const lang = detectLanguage(text);
    if (lang !== 'other' && kept.filter((other) => other.lang === lang).length < PER_LANGUAGE)
      kept.push({ ...review, lang });
  }
  return kept.map(({ name, text, lang, date }) => ({ name, text, lang, date }));
};

const getJson = async (url, options = {}) => {
  const response = await fetch(url, { ...options, signal: AbortSignal.timeout(10_000) });
  if (!response.ok) throw new Error(`${new URL(url).hostname} answered ${response.status}`);
  return response.json();
};

/** Every review, newest first, 50 per answer: the newest ones alone are nearly all in English. */
const getAllReviews = async (location, headers) => {
  const reviews = [];
  let pageToken = '';
  for (let page = 0; page < MAX_PAGES; page += 1) {
    const query = new URLSearchParams({ pageSize: '50', orderBy: 'updateTime desc', ...(pageToken && { pageToken }) });
    const list = await getJson(`${API}/${location}/reviews?${query}`, { headers });
    reviews.push(...(list.reviews ?? []));
    pageToken = list.nextPageToken;
    if (!pageToken) break;
  }
  return reviews;
};

const main = async () => {
  const {
    GOOGLE_BUSINESS_CLIENT_ID: clientId,
    GOOGLE_BUSINESS_CLIENT_SECRET: clientSecret,
    GOOGLE_BUSINESS_REFRESH_TOKEN: refreshToken,
    GOOGLE_BUSINESS_LOCATION: location, // for example locations/1234567890
  } = process.env;
  if (!clientId || !clientSecret || !refreshToken || !location) {
    console.log('google-reviews: not connected yet, pages show the rating without quotes.');
    return;
  }
  try {
    const { access_token: token } = await getJson('https://oauth2.googleapis.com/token', {
      method: 'POST',
      body: new URLSearchParams({
        client_id: clientId,
        client_secret: clientSecret,
        refresh_token: refreshToken,
        grant_type: 'refresh_token',
      }),
    });
    const headers = { Authorization: `Bearer ${token}` };
    const summary = await getJson(`${API}/${location}/reviewSummary`, { headers });
    const reviews = await getAllReviews(location, headers);
    if (!(summary.averageRating >= 1 && summary.averageRating <= 5) || !(summary.reviewCount > 0)) {
      throw new Error('the summary has no usable rating');
    }
    const data = {
      fetchedAt: new Date().toISOString(),
      rating: summary.averageRating,
      count: summary.reviewCount,
      reviews: selectReviews(reviews),
    };
    fs.mkdirSync(path.dirname(OUT), { recursive: true });
    fs.writeFileSync(OUT, `${JSON.stringify(data, null, 2)}\n`);
    const perLanguage = Object.keys(WORDS).map(
      (lang) => `${lang} ${data.reviews.filter((r) => r.lang === lang).length}`
    );
    const missing = PICKS.picks.filter((name) => !data.reviews.some((review) => sameName(review.name, name)));
    console.log(
      `google-reviews: ${data.rating} from ${data.count}, ${reviews.length} read, kept ${perLanguage.join(', ')}.`
    );
    if (missing.length > 0) console.warn(`google-reviews: picked but not found with 5 stars: ${missing.join(', ')}.`);
  } catch (error) {
    console.warn(`google-reviews: skipped, ${error.message}`);
  }
};

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) await main();

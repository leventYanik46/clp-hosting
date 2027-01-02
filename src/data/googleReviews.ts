import { getUiText } from '~/utils/uiText';

/**
 * The firm's Google reviews, in one place for the whole site.
 *
 * `scripts/fetch-google-reviews.mjs` runs before every build. Once the Google
 * Business Profile access is set up it writes `generated/google-reviews.json`
 * (not in git) with the live rating, the count and the reviews picked in `googleReviewPicks.json`.
 * Without that file the pages show the rating and count below and no quotes.
 */
const LISTING_URL = 'https://www.google.com/maps/place/Capitol+Law+Partners/data=!4m2!3m1!1s0x0:0xdd25a8b02491aacd';

/** Read from the Herndon listing on January 1, 2027. Update by hand until the live data is connected. */
const BY_HAND = { rating: 4.9, count: 164 };

/** Google lets owners keep review data for at most 30 days; older data is not shown. */
const MAX_AGE_DAYS = 28;

export interface GoogleReviewQuote {
  name: string;
  text: string;
  lang: string;
  date: string;
}

interface LiveReviews {
  fetchedAt: string;
  rating: number;
  count: number;
  reviews: GoogleReviewQuote[];
}

const files = import.meta.glob<LiveReviews>('./generated/google-reviews.json', { eager: true, import: 'default' });
const stored = Object.values(files)[0];
const ageInDays = stored ? (Date.now() - Date.parse(stored.fetchedAt)) / 86_400_000 : Infinity;
const live = stored && ageInDays <= MAX_AGE_DAYS ? stored : undefined;

const OFFICE_LABEL: Record<string, string> = {
  en: 'Google Reviews, Herndon office',
  tr: 'Google Yorumları, Herndon ofisi',
  es: 'Reseñas de Google, oficina de Herndon',
  pt: 'Avaliações do Google, escritório de Herndon',
  fr: 'Avis Google, bureau de Herndon',
};

/** Rating, count and link for the review boxes. */
export const getReviewSummary = (lang = 'en') => ({
  label: OFFICE_LABEL[lang] ?? OFFICE_LABEL.en,
  rating: (live?.rating ?? BY_HAND.rating).toLocaleString(lang, { minimumFractionDigits: 1, maximumFractionDigits: 1 }),
  count: live?.count ?? BY_HAND.count,
  url: LISTING_URL,
  countText: getUiText(lang === 'en' ? '/' : `/${lang}`).reviewCount(live?.count ?? BY_HAND.count),
});

/**
 * The picked reviews, those written in the page's language first. On an attorney's page, reviews that name the attorney
 * come first within each language. Empty until the live data is connected.
 */
export const getReviewQuotes = (lang = 'en', max = 2, about = ''): GoogleReviewQuote[] => {
  const plain = (text: string) => text.normalize('NFD').replace(/\p{M}/gu, '').replace(/ı/g, 'i').toLowerCase();
  const namesAttorney = (review: GoogleReviewQuote) => about !== '' && plain(review.text).includes(plain(about));
  const inLanguage = (code: string) => {
    const reviews = (live?.reviews ?? []).filter((review) => review.lang === code);
    return [...reviews.filter(namesAttorney), ...reviews.filter((review) => !namesAttorney(review))];
  };
  return [...inLanguage(lang), ...(lang === 'en' ? [] : inLanguage('en'))].slice(0, max);
};

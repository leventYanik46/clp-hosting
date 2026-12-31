import { type SeoLang } from '~/data/seo';

/**
 * Post and event categories in the visitor's language, by category slug. The
 * content files keep the English name in every language, so a category has the
 * same address everywhere and only the name shown on the page changes.
 */
const CATEGORY_NAMES: Record<string, Partial<Record<SeoLang, string>>> = {
  'immigration-law': {
    tr: 'Göçmenlik Hukuku',
    es: 'Derecho Migratorio',
    pt: 'Direito de Imigração',
    fr: 'Droit de l’immigration',
  },
  'business-immigration-law': {
    tr: 'İş Göçmenliği Hukuku',
    es: 'Inmigración Empresarial y Laboral',
    pt: 'Imigração Empresarial e de Trabalho',
    fr: 'Immigration d’affaires et d’emploi',
  },
  'intellectual-property': {
    tr: 'Fikri Mülkiyet Hukuku',
    es: 'Propiedad Intelectual',
    pt: 'Propriedade Intelectual',
    fr: 'Propriété intellectuelle',
  },
  'corporate-and-business-law': {
    tr: 'İş ve Şirketler Hukuku',
    es: 'Derecho Empresarial y Corporativo',
    pt: 'Direito Empresarial e Societário',
    fr: 'Droit des affaires et des sociétés',
  },
  'personal-injury-law': {
    tr: 'Kişisel Yaralanma',
    es: 'Lesiones Personales',
    pt: 'Lesões Pessoais',
    fr: 'Préjudice corporel',
  },
  'trusts-and-estates': {
    tr: 'Vasiyetler ve Miras',
    es: 'Fideicomisos y Sucesiones',
    pt: 'Trusts e Sucessões',
    fr: 'Trusts et successions',
  },
  'real-estate': {
    tr: 'Gayrimenkul Hukuku',
    es: 'Derecho Inmobiliario',
    pt: 'Direito Imobiliário',
    fr: 'Droit immobilier',
  },
  'general-counsel-and-advisory': {
    tr: 'Genel Hukuk Müşavirliği',
    es: 'Asesoría Jurídica para Empresas',
    pt: 'Consultoria Jurídica para Empresas',
    fr: 'Conseil juridique aux entreprises',
  },
  'anniversary-event': {
    tr: 'Yıl Dönümü Etkinliği',
    es: 'Evento de Aniversario',
    pt: 'Evento de Aniversário',
    fr: 'Événement anniversaire',
  },
  'world-cup-event': {
    tr: 'Dünya Kupası Etkinliği',
    es: 'Evento de la Copa Mundial',
    pt: 'Evento da Copa do Mundo',
    fr: 'Événement Coupe du monde',
  },
};

/** The category as shown on a page in the given language; the name from the content file when it has no translation. */
export const getCategoryName = (slug: string, name: string, lang: string = 'en'): string =>
  CATEGORY_NAMES[slug]?.[lang as SeoLang] ?? name.trim();

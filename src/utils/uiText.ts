import { stripLangPrefix, type SeoLang } from '~/data/seo';

// Short interface words used by shared components (header, posts, forms), in the visitor's language.
interface UiText {
  language: string;
  switchLanguage: string;
  toggleMenu: string;
  whatsapp: string;
  keepReading: string;
  minRead: string;
  backToBlog: string;
  share: string;
  shareOn: (network: string) => string;
  shareByEmail: string;
  contactUs: string;
  googleReviews: string;
  reviewCount: (count: number | string) => string;
  viewOnGoogle: string;
  newerPosts: string;
  olderPosts: string;
  page: (number: number) => string;
  tag: (name: string) => string;
  articlesTitle: (category: string) => string;
  articlesDescription: (category: string) => string;
  eventsTitle: (topic: string) => string;
  eventsDescription: (topic: string) => string;
}

const UI_TEXT: Record<SeoLang, UiText> = {
  en: {
    language: 'Language',
    switchLanguage: 'Switch language',
    toggleMenu: 'Toggle Menu',
    whatsapp: 'Chat with us on WhatsApp',
    keepReading: 'Keep reading',
    minRead: 'min read',
    backToBlog: 'Back to Blog',
    share: 'Share:',
    shareOn: (network) => `Share on ${network}`,
    shareByEmail: 'Share by email',
    contactUs: 'Contact us',
    googleReviews: 'Google Reviews',
    reviewCount: (count) => `${count} reviews`,
    viewOnGoogle: 'View on Google',
    newerPosts: 'Newer posts',
    olderPosts: 'Older posts',
    page: (number) => `Page ${number}`,
    tag: (name) => `Tag: ${name}`,
    articlesTitle: (category) => `${category} Articles`,
    articlesDescription: (category) => `Browse ${category} articles from Capitol Law Partners.`,
    eventsTitle: (topic) => `Events: ${topic}`,
    eventsDescription: (topic) => `Capitol Law Partners events: ${topic}.`,
  },
  tr: {
    language: 'Dil',
    switchLanguage: 'Dili değiştir',
    toggleMenu: 'Menüyü aç veya kapat',
    whatsapp: 'WhatsApp üzerinden bize yazın',
    keepReading: 'Okumaya devam edin',
    minRead: 'dk okuma',
    backToBlog: 'Bloga dön',
    share: 'Paylaş:',
    shareOn: (network) => `${network} üzerinde paylaş`,
    shareByEmail: 'E-posta ile paylaş',
    contactUs: 'Bize ulaşın',
    googleReviews: 'Google Yorumları',
    reviewCount: (count) => `${count} yorum`,
    viewOnGoogle: 'Google’da görüntüle',
    newerPosts: 'Daha yeni yazılar',
    olderPosts: 'Daha eski yazılar',
    page: (number) => `Sayfa ${number}`,
    tag: (name) => `Etiket: ${name}`,
    articlesTitle: (category) => `Yazılar: ${category}`,
    articlesDescription: (category) => `Capitol Law Partners yazıları: ${category}.`,
    eventsTitle: (topic) => `Etkinlikler: ${topic}`,
    eventsDescription: (topic) => `Capitol Law Partners etkinlikleri: ${topic}.`,
  },
  es: {
    language: 'Idioma',
    switchLanguage: 'Cambiar idioma',
    toggleMenu: 'Abrir o cerrar el menú',
    whatsapp: 'Escríbanos por WhatsApp',
    keepReading: 'Seguir leyendo',
    minRead: 'min de lectura',
    backToBlog: 'Volver al blog',
    share: 'Compartir:',
    shareOn: (network) => `Compartir en ${network}`,
    shareByEmail: 'Compartir por correo electrónico',
    contactUs: 'Contáctenos',
    googleReviews: 'Reseñas de Google',
    reviewCount: (count) => `${count} reseñas`,
    viewOnGoogle: 'Ver en Google',
    newerPosts: 'Artículos más recientes',
    olderPosts: 'Artículos anteriores',
    page: (number) => `Página ${number}`,
    tag: (name) => `Etiqueta: ${name}`,
    articlesTitle: (category) => `Artículos: ${category}`,
    articlesDescription: (category) => `Artículos de Capitol Law Partners: ${category}.`,
    eventsTitle: (topic) => `Eventos: ${topic}`,
    eventsDescription: (topic) => `Eventos de Capitol Law Partners: ${topic}.`,
  },
  pt: {
    language: 'Idioma',
    switchLanguage: 'Mudar idioma',
    toggleMenu: 'Abrir ou fechar o menu',
    whatsapp: 'Fale conosco pelo WhatsApp',
    keepReading: 'Continuar lendo',
    minRead: 'min de leitura',
    backToBlog: 'Voltar ao blog',
    share: 'Compartilhar:',
    shareOn: (network) => `Compartilhar no ${network}`,
    shareByEmail: 'Compartilhar por e-mail',
    contactUs: 'Fale conosco',
    googleReviews: 'Avaliações do Google',
    reviewCount: (count) => `${count} avaliações`,
    viewOnGoogle: 'Ver no Google',
    newerPosts: 'Artigos mais recentes',
    olderPosts: 'Artigos anteriores',
    page: (number) => `Página ${number}`,
    tag: (name) => `Tag: ${name}`,
    articlesTitle: (category) => `Artigos: ${category}`,
    articlesDescription: (category) => `Artigos da Capitol Law Partners: ${category}.`,
    eventsTitle: (topic) => `Eventos: ${topic}`,
    eventsDescription: (topic) => `Eventos da Capitol Law Partners: ${topic}.`,
  },
  fr: {
    language: 'Langue',
    switchLanguage: 'Changer de langue',
    toggleMenu: 'Ouvrir ou fermer le menu',
    whatsapp: 'Écrivez-nous sur WhatsApp',
    keepReading: 'Continuer la lecture',
    minRead: 'min de lecture',
    backToBlog: 'Retour au blog',
    share: 'Partager :',
    shareOn: (network) => `Partager sur ${network}`,
    shareByEmail: 'Partager par e-mail',
    contactUs: 'Contactez-nous',
    googleReviews: 'Avis Google',
    reviewCount: (count) => `${count} avis`,
    viewOnGoogle: 'Voir sur Google',
    newerPosts: 'Articles plus récents',
    olderPosts: 'Articles plus anciens',
    page: (number) => `Page ${number}`,
    tag: (name) => `Étiquette : ${name}`,
    articlesTitle: (category) => `Articles : ${category}`,
    articlesDescription: (category) => `Articles de Capitol Law Partners : ${category}.`,
    eventsTitle: (topic) => `Événements : ${topic}`,
    eventsDescription: (topic) => `Événements de Capitol Law Partners : ${topic}.`,
  },
};

export const getUiText = (pathname: string): UiText => UI_TEXT[stripLangPrefix(pathname).lang];

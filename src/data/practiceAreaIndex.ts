/** Copy for /practice-area, the page that lists every service (one entry per language). */
export interface PracticeAreaIndexCopy {
  metaTitle: string;
  metaDescription: string;
  heading: string;
  intro: string;
  /** Heading for immigration services that are not in the main menu groups. */
  otherVisas: string;
  /** One line under each hub, keyed by hub slug. */
  summaries: Record<string, string>;
}

export const PRACTICE_AREA_INDEX: Record<string, PracticeAreaIndexCopy> = {
  en: {
    metaTitle: 'Practice Areas: Immigration, Business, IP and Estate Law',
    metaDescription:
      'Every service our attorneys handle, on one page: immigration, business, intellectual property, estate planning, real estate and personal injury law.',
    heading: 'Practice Areas',
    intro:
      'Every service we offer, grouped by area of law. Immigration law is federal, so we handle those cases in every state. For business, estate planning, real estate and injury matters we work in Washington, DC, Virginia and New York.',
    otherVisas: 'Other Temporary Visas',
    summaries: {
      'immigration-law':
        'Visas, green cards, asylum, citizenship, deportation defense and federal lawsuits over delayed cases.',
      'business-corporate-law': 'Company formation, contracts, governance, mergers and commercial disputes.',
      'general-counsel-services': 'Ongoing legal advice for companies without an in-house lawyer.',
      'ip-law': 'Trademarks, copyrights, trade secrets and the disputes that come with them.',
      'estate-planning': 'Wills, trusts, probate, guardianship and asset protection.',
      'real-estate': 'Buying, selling, leasing and developing homes and commercial property.',
      'personal-injury-law': 'Road accidents, medical negligence, defective products and wrongful death.',
    },
  },
  tr: {
    metaTitle: 'Çalışma Alanlarımız: Göçmenlik, Şirketler ve Miras Hukuku',
    metaDescription:
      'Avukatlarımızın verdiği tüm hizmetler tek sayfada: göçmenlik, şirketler hukuku, fikri mülkiyet, miras planlaması, gayrimenkul ve kişisel yaralanma.',
    heading: 'Çalışma Alanları',
    intro:
      "Sunduğumuz tüm hizmetler, hukuk alanlarına göre bu sayfada. Göçmenlik hukuku federal bir alan olduğu için bu dosyalara her eyalette bakıyoruz. Şirketler hukuku, miras planlaması, gayrimenkul ve kişisel yaralanma konularında Washington, DC, Virginia ve New York'ta çalışıyoruz.",
    otherVisas: 'Diğer Geçici Vizeler',
    summaries: {
      'immigration-law':
        'Vizeler, green card, iltica, vatandaşlık, sınır dışı savunması ve geciken dosyalar için federal davalar.',
      'business-corporate-law':
        'Şirket kuruluşu, sözleşmeler, kurumsal yönetişim, birleşmeler ve ticari uyuşmazlıklar.',
      'general-counsel-services': 'Kendi bünyesinde avukatı olmayan şirketler için sürekli hukuki danışmanlık.',
      'ip-law': 'Markalar, telif hakları, ticari sırlar ve bunlardan doğan uyuşmazlıklar.',
      'estate-planning': 'Vasiyetnameler, tröstler, miras işlemleri, vesayet ve varlık koruma.',
      'real-estate': 'Konut ve ticari gayrimenkul alımı, satımı, kiralanması ve geliştirilmesi.',
      'personal-injury-law': 'Trafik kazaları, tıbbi ihmal, kusurlu ürünler ve haksız ölüm.',
    },
  },
  es: {
    metaTitle: 'Áreas de práctica: inmigración, empresas y sucesiones',
    metaDescription:
      'Todos los servicios de nuestros abogados en una sola página: inmigración, derecho empresarial, propiedad intelectual, sucesiones, inmuebles y lesiones.',
    heading: 'Áreas de Práctica',
    intro:
      'Todos los servicios que ofrecemos, agrupados por área del derecho. La ley de inmigración es federal, por lo que llevamos esos casos en todos los estados. En asuntos empresariales, sucesorios, inmobiliarios y de lesiones personales trabajamos en Washington, DC, Virginia y Nueva York.',
    otherVisas: 'Otras Visas Temporales',
    summaries: {
      'immigration-law':
        'Visas, green cards, asilo, ciudadanía, defensa contra la deportación y demandas federales por casos demorados.',
      'business-corporate-law':
        'Constitución de empresas, contratos, gobierno corporativo, fusiones y disputas comerciales.',
      'general-counsel-services': 'Asesoría legal continua para empresas que no tienen un abogado interno.',
      'ip-law': 'Marcas, derechos de autor, secretos comerciales y las disputas relacionadas.',
      'estate-planning': 'Testamentos, fideicomisos, sucesiones, tutela y protección de bienes.',
      'real-estate': 'Compra, venta, arrendamiento y desarrollo de viviendas e inmuebles comerciales.',
      'personal-injury-law':
        'Accidentes de tránsito, negligencia médica, productos defectuosos y muerte por negligencia.',
    },
  },
  pt: {
    metaTitle: 'Áreas de atuação: imigração, empresas e sucessões',
    metaDescription:
      'Todos os serviços dos nossos advogados em uma só página: imigração, direito empresarial, propriedade intelectual, sucessões, imóveis e danos pessoais.',
    heading: 'Áreas de Atuação',
    intro:
      'Todos os serviços que oferecemos, agrupados por área do direito. O direito de imigração é federal, por isso atuamos nesses casos em todos os estados. Em questões empresariais, sucessórias, imobiliárias e de danos pessoais, trabalhamos em Washington, DC, na Virgínia e em Nova York.',
    otherVisas: 'Outros Vistos Temporários',
    summaries: {
      'immigration-law':
        'Vistos, green cards, asilo, cidadania, defesa contra deportação e ações federais por processos atrasados.',
      'business-corporate-law': 'Abertura de empresas, contratos, governança, fusões e disputas comerciais.',
      'general-counsel-services': 'Assessoria jurídica contínua para empresas sem advogado interno.',
      'ip-law': 'Marcas, direitos autorais, segredos comerciais e as disputas relacionadas.',
      'estate-planning': 'Testamentos, trusts, inventário, tutela e proteção patrimonial.',
      'real-estate': 'Compra, venda, locação e desenvolvimento de imóveis residenciais e comerciais.',
      'personal-injury-law': 'Acidentes de trânsito, negligência médica, produtos defeituosos e morte por negligência.',
    },
  },
  fr: {
    metaTitle: 'Domaines de pratique : immigration, affaires, successions',
    metaDescription:
      'Tous les services de nos avocats sur une seule page : immigration, droit des affaires, propriété intellectuelle, successions, immobilier, préjudice corporel.',
    heading: 'Domaines de pratique',
    intro:
      "Tous nos services, classés par domaine du droit. Le droit de l'immigration est fédéral : nous traitons donc ces dossiers dans tous les États. Pour les affaires, les successions, l'immobilier et le préjudice corporel, nous intervenons à Washington, DC, en Virginie et à New York.",
    otherVisas: 'Autres visas temporaires',
    summaries: {
      'immigration-law':
        "Visas, cartes vertes, asile, citoyenneté, défense contre l'expulsion et recours fédéraux pour les dossiers retardés.",
      'business-corporate-law': 'Création de sociétés, contrats, gouvernance, fusions et litiges commerciaux.',
      'general-counsel-services': 'Conseil juridique continu pour les entreprises sans juriste interne.',
      'ip-law': "Marques, droits d'auteur, secrets d'affaires et litiges associés.",
      'estate-planning': 'Testaments, trusts, successions, tutelle et protection du patrimoine.',
      'real-estate': 'Achat, vente, location et développement de biens résidentiels et commerciaux.',
      'personal-injury-law':
        "Accidents de la route, négligence médicale, produits défectueux et décès causés par la faute d'autrui.",
    },
  },
};

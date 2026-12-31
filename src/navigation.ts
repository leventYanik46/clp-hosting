import { getPermalink, getBlogPermalink } from './utils/permalinks';


export const headerData = {
  links: [
    {
      text: 'About Us',
      links: [
        {
          text: 'About Us',
          href: getPermalink('/about'),
        },
        {
          text: 'Events',
          href: getPermalink('/events'),
        },
      ],
    },
    {
      text: 'Practice Areas',
      mega: true,
    },
    {
      text: 'Our Team',
      links: [
        {
          text: 'Meet Our Team',
          href: getPermalink('/team'),
        },
        {
          text: 'Cagatay Ersoy',
          href: getPermalink('/our-team/cagatay'),
        },
        {
          text: 'Sena Sahin',
          href: getPermalink('/our-team/sena'),
        },
        { text: 'Esra Nur Bulan',
          href: getPermalink('/our-team/esra'),
        },
        { text: 'Omar Bississo',
          href: getPermalink('/our-team/omar'),
        },
      ],
    },
    {
      text: 'Our Locations',
      href: getPermalink('/locations'),
    },
    {
      text: 'Blog',
      href: getPermalink('/blog'),
    },
  ],
  actions: [{ text: 'Contact Us', href: '/contact', variant: 'primary' }],
};
export const headerDataTr = {
  links: [
    {
      text: 'Hakkımızda',
      links: [
        {
          text: 'Hakkımızda',
          href: getPermalink('/tr/about'),
        },
        {
          text: 'Etkinlikler',
          href: getPermalink('/tr/events'),
        },
      ],
    },
    {
      text: 'Çalışma Alanları',
      mega: true,
    },
    {
      text: 'Ekibimiz',
      links: [
        {
          text: 'Ekibimizle Tanışın',
          href: getPermalink('/tr/team'),
        },
        {
          text: 'Çağatay Ersoy',
          href: getPermalink('/tr/our-team/cagatay'),
        },
        {
          text: 'Sena Şahin',
          href: getPermalink('/tr/our-team/sena'),
        },
        {
          text: 'Esra Nur Bulan',
          href: getPermalink('/tr/our-team/esra'),
        },
        {
          text: 'Omar Bississo',
          href: getPermalink('/tr/our-team/omar'),
        },
      ],
    },
    {
      text: 'Ofislerimiz',
      href: getPermalink('/tr/locations'),
    },
    {
      text: 'Blog',
      href: getPermalink('/tr/blog'),
    },
  ],
  actions: [
    { text: 'Bize Ulaşın', href: '/tr/contact', variant: 'primary' },
  ],
};

export const headerDataEs= {
  links: [
    {
      text: 'Sobre Nosotros',
      links: [
        {
          text: 'Sobre Nosotros',
          href: getPermalink('/es/about'),
        },
        {
          text: 'Nuestras Ubicaciones',
          href: getPermalink('/es/locations'),
        },
        {
          text: 'Eventos',
          href: getPermalink('/es/events'),
        },
        {
          text: 'Blog',
          href: getPermalink('/es/blog'),
        },
      ],
    },
    {
      text: 'Áreas de Práctica',
      mega: true,
    },
    {
      text: 'Nuestro Equipo',
      links: [
        {
          text: 'Conozca a Nuestro Equipo',
          href: getPermalink('/es/team'),
        },
        {
          text: 'Cagatay Ersoy',
          href: getPermalink('/es/our-team/cagatay'),
        },
        {
          text: 'Sena Sahin',
          href: getPermalink('/es/our-team/sena'),
        },
        {
          text: 'Esra Nur Bulan',
          href: getPermalink('/es/our-team/esra'),
        },
        {
          text: 'Omar Bississo',
          href: getPermalink('/es/our-team/omar'),
        },
      ],
    },
  ],
  actions: [
    { text: 'Contáctenos', href: '/es/contact', variant: 'primary' },
  ],
};
export const headerDataFr = {
  links: [
    {
      text: 'À propos',
      links: [
        {
          text: 'À propos de nous',
          href: getPermalink('/fr/about'),
        },
        {
          text: 'Nos bureaux',
          href: getPermalink('/fr/locations'),
        },
        {
          text: 'Événements',
          href: getPermalink('/fr/events'),
        },
      ],
    },
    {
      text: 'Domaines de pratique',
      mega: true,
    },
    {
      text: 'Notre équipe',
      links: [
        {
          text: 'Rencontrez notre équipe',
          href: getPermalink('/fr/team'),
        },
        {
          text: 'Cagatay Ersoy',
          href: getPermalink('/fr/our-team/cagatay'),
        },
        {
          text: 'Sena Sahin',
          href: getPermalink('/fr/our-team/sena'),
        },
        { text: 'Esra Nur Bulan',
          href: getPermalink('/fr/our-team/esra') },
        { text: 'Omar Bississo',
          href: getPermalink('/fr/our-team/omar') },
      ],
    },
    {
      text: 'Blog',
      href: getPermalink('/fr/blog'),
    },
  ],
  actions: [
    { text: 'Nous contacter', href: '/fr/contact', variant: 'primary' },
  ],
};
export const headerDataPt = {
  links: [
    {
      text: 'Sobre Nós',
      links: [
        {
          text: 'Sobre Nós',
          href: getPermalink('/pt/about'),
        },
        {
          text: 'Nossos Escritórios',
          href: getPermalink('/pt/locations'),
        },
        {
          text: 'Eventos',
          href: getPermalink('/pt/events'),
        },
      ],
    },
    {
      text: 'Áreas de Atuação',
      mega: true,
    },
    {
      text: 'Nossa Equipe',
      links: [
        {
          text: 'Conheça Nossa Equipe',
          href: getPermalink('/pt/team'),
        },
        {
          text: 'Cagatay Ersoy',
          href: getPermalink('/pt/our-team/cagatay'),
        },
        {
          text: 'Sena Sahin',
          href: getPermalink('/pt/our-team/sena'),
        },
        { text: 'Esra Nur Bulan',
          href: getPermalink('/pt/our-team/esra') },
        { text: 'Omar Bississo',
          href: getPermalink('/pt/our-team/omar') },
      ],
    },
    {
      text: 'Blog',
      href: getPermalink('/pt/blog'),
    },
  ],
  actions: [
    { text: 'Fale Conosco', href: '/pt/contact', variant: 'primary' },
  ],
};

export const footerData = {
  links: [
    {
      title: 'Information',
      links: [
        { text: 'About Us',  href: getPermalink('/about') },
        { text: 'Our Locations', href: getPermalink('/locations') },
        { text: 'Washington, DC Office', href: getPermalink('/locations/washington-dc') },
        { text: 'Herndon, VA Office', href: getPermalink('/locations/herndon-va') },
        { text: 'New York Office', href: getPermalink('/locations/new-york') },
        { text: 'Istanbul Office', href: getPermalink('/locations/istanbul') },
        { text: 'Contact Us', href: getPermalink('/contact') },
      ],
    },
    {
      title: 'Our Team',
      links: [
        { text: 'Meet Our Team', href: getPermalink('/team')},
        { text: 'Cagatay Ersoy', href: getPermalink('/our-team/cagatay') },
        { text: 'Sena Sahin', href: getPermalink('/our-team/sena') },
        { text: 'Esra Nur Bulan', href: getPermalink('/our-team/esra') },
        { text: 'Omar Bississo', href: getPermalink('/our-team/omar') },

      ],
    },
    {
      title: 'Practice Areas',
      links: [
        { text: 'All Practice Areas', href: getPermalink('/practice-area') },
        { text: 'General Counsel Services', href: getPermalink('/practice-area/general-counsel-services') },
        { text: 'Business & Corporate Law', href: getPermalink('/practice-area/business-corporate-law') },
        { text: 'Trusts & Estates', href: getPermalink('/practice-area/estate-planning') },
        { text: 'Real Estate', href: getPermalink('/practice-area/real-estate') },
        { text: 'Intellectual Property Law', href: getPermalink('/practice-area/ip-law') },
  { text: 'Immigration Law', href: getPermalink('/practice-area/immigration-law') },
  { text: 'Personal Injury Law', href: getPermalink('/practice-area/personal-injury-law') },
      ],
    },
    {
      title: 'Resources',
      links: [
        { text: 'Blog', href: getBlogPermalink() },
        { text: 'Free Evaluations', href: getPermalink('/evaluations') },
      ],
    },
  ],
  secondaryLinks: [
    { text: 'Terms', href: getPermalink('/terms/english/terms') },
    { text: 'Privacy Policy', href: getPermalink('/terms/english/privacy') },
  ],
  socialLinks: [
    { ariaLabel: 'Instagram', icon: 'tabler:brand-instagram', href: 'https://www.instagram.com/capitollawpartners/' },
    { ariaLabel: 'Facebook', icon: 'tabler:brand-facebook', href: 'https://www.facebook.com/CapitolLaw/' },
    {
      ariaLabel: 'LinkedIn',
      icon: 'tabler:brand-linkedin',
      href: 'https://www.linkedin.com/company/capitollawpartners',
    },
  ],
  footNote: `
    <strong>
    Attorney Advertising. Content on this website is designed for general information only,<br> and not to be construed as
    formal legal advice or establishment of a lawyer/client relationship. 
    </strong> 
    <br>
    <br>
    <span style="font-size: 0.875rem;">Designed & Developed by <strong>Levent Yanik</strong></span>
    <br>
    <br>
    © Copyright Capitol Law Partners LLC · All Rights Reserved.
    <br>
    <br>
    
  `,
};
export const footerDataTr = {
  links: [
    {
      title: 'Bilgi',
      links: [
        { text: 'Hakkımızda', href: getPermalink('/tr/about') },
        { text: 'Ofislerimiz', href: getPermalink('/tr/locations') },
        { text: 'Washington, DC Ofisi', href: getPermalink('/tr/locations/washington-dc') },
        { text: 'Herndon, VA Ofisi', href: getPermalink('/tr/locations/herndon-va') },
        { text: 'New York Ofisi', href: getPermalink('/tr/locations/new-york') },
        { text: 'İstanbul Ofisi', href: getPermalink('/tr/locations/istanbul') },
        { text: 'Bize Ulaşın', href: getPermalink('/tr/contact') },
      ],
    },
    {
      title: 'Ekibimiz',
      links: [
        { text: 'Ekibimizle Tanışın', href: getPermalink('/tr/team') },
        { text: 'Çağatay Ersoy', href: getPermalink('/tr/our-team/cagatay') },
        { text: 'Sena Şahin', href: getPermalink('/tr/our-team/sena') },
        { text: 'Esra Nur Bulan', href: getPermalink('/tr/our-team/esra') },
        { text: 'Omar Bississo', href: getPermalink('/tr/our-team/omar') },
      ],
    },
    {
      title: 'Çalışma Alanları',
      links: [
        { text: 'Tüm Çalışma Alanları', href: getPermalink('/tr/practice-area') },
        { text: 'Danışmanlık Hizmetleri', href: getPermalink('/tr/practice-area/general-counsel-services') },
        { text: 'İş ve Şirketler Hukuku', href: getPermalink('/tr/practice-area/business-corporate-law') },
        { text: 'Vasiyet ve Miras Hukuku', href: getPermalink('/tr/practice-area/estate-planning') },
        { text: 'Gayrimenkul Hukuku', href: getPermalink('/tr/practice-area/real-estate') },
        { text: 'Fikri Mülkiyet Hukuku', href: getPermalink('/tr/practice-area/ip-law') },
        { text: 'Göçmenlik Hukuku', href: getPermalink('/tr/practice-area/immigration-law') },
        { text: 'Kişisel Yaralanma Hukuku', href: getPermalink('/tr/practice-area/personal-injury-law') },
      ],
    },
    {
      title: 'Kaynaklar',
      links: [
        { text: 'Blog', href: getPermalink('/tr/blog') },
        { text: 'Ücretsiz Değerlendirme', href: getPermalink('/tr/evaluations') },
      ],
    },
  ],
  secondaryLinks: [
    { text: 'Şartlar', href: getPermalink('/tr/terms') },
    { text: 'Gizlilik Politikası', href: getPermalink('/tr/privacy') },
  ],
  socialLinks: [
    { ariaLabel: 'Instagram', icon: 'tabler:brand-instagram', href: 'https://www.instagram.com/capitollawpartners/' },
    { ariaLabel: 'Facebook', icon: 'tabler:brand-facebook', href: 'https://www.facebook.com/CapitolLaw/' },
    {
      ariaLabel: 'LinkedIn',
      icon: 'tabler:brand-linkedin',
      href: 'https://www.linkedin.com/company/capitollawpartners',
    },
  ],
  footNote: `
    <strong>
    Avukat Reklamı. Bu web sitesindeki içerik yalnızca genel bilgilendirme içindir,<br> ve resmi bir hukuki tavsiye veya avukat/müvekkil ilişkisi kurulması olarak yorumlanmamalıdır. 
    </strong> 
    <br>
    <br>
    <span style="font-size: 0.875rem;">Yazılım & Tasarım: <strong>Levent Yanik</strong></span>
    <br>
    <br>
    © Telif Hakkı Capitol Law Partners LLC · Tüm Hakları Saklıdır.
    <br>
    <br>
    
  `,
};

export const footerDataSpanish = {
  links: [
    {
      title: 'Información',
      links: [
        { text: 'Sobre Nosotros', href: getPermalink('/es/about') },
        { text: 'Nuestras Ubicaciones', href: getPermalink('/es/locations') },
        { text: 'Oficina de Washington, DC', href: getPermalink('/es/locations/washington-dc') },
        { text: 'Oficina de Herndon, VA', href: getPermalink('/es/locations/herndon-va') },
        { text: 'Oficina de Nueva York', href: getPermalink('/es/locations/new-york') },
        { text: 'Oficina de Estambul', href: getPermalink('/es/locations/istanbul') },
        { text: 'Contáctenos', href: getPermalink('/es/contact') },
      ],
    },
    {
      title: 'Nuestro Equipo',
      links: [
        { text: 'Conozca a Nuestro Equipo', href: getPermalink('/es/team') },
        { text: 'Cagatay Ersoy', href: getPermalink('/es/our-team/cagatay') },
        { text: 'Sena Sahin', href: getPermalink('/es/our-team/sena') },
        { text: 'Esra Nur Bulan', href: getPermalink('/es/our-team/esra') },
        { text: 'Omar Bississo', href: getPermalink('/es/our-team/omar') },
      ],
    },
    {
      title: 'Áreas de Práctica',
      links: [
        { text: 'Todas las Áreas de Práctica', href: getPermalink('/es/practice-area') },
        { text: 'Servicios de Asesoría General', href: getPermalink('/es/practice-area/general-counsel-services') },
        { text: 'Derecho Empresarial y Corporativo', href: getPermalink('/es/practice-area/business-corporate-law') },
        { text: 'Fideicomisos y Sucesiones', href: getPermalink('/es/practice-area/estate-planning') },
        { text: 'Derecho Inmobiliario', href: getPermalink('/es/practice-area/real-estate') },
        { text: 'Propiedad Intelectual', href: getPermalink('/es/practice-area/ip-law') },
  { text: 'Derecho Migratorio', href: getPermalink('/es/practice-area/immigration-law') },
  { text: 'Lesiones Personales', href: getPermalink('/es/practice-area/personal-injury-law') },
      ],
    },
    {
      title: 'Recursos',
      links: [
        { text: 'Blog', href: getPermalink('/es/blog') },
        { text: 'Evaluaciones gratuitas', href: getPermalink('/es/evaluations') },
      ],
    },
  ],
  secondaryLinks: [
    { text: 'Términos', href: getPermalink('/es/terms') },
    { text: 'Política de Privacidad', href: getPermalink('/es/privacy') },
  ],
  socialLinks: [
    { ariaLabel: 'Instagram', icon: 'tabler:brand-instagram', href: 'https://www.instagram.com/capitollawpartners/' },
    { ariaLabel: 'Facebook', icon: 'tabler:brand-facebook', href: 'https://www.facebook.com/CapitolLaw/' },
    {
      ariaLabel: 'LinkedIn',
      icon: 'tabler:brand-linkedin',
      href: 'https://www.linkedin.com/company/capitollawpartners',
    },
  ],
  footNote: `
    <strong>
    Publicidad de abogados. El contenido de este sitio web se ofrece solo con fines informativos,<br> y no debe interpretarse como asesoramiento legal formal ni como establecimiento de una relación abogado/cliente. 
    </strong> 
    <br>
    <br>
    <span style="font-size: 0.875rem;">Diseñado y desarrollado por <strong>Levent Yanik</strong></span>
    <br>
    <br>
    © Copyright Capitol Law Partners LLC · Todos los derechos reservados.
    <br>
    <br>
    
  `,
};


export const footerDataFr = {
  links: [
    {
      title: 'Informations',
      links: [
        { text: 'À propos de nous', href: getPermalink('/fr/about') },
        { text: 'Nos bureaux', href: getPermalink('/fr/locations') },
        { text: 'Bureau de Washington, DC', href: getPermalink('/fr/locations/washington-dc') },
        { text: 'Bureau de Herndon, VA', href: getPermalink('/fr/locations/herndon-va') },
        { text: 'Bureau de New York', href: getPermalink('/fr/locations/new-york') },
        { text: 'Bureau d\'Istanbul', href: getPermalink('/fr/locations/istanbul') },
        { text: 'Nous contacter', href: getPermalink('/fr/contact') },
      ],
    },
    {
      title: 'Notre équipe',
      links: [
        { text: 'Rencontrez notre équipe', href: getPermalink('/fr/team') },
        { text: 'Cagatay Ersoy', href: getPermalink('/fr/our-team/cagatay') },
        { text: 'Sena Sahin', href: getPermalink('/fr/our-team/sena') },
        { text: 'Esra Nur Bulan', href: getPermalink('/fr/our-team/esra') },
        { text: 'Omar Bississo', href: getPermalink('/fr/our-team/omar') },
      ],
    },
    {
      title: 'Domaines de pratique',
      links: [
        { text: 'Tous les domaines de pratique', href: getPermalink('/fr/practice-area') },
        { text: 'Conseil juridique externe', href: getPermalink('/fr/practice-area/general-counsel-services') },
        { text: 'Droit des affaires et des sociétés', href: getPermalink('/fr/practice-area/business-corporate-law') },
        { text: 'Trusts et successions', href: getPermalink('/fr/practice-area/estate-planning') },
        { text: 'Droit immobilier', href: getPermalink('/fr/practice-area/real-estate') },
        { text: 'Propriété intellectuelle', href: getPermalink('/fr/practice-area/ip-law') },
  { text: 'Droit de l’immigration', href: getPermalink('/fr/practice-area/immigration-law') },
  { text: 'Préjudice Corporel', href: getPermalink('/fr/practice-area/personal-injury-law') },
      ],
    },
    {
      title: 'Ressources',
      links: [
        { text: 'Blog', href: getPermalink('/fr/blog') },
        { text: 'Évaluations gratuites', href: getPermalink('/fr/evaluations') },
      ],
    },
  ],
  secondaryLinks: [
    { text: 'Conditions', href: getPermalink('/fr/terms') },
    { text: 'Politique de confidentialité', href: getPermalink('/fr/privacy') },
  ],
  socialLinks: [
    { ariaLabel: 'Instagram', icon: 'tabler:brand-instagram', href: 'https://www.instagram.com/capitollawpartners/' },
    { ariaLabel: 'Facebook', icon: 'tabler:brand-facebook', href: 'https://www.facebook.com/CapitolLaw/' },
    {
      ariaLabel: 'LinkedIn',
      icon: 'tabler:brand-linkedin',
      href: 'https://www.linkedin.com/company/capitollawpartners',
    },
  ],
  footNote: `
    <strong>
    Publicité d’avocat. Le contenu de ce site est fourni uniquement à titre informatif,<br> et ne doit pas être interprété comme un conseil juridique formel ni comme l’établissement d’une relation avocat/client. 
    </strong> 
    <br>
    <br>
    <span style="font-size: 0.875rem;">Conçu et développé par <strong>Levent Yanik</strong></span>
    <br>
    <br>
    © Copyright Capitol Law Partners LLC · Tous droits réservés.
    <br>
    <br>
    
  `,
};
export const footerDataPt = {
  links: [
    {
      title: 'Informações',
      links: [
        { text: 'Sobre Nós', href: getPermalink('/pt/about') },
        { text: 'Nossos Escritórios', href: getPermalink('/pt/locations') },
        { text: 'Escritório de Washington, DC', href: getPermalink('/pt/locations/washington-dc') },
        { text: 'Escritório de Herndon, VA', href: getPermalink('/pt/locations/herndon-va') },
        { text: 'Escritório de Nova York', href: getPermalink('/pt/locations/new-york') },
        { text: 'Escritório de Istambul', href: getPermalink('/pt/locations/istanbul') },
        { text: 'Fale Conosco', href: getPermalink('/pt/contact') },
      ],
    },
    {
      title: 'Nossa Equipe',
      links: [
        { text: 'Conheça Nossa Equipe', href: getPermalink('/pt/team') },
        { text: 'Cagatay Ersoy', href: getPermalink('/pt/our-team/cagatay') },
        { text: 'Sena Sahin', href: getPermalink('/pt/our-team/sena') },
        { text: 'Esra Nur Bulan', href: getPermalink('/pt/our-team/esra') },
        { text: 'Omar Bississo', href: getPermalink('/pt/our-team/omar') },

      ],
    },
    {
      title: 'Áreas de Atuação',
      links: [
        { text: 'Todas as Áreas de Atuação', href: getPermalink('/pt/practice-area') },
        { text: 'Consultoria Jurídica Externa', href: getPermalink('/pt/practice-area/general-counsel-services') },
        { text: 'Direito Empresarial e Societário', href: getPermalink('/pt/practice-area/business-corporate-law') },
        { text: 'Trusts e Sucessões', href: getPermalink('/pt/practice-area/estate-planning') },
        { text: 'Direito Imobiliário', href: getPermalink('/pt/practice-area/real-estate') },
        { text: 'Propriedade Intelectual', href: getPermalink('/pt/practice-area/ip-law') },
  { text: 'Direito de Imigração', href: getPermalink('/pt/practice-area/immigration-law') },
  { text: 'Direito de Lesões Pessoais', href: getPermalink('/pt/practice-area/personal-injury-law') },
      ],
    },
    {
      title: 'Recursos',
      links: [
        { text: 'Blog', href: getPermalink('/pt/blog') },
        { text: 'Avaliações gratuitas', href: getPermalink('/pt/evaluations') },
      ],
    },
  ],
  secondaryLinks: [
    { text: 'Termos', href: getPermalink('/pt/terms') },
    { text: 'Política de Privacidade', href: getPermalink('/pt/privacy') },
  ],
  socialLinks: [
    { ariaLabel: 'Instagram', icon: 'tabler:brand-instagram', href: 'https://www.instagram.com/capitollawpartners/' },
    { ariaLabel: 'Facebook', icon: 'tabler:brand-facebook', href: 'https://www.facebook.com/CapitolLaw/' },
    {
      ariaLabel: 'LinkedIn',
      icon: 'tabler:brand-linkedin',
      href: 'https://www.linkedin.com/company/capitollawpartners',
    },
  ],
  footNote: `
    <strong>
    Publicidade de Advogado. O conteúdo deste site é destinado apenas para informações gerais,<br> e não deve ser interpretado como aconselhamento jurídico formal ou criação de uma relação advogado/cliente.
    </strong>
    <br>
    <br>
    <span style="font-size: 0.875rem;">Design & Desenvolvimento por <strong>Levent Yanik</strong></span>
    <br>
    <br>
    © Copyright Capitol Law Partners LLC · Todos os Direitos Reservados.
    <br>
    <br>

    
  `,
};

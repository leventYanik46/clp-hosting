const noteCollection = defineCollection({
  loader: glob({ pattern: '**/index.{md,mdx}', base: 'src/content/note' }),
  schema: z.object({
    title: z.string(),
    text: z.string(),
  }),
});
import { glob } from 'astro/loaders';
import { z, defineCollection } from 'astro:content';

const metadataShape = {
  title: z.string().optional(),
  ignoreTitleTemplate: z.boolean().optional(),
  robots: z
    .object({
      index: z.boolean().optional(),
      follow: z.boolean().optional(),
    })
    .optional(),
  description: z.string().optional(),
  openGraph: z
    .object({
      url: z.string().optional(),
      siteName: z.string().optional(),
      images: z
        .array(
          z.object({
            url: z.string(),
            width: z.number().optional(),
            height: z.number().optional(),
          })
        )
        .optional(),
      locale: z.string().optional(),
      type: z.string().optional(),
    })
    .optional(),
  twitter: z
    .object({
      handle: z.string().optional(),
      site: z.string().optional(),
      cardType: z.string().optional(),
    })
    .optional(),
};

const metadataDefinition = ({ allowCanonical = true }: { allowCanonical?: boolean } = {}) =>
  (allowCanonical
    ? z.object({
        canonical: z.string().url().optional(),
        ...metadataShape,
      })
    : z.object(metadataShape)
  ).optional();

const seoShape = {
  title: z.string().optional(),
  description: z.string().optional(),
  ogImage: z.string().optional(),
  noindex: z.boolean().optional(),
  nofollow: z.boolean().optional(),
  schema: z
    .object({
      mode: z.enum(['auto', 'merge', 'replace']).optional(),
      includeBreadcrumbs: z.boolean().optional(),
      entity: z.enum(['service', 'person']).optional(),
      serviceType: z.string().optional(),
      personJobTitle: z.string().optional(),
      personImage: z.string().optional(),
      person: z
        .object({
          givenName: z.string().optional(),
          familyName: z.string().optional(),
          honorificPrefix: z.string().optional(),
          honorificSuffix: z.string().optional(),
          alternateName: z.string().optional(),
          jobTitle: z.string().optional(),
          image: z.string().optional(),
          email: z.string().optional(),
          telephone: z.string().optional(),
          sameAs: z.array(z.string().url()).optional(),
          knowsAbout: z.array(z.string()).optional(),
          knowsLanguage: z.array(z.string()).optional(),
          alumniOf: z
            .array(
              z.union([
                z.string(),
                z.object({
                  name: z.string(),
                  url: z.string().url().optional(),
                  sameAs: z.string().url().optional(),
                  type: z.enum(['EducationalOrganization', 'CollegeOrUniversity', 'School']).optional(),
                }),
              ])
            )
            .optional(),
          worksFor: z
            .object({
              id: z.string().url().optional(),
              name: z.string().optional(),
              url: z.string().url().optional(),
              sameAs: z.array(z.string().url()).optional(),
            })
            .optional(),
        })
        .optional(),
      custom: z.array(z.record(z.string(), z.unknown())).optional(),
    })
    .optional(),
  strategy: z
    .object({
      primaryIntent: z.string().optional(),
      primaryQuery: z.string().optional(),
      supportingQueries: z.array(z.string()).optional(),
      internalLinks: z.array(z.string()).optional(),
    })
    .optional(),
};

const seoDefinition = ({ allowCanonicalOverride = true }: { allowCanonicalOverride?: boolean } = {}) =>
  (allowCanonicalOverride
    ? z.object({
        canonicalOverride: z.string().url().optional(),
        ...seoShape,
      })
    : z.object(seoShape)
  ).optional();

const imageSchema = z.object({
  src: z.string(),
  alt: z.string().optional(),
  href: z.string().optional(),
  width: z.number().optional(),
  height: z.number().optional(),
  class: z.string().optional(),
  loading: z.string().optional(),
});

const actionSchema = z.object({
  variant: z.string().optional(),
  text: z.string(),
  href: z.string().optional(),
  target: z.string().optional(),
  rel: z.string().optional(),
  class: z.string().optional(),
});

const featureItemSchema = z.object({
  title: z.string(),
  description: z.string().optional(),
  icon: z.string().optional(),
  link: z.string().optional(),
});

const featureSectionSchema = z.object({
  id: z.string().optional(),
  tagline: z.string().optional(),
  title: z.string(),
  subtitle: z.string().optional(),
  items: z.array(featureItemSchema),
});

const stepItemSchema = z.object({
  title: z.string(),
  description: z.string().optional(),
  icon: z.string().optional(),
});

const stepsSectionSchema = z.object({
  id: z.string().optional(),
  title: z.string(),
  subtitle: z.string().optional(),
  items: z.array(stepItemSchema),
  classes: z.record(z.string(), z.string()).optional(),
  image: imageSchema.optional(),
});

const testimonialItemSchema = z.object({
  title: z.string().optional(),
  testimonial: z.string(),
  name: z.string().optional(),
  job: z.string().optional(),
  image: imageSchema.optional(),
});

const testimonialsSchema = z.object({
  title: z.string().optional(),
  subtitle: z.string().optional(),
  callToAction: actionSchema.optional(),
  items: z.array(testimonialItemSchema),
});

const blogPromoSchema = z.object({
  id: z.string().optional(),
  title: z.string(),
  information: z.string().optional(),
  bgClass: z.string().optional(),
});

const callToActionSchema = z.object({
  id: z.string().optional(),
  title: z.string().optional(),
  titleHtml: z.string().optional(),
  subtitle: z.string().optional(),
  subtitleHtml: z.string().optional(),
  tagline: z.string().optional(),
  actions: z.array(actionSchema).optional(),
  backgroundClass: z.string().optional(),
});

const locationSchema = z.object({
  title: z.string(),
  description: z.string().optional(),
  image: imageSchema,
  /** Optional link to the dedicated office page, e.g. /locations/washington-dc */
  href: z.string().optional(),
});

const faqItemSchema = z.object({
  question: z.string(),
  answer: z.string(),
});

const contactItemSchema = z.object({
  title: z.string(),
  description: z.string().optional(),
  link: z.string().optional(),
  icon: z.string().optional(),
});

const heroBasicSchema = z.object({
  tagline: z.string().optional(),
  title: z.string().optional(),
  subtitle: z.string().optional(),
  subtitleHtml: z.string().optional(),
  description: z.string().optional(),
});

const heroWithHighlightSchema = z.object({
  title: z.object({
    highlight: z.string(),
    rest: z.string().optional(),
  }),
  subtitle: z.string().optional(),
  subtitleHtml: z.string().optional(),
  image: imageSchema.optional(),
  actions: z.array(actionSchema).optional(),
});

const spotlightSchema = z.object({
  props: z
    .object({
      isReversed: z.boolean().optional(),
      isAfterContent: z.boolean().optional(),
      tagline: z.string().optional(),
      title: z.string().optional(),
    })
    .passthrough()
    .optional(),
  items: z.array(
    z.object({
      title: z.string(),
      description: z.string(),
    })
  ),
  image: imageSchema.optional(),
  contentHtml: z.string().optional(),
  backgroundClass: z.string().optional(),
});

const contactFormSchema = z.object({
  title: z.string(),
  subtitle: z.string().optional(),
  infoTitle: z.string().optional(),
  infoDescription: z.string().optional(),
  googleReview: z
    .object({
      label: z.string().optional(),
      rating: z.union([z.number(), z.string()]).optional(),
      count: z.union([z.number(), z.string()]).optional(),
      url: z.string().optional(),
    })
    .optional(),
  inputs: z
    .object({
      name: z.string().optional(),
      email: z.string().optional(),
      phone: z.string().optional(),
      company: z.string().optional(),
    })
    .optional(),
  textarea: z.string().optional(),
  disclaimer: z.string().optional(),
  description: z.string().optional(),
});

const contactSectionSchema = z.object({
  title: z.string().optional(),
  tagline: z.string().optional(),
  items: z.array(contactItemSchema),
});

const teamCardSchema = z.object({
  id: z.string().optional(),
  title: z.string().nullable().optional(),
  subtitle: z.string().optional(),
  tagline: z.string().optional(),
  bottomtag: z.string().optional(),
  description: z.string().optional(),
  actions: z.array(actionSchema).optional(),
  image: imageSchema.optional(),
  /** Personal profiles; shown as small logos under the card's photo. */
  linkedin: z.string().url().optional(),
  instagram: z.string().url().optional(),
});

const teamSectionSchema = z.object({
  wrapper: z.string().optional(),
  /** Optional heading shown above this group of cards (e.g. Attorneys, Staff). */
  heading: z.string().optional(),
  title: z.string().optional(),
  members: z.array(teamCardSchema),
});

const teamMemberProfileSchema = z.object({
  id: z.string().optional(),
  columns: z.number().optional(),
  image: imageSchema.optional(),
  name: z.string(),
  role: z.string().optional(),
  bio: z.array(z.string()).optional(),
  actions: z.array(actionSchema).optional(),
});

const teamMemberStepSectionSchema = z.object({
  id: z.string().optional(),
  title: z.string(),
  items: z.array(stepItemSchema),
  classes: z.record(z.string(), z.string()).optional(),
});

const homepageCollection = defineCollection({
  loader: glob({ pattern: '**/-index.{md,mdx}', base: 'src/content/homepage' }),
  schema: z.object({
    metadata: metadataDefinition(),
    seo: seoDefinition(),
    hero: heroWithHighlightSchema,
    practiceAreas: featureSectionSchema,
    spotlights: z.array(spotlightSchema).optional(),
    testimonials: testimonialsSchema.optional(),
    steps: stepsSectionSchema.optional(),
    blog: blogPromoSchema.optional(),
    cta: callToActionSchema.optional(),
  }),
});

const aboutCollection = defineCollection({
  loader: glob({ pattern: '**/-index.{md,mdx}', base: 'src/content/about' }),
  schema: z.object({
    metadata: metadataDefinition(),
    seo: seoDefinition(),
    hero: heroBasicSchema.extend({
      title: z.string(),
    }),
    heroImage: imageSchema.optional(),
    practiceAreas: featureSectionSchema.optional(),
    values: featureSectionSchema.optional(),
    locations: z.array(locationSchema).optional(),
    contact: contactSectionSchema.optional(),
  }),
});

const contactCollection = defineCollection({
  loader: glob({ pattern: '**/-index.{md,mdx}', base: 'src/content/contact' }),
  schema: z.object({
    metadata: metadataDefinition(),
    seo: seoDefinition(),
    hero: heroBasicSchema.extend({
      title: z.string(),
    }),
    contactForm: contactFormSchema,
    features: featureSectionSchema.extend({
      title: z.string(),
    }),
    locations: z
      .union([
        z.array(locationSchema),
        z.object({
          items: z.array(locationSchema),
        }),
      ])
      .optional(),
  }),
});

const locationsCollection = defineCollection({
  loader: glob({ pattern: '**/-index.{md,mdx}', base: 'src/content/locations' }),
  schema: z.object({
    metadata: metadataDefinition(),
    seo: seoDefinition(),
    hero: heroBasicSchema.extend({
      title: z.string(),
    }),
    locations: z.array(locationSchema),
    callToAction: z
      .object({
        title: z.string(),
        subtitle: z.string().optional(),
        buttonText: z.string(),
        href: z.string().optional(),
      })
      .optional(),
    features: featureSectionSchema.extend({
      title: z.string(),
    }),
  }),
});

const scheduleCollection = defineCollection({
  loader: glob({ pattern: '**/-index.{md,mdx}', base: 'src/content/schedule' }),
  schema: z.object({
    heading: z.string().optional(),
    metadata: metadataDefinition(),
    seo: seoDefinition(),
    attorneys: z.array(
      teamCardSchema.extend({
        actions: z.array(actionSchema),
      })
    ),
  }),
});

const evaluationsCollection = defineCollection({
  loader: glob({ pattern: '**/-index.{md,mdx}', base: 'src/content/evaluations' }),
  schema: z.object({
    metadata: metadataDefinition(),
    seo: seoDefinition(),
    features: featureSectionSchema,
  }),
});

const teamCollection = defineCollection({
  loader: glob({ pattern: '**/-index.{md,mdx}', base: 'src/content/team' }),
  schema: z.object({
    heading: z.string().optional(),
    metadata: metadataDefinition(),
    seo: seoDefinition(),
    sections: z.array(teamSectionSchema),
  }),
});

const teamMemberCollection = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: 'src/content/teamMember' }),
  schema: z.object({
    metadata: metadataDefinition(),
    seo: seoDefinition(),
    profile: teamMemberProfileSchema,
    steps: z.array(teamMemberStepSectionSchema).optional(),
    testimonials: testimonialsSchema.optional(),
    cta: callToActionSchema.optional(),
    blog: blogPromoSchema.optional(),
  }),
});

const practiceAreaCollection = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: 'src/content/practiceArea' }),
  schema: z.object({
    metadata: metadataDefinition(),
    seo: seoDefinition(),
    hero: heroBasicSchema.extend({ image: imageSchema.optional() }).optional(),
    post: z.object({
      title: z.string(),
      image: z.union([z.string(), imageSchema]).optional(),
      content: z.string().optional(),
    }),
    contactForm: contactFormSchema.optional(), // <-- added
    /** Visible FAQ section; also emitted as FAQPage structured data. */
    faq: z.array(faqItemSchema).optional(),
  }),
});

/**
 * One page per physical office ("Immigration Attorney in Washington, DC").
 * Files live in src/content/office/<language folder>/<city-slug>.md
 */
const officeCollection = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: 'src/content/office' }),
  schema: z.object({
    metadata: metadataDefinition(),
    seo: seoDefinition(),
    draft: z.boolean().optional(),
    order: z.number().optional(),
    city: z.string(),
    hero: z.object({
      tagline: z.string().optional(),
      title: z.string(),
      subtitle: z.string().optional(),
    }),
    office: z.object({
      name: z.string(),
      streetAddress: z.string(),
      addressLocality: z.string(),
      addressRegion: z.string().optional(),
      postalCode: z.string(),
      addressCountry: z.string(),
      telephone: z.string(),
      telephoneDisplay: z.string().optional(),
      email: z.string().optional(),
      mapUrl: z.string().url().optional(),
      geo: z
        .object({
          latitude: z.number(),
          longitude: z.number(),
        })
        .optional(),
      /** schema.org openingHours strings, e.g. "Mo-Fr 09:00-17:00" */
      openingHours: z.array(z.string()).optional(),
      areaServed: z.array(z.string()).optional(),
      image: imageSchema.optional(),
    }),
    labels: z
      .object({
        address: z.string().optional(),
        phone: z.string().optional(),
        email: z.string().optional(),
        directions: z.string().optional(),
        hours: z.string().optional(),
        servicesTitle: z.string().optional(),
        areasTitle: z.string().optional(),
      })
      .optional(),
    intro: z.string(),
    services: z
      .array(
        z.object({
          title: z.string(),
          description: z.string().optional(),
          href: z.string(),
        })
      )
      .optional(),
    content: z.string().optional(),
    faq: z.array(faqItemSchema).optional(),
    callToAction: z
      .object({
        title: z.string(),
        subtitle: z.string().optional(),
        buttonText: z.string(),
        href: z.string().optional(),
      })
      .optional(),
  }),
});

const notFoundCollection = defineCollection({
  loader: glob({ pattern: '**/-index.{md,mdx}', base: 'src/content/notFound' }),
  schema: z.object({
    metadata: metadataDefinition(),
    seo: seoDefinition(),
    heading: z.object({
      label: z.string(),
      code: z.string(),
    }),
    messages: z.object({
      primary: z.string(),
      secondary: z.string().optional(),
    }),
    cta: z.object({
      text: z.string(),
      href: z.string().optional(),
    }),
  }),
});
const postCollection = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: 'src/content/post' }),
  schema: z.object({
    publishDate: z.date().optional(),
    updateDate: z.date().optional(),
    draft: z.boolean().optional(),

    title: z.string(),
    excerpt: z.string().optional(),
    image: z.string().optional(),

    category: z.string().optional(),
    tags: z.array(z.string()).optional(),
    author: z.string().optional(),
    lang: z.enum(['en', 'tr', 'es', 'pt', 'fr']).optional().default('en'),
    /**
     * Slug of the practice-area page this post supports (e.g. "eb-2-niw-green-card"
     * or "immigration-law"). Rendered as a "related service" call to action.
     * When omitted, the post category decides (see src/utils/relatedService.ts).
     */
    service: z.string().optional(),
    /**
     * Shared by a post and its translations: the slug of the English post (or of
     * the Turkish one when there is no English version). Drives the hreflang tags
     * and the language menu. Leave it out when the post has no translation.
     * scripts/check-hreflang.mjs fails the build when a group holds two posts in
     * one language; scripts/validate-seo.mjs warns about a group of one (a typo?).
     */
    translationGroup: z.string().nullish(),
    metadata: metadataDefinition({ allowCanonical: false }),
    seo: seoDefinition({ allowCanonicalOverride: false }),
  }),
});

const eventCollection = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: 'src/content/event' }),
  schema: z.object({
    publishDate: z.date().optional(),
    updateDate: z.date().optional(),
    draft: z.boolean().optional(),

    title: z.string(),
    excerpt: z.string().optional(),
    image: z.string().optional(),
    detailImage: z.string().optional(),

    category: z.string().optional(),
    tags: z.array(z.string()).optional(),
    author: z.string().optional(),
    lang: z.enum(['en', 'tr', 'es', 'pt', 'fr']).optional().default('en'),
    /** Same as for posts: the slug of the English event, in the event and all its translations. */
    translationGroup: z.string().nullish(),
    metadata: metadataDefinition(),
    seo: seoDefinition(),
  }),
});

const eventsCollection = defineCollection({
  loader: glob({ pattern: '**/-index.{md,mdx}', base: 'src/content/events' }),
  schema: z.object({
    metadata: metadataDefinition(),
    seo: seoDefinition(),
    title: z.string(),
    subtitle: z.string().optional(),
  }),
});

const announcementCollection = defineCollection({
  loader: glob({ pattern: '**/-index.{md,mdx}', base: 'src/content/announcement' }),
  schema: z.object({
    title: z.string(),
    lang: z.string(),
    phone: z.string().optional(),
    phone_display: z.string().optional(),
    contact_url: z.string().optional(),
    contact_text: z.string().optional(),
    intro_text: z.string().optional(),
    call_text: z.string().optional(),
    or_text: z.string().optional(),
    instagram: z.string().optional(),
    facebook: z.string().optional(),
    linkedin: z.string().optional(),
    instagram_button_text: z.string().optional(),
    facebook_button_text: z.string().optional(),
    linkedin_button_text: z.string().optional(),
    events_announcement_text: z.string().optional(),
    events_link_text: z.string().optional(),
    events_url: z.string().optional(),
    turknetwork_feature_text: z.string().optional(),
    turknetwork_feature_url: z.string().optional(),
  }),
});

const confirmationCollection = defineCollection({
  loader: glob({ pattern: '**/-index.{md,mdx}', base: 'src/content/confirmation' }),
  schema: z.object({
    metadata: metadataDefinition(),
    seo: seoDefinition(),
    title: z.string(),
    lang: z.enum(['en', 'tr', 'es', 'pt', 'fr']),
    info: z.string().optional(),
    phone: z.string().optional(),
    see_more_text: z.string().optional(),
    about_text: z.string().optional(),
    about_button_text: z.string().optional(),
    about_url: z.string().optional(),
    home_text: z.string().optional(),
    home_button_text: z.string().optional(),
    home_url: z.string().optional(),
    team_text: z.string().optional(),
    team_button_text: z.string().optional(),
    team_url: z.string().optional(),
    social_text: z.string().optional(),
    instagram: z.string().optional(),
    facebook: z.string().optional(),
    linkedin: z.string().optional(),
  }),
});

export const collections = {
  post: postCollection,
  office: officeCollection,
  event: eventCollection,
  events: eventsCollection,
  homepage: homepageCollection,
  about: aboutCollection,
  contact: contactCollection,
  confirmation: confirmationCollection,
  locations: locationsCollection,
  schedule: scheduleCollection,
  evaluations: evaluationsCollection,
  team: teamCollection,
  teamMember: teamMemberCollection,
  practiceArea: practiceAreaCollection,
  notFound: notFoundCollection,
  announcement: announcementCollection,
  note: noteCollection,
};

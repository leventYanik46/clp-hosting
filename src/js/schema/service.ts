export interface ServiceSchemaInput {
  name: string;
  description?: string;
  url: string;
  serviceType?: string;
  siteUrl: string;
}

export const getServiceSchema = ({
  name,
  description,
  url,
  serviceType,
  siteUrl,
}: ServiceSchemaInput) => {
  const origin = new URL(siteUrl).origin;

  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    url,
    ...(description ? { description } : {}),
    ...(serviceType ? { serviceType } : {}),
    provider: { '@id': `${origin}/#legal-service` },
    areaServed: ['US'],
  };
};

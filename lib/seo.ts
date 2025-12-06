import { Metadata } from 'next';
import { siteData } from './data/site-data';

/**
 * SEO UTILITIES
 * =============
 * Generate consistent metadata and schema markup.
 */

// Generate page metadata
export function generateMetadata({
  title,
  description,
  path = '/',
  ogImage,
  noIndex = false,
}: {
  title: string;
  description: string;
  path?: string;
  ogImage?: string;
  noIndex?: boolean;
}): Metadata {
  const url = `${siteData.site.url}${path}`;
  const image = ogImage || siteData.site.ogImage;

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: siteData.business.name,
      images: [
        {
          url: `${siteData.site.url}${image}`,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      locale: 'en_CA',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [`${siteData.site.url}${image}`],
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
  };
}

// Local Business Schema
export function generateLocalBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: siteData.business.name,
    description: siteData.business.description,
    url: siteData.site.url,
    telephone: siteData.business.phone,
    email: siteData.business.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: siteData.business.address.street,
      addressLocality: siteData.business.address.city,
      addressRegion: siteData.business.address.province,
      postalCode: siteData.business.address.postalCode,
      addressCountry: siteData.business.address.country,
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: siteData.stats.starRating,
      reviewCount: siteData.stats.reviewCount,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '09:00',
        closes: '17:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Saturday'],
        opens: '10:00',
        closes: '14:00',
      },
    ],
  };
}

// Organization Schema
export function generateOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: siteData.business.name,
    url: siteData.site.url,
    logo: `${siteData.site.url}/images/logo.png`,
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: siteData.business.phone,
      contactType: 'customer service',
      availableLanguage: ['English'],
    },
    sameAs: Object.values(siteData.site.social).filter(Boolean),
  };
}

// FAQ Schema
export function generateFAQSchema(faqs: typeof siteData.faq) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

// Breadcrumb Schema
export function generateBreadcrumbSchema(
  items: { name: string; href: string }[]
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${siteData.site.url}${item.href}`,
    })),
  };
}

// Service Schema
export function generateServiceSchema(service: typeof siteData.services[number]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.name,
    description: service.description,
    provider: {
      '@type': 'LocalBusiness',
      name: siteData.business.name,
    },
  };
}

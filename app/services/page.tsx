import Link from 'next/link';
import { ArrowRight, CheckCircle } from 'lucide-react';
import { siteData } from '@/lib/data/site-data';
import { generateMetadata as genMeta, generateBreadcrumbSchema } from '@/lib/seo';

export const metadata = genMeta({
  title: `Our Services | ${siteData.business.name}`,
  description: `Explore our comprehensive range of services. ${siteData.business.name} offers professional solutions for all your needs.`,
  path: '/services/',
});

export default function ServicesPage() {
  const breadcrumbs = [
    { name: 'Home', href: '/' },
    { name: 'Services', href: '/services/' },
  ];

  return (
    <>
      {/* Breadcrumb Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(generateBreadcrumbSchema(breadcrumbs)),
        }}
      />

      {/* Hero */}
      <section className="section bg-secondary-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-secondary-900 mb-6">
              Our Services
            </h1>
            <p className="text-lg md:text-xl text-secondary-600">
              We offer a comprehensive range of services tailored to meet your needs.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {siteData.services.map((service) => (
              <div
                key={service.id}
                className="bg-white border border-secondary-200 rounded-xl p-6 hover:shadow-lg transition-shadow"
              >
                <h2 className="text-xl font-bold text-secondary-900 mb-3">
                  {service.name}
                </h2>
                <p className="text-secondary-600 mb-4">
                  {service.shortDescription}
                </p>
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-secondary-700">
                      <CheckCircle className="h-4 w-4 text-primary-600 shrink-0 mt-0.5" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/services/${service.slug}/`}
                  className="text-primary-600 font-medium hover:text-primary-700 inline-flex items-center"
                >
                  Learn more <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

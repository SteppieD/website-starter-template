import { siteData } from '@/lib/data/site-data';
import { generateMetadata as genMeta, generateBreadcrumbSchema } from '@/lib/seo';

export const metadata = genMeta({
  title: `About Us | ${siteData.business.name}`,
  description: `Learn more about ${siteData.business.name}. ${siteData.business.description}`,
  path: '/about/',
});

export default function AboutPage() {
  const breadcrumbs = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about/' },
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
              About {siteData.business.name}
            </h1>
            <p className="text-lg md:text-xl text-secondary-600">
              {siteData.business.description}
            </p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="section">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto prose prose-lg">
            <h2>Our Story</h2>
            <p>
              Founded in {siteData.business.foundedYear}, {siteData.business.name}{' '}
              has been serving {siteData.business.address.city} and the surrounding
              areas with dedication and expertise.
            </p>

            <h2>Our Mission</h2>
            <p>
              We are committed to providing exceptional service and delivering
              outstanding results for every client we work with.
            </p>

            <h2>Why Choose Us?</h2>
            <ul>
              <li>{siteData.stats.yearsExperience}+ years of experience</li>
              <li>{siteData.stats.happyClients}+ satisfied clients</li>
              <li>{siteData.stats.starRating} star rating from {siteData.stats.reviewCount} reviews</li>
              <li>Local expertise in {siteData.business.address.city}</li>
            </ul>

            <h2>Our Values</h2>
            <p>
              Quality, integrity, and customer satisfaction are at the heart of
              everything we do. We believe in building long-term relationships
              with our clients based on trust and exceptional service.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

import Link from 'next/link';
import { ArrowRight, CheckCircle, Star, Phone } from 'lucide-react';
import { siteData } from '@/lib/data/site-data';
import { generateMetadata as genMeta, generateFAQSchema } from '@/lib/seo';
import { Button } from '@/components/ui/button';

export const metadata = genMeta({
  title: siteData.site.title,
  description: siteData.site.defaultDescription,
  path: '/',
});

export default function HomePage() {
  return (
    <>
      {/* FAQ Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(generateFAQSchema(siteData.faq)),
        }}
      />

      {/* ============================================
          HERO SECTION
          ============================================ */}
      <section className="section-lg bg-gradient-to-b from-secondary-50 to-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-secondary-900 mb-6">
              {siteData.business.name}
            </h1>
            <p className="text-lg md:text-xl text-secondary-600 mb-8 leading-relaxed">
              {siteData.business.tagline}. {siteData.business.description}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact/">
                <Button size="lg" className="w-full sm:w-auto">
                  {siteData.navigation.cta.text}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <a href={`tel:${siteData.business.phoneClean}`}>
                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                  <Phone className="mr-2 h-5 w-5" />
                  {siteData.business.phone}
                </Button>
              </a>
            </div>

            {/* Social Proof */}
            <div className="mt-10 flex flex-wrap justify-center gap-6 text-sm text-secondary-600">
              <div className="flex items-center gap-2">
                <Star className="h-5 w-5 text-yellow-500 fill-current" />
                <span>{siteData.stats.starRating} rating</span>
              </div>
              <div>{siteData.stats.happyClients}+ happy clients</div>
              <div>{siteData.stats.yearsExperience} years experience</div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================
          SERVICES SECTION
          ============================================ */}
      <section className="section">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-secondary-900 mb-4">
              Our Services
            </h2>
            <p className="text-lg text-secondary-600 max-w-2xl mx-auto">
              We offer comprehensive solutions tailored to your needs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {siteData.services.map((service) => (
              <div
                key={service.id}
                className="bg-white border border-secondary-200 rounded-xl p-6 hover:shadow-lg transition-shadow"
              >
                <h3 className="text-xl font-bold text-secondary-900 mb-3">
                  {service.name}
                </h3>
                <p className="text-secondary-600 mb-4">
                  {service.shortDescription}
                </p>
                <ul className="space-y-2 mb-6">
                  {service.features.slice(0, 3).map((feature, idx) => (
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

      {/* ============================================
          TESTIMONIALS SECTION
          ============================================ */}
      <section className="section bg-secondary-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-secondary-900 mb-4">
              What Our Clients Say
            </h2>
            <p className="text-lg text-secondary-600">
              Don&apos;t just take our word for it.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {siteData.testimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="bg-white rounded-xl p-6 shadow-sm"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-5 w-5 text-yellow-500 fill-current"
                    />
                  ))}
                </div>
                <p className="text-secondary-700 mb-4 italic">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>
                <div>
                  <p className="font-semibold text-secondary-900">
                    {testimonial.author}
                  </p>
                  <p className="text-sm text-secondary-500">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================
          FAQ SECTION
          ============================================ */}
      <section className="section">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-secondary-900 mb-4">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-4">
              {siteData.faq.map((item, idx) => (
                <details
                  key={idx}
                  className="bg-secondary-50 rounded-lg group"
                >
                  <summary className="flex items-center justify-between p-6 cursor-pointer list-none font-semibold text-secondary-900 hover:text-primary-600">
                    {item.question}
                    <span className="ml-4 shrink-0 text-secondary-400 group-open:rotate-180 transition-transform">
                      ▼
                    </span>
                  </summary>
                  <div className="px-6 pb-6 text-secondary-600">
                    {item.answer}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================
          CTA SECTION
          ============================================ */}
      <section className="section bg-primary-600">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-lg text-primary-100 mb-8 max-w-2xl mx-auto">
            Contact us today for a free consultation and discover how we can help you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact/">
              <Button
                size="lg"
                className="w-full sm:w-auto bg-white text-primary-600 hover:bg-primary-50"
              >
                Contact Us
              </Button>
            </Link>
            <a href={`tel:${siteData.business.phoneClean}`}>
              <Button
                variant="outline"
                size="lg"
                className="w-full sm:w-auto border-white text-white hover:bg-primary-700"
              >
                <Phone className="mr-2 h-5 w-5" />
                {siteData.business.phone}
              </Button>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

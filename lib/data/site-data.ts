/**
 * CENTRALIZED SITE DATA
 * =====================
 * Edit this file to customize your website.
 * All components pull from here for consistency.
 */

export const siteData = {
  // ============================================
  // BUSINESS INFORMATION
  // ============================================
  business: {
    name: 'Your Business Name',
    tagline: 'Your compelling tagline here',
    description: 'A brief description of your business for meta tags and about sections.',
    foundedYear: 2024,

    // Contact
    phone: '(555) 123-4567',
    phoneClean: '+15551234567', // For tel: links
    email: 'hello@yourdomain.com',

    // Address
    address: {
      street: '123 Main Street',
      city: 'Your City',
      province: 'Province',
      postalCode: 'A1A 1A1',
      country: 'Canada',
    },

    // Hours (for schema markup)
    hours: {
      weekdays: '9:00 AM - 5:00 PM',
      saturday: '10:00 AM - 2:00 PM',
      sunday: 'Closed',
    },
  },

  // ============================================
  // WEBSITE & SEO
  // ============================================
  site: {
    url: 'https://yourdomain.com',
    title: 'Your Business Name | Your Tagline',
    defaultDescription: 'Your default meta description for SEO. Should be 150-160 characters and include your main keywords naturally.',

    // Social handles
    social: {
      facebook: 'https://facebook.com/yourbusiness',
      instagram: 'https://instagram.com/yourbusiness',
      linkedin: 'https://linkedin.com/company/yourbusiness',
      twitter: '', // Leave empty if not used
      youtube: '',
    },

    // OG Image (1200x630 recommended)
    ogImage: '/images/og-image.jpg',
  },

  // ============================================
  // NAVIGATION
  // ============================================
  navigation: {
    main: [
      { name: 'Home', href: '/' },
      { name: 'Services', href: '/services/' },
      { name: 'About', href: '/about/' },
      { name: 'Contact', href: '/contact/' },
    ],
    cta: {
      text: 'Get Started',
      href: '/contact/',
    },
  },

  // ============================================
  // SERVICES
  // ============================================
  services: [
    {
      id: 'service-1',
      name: 'Service One',
      slug: 'service-one',
      shortDescription: 'Brief description of this service.',
      description: 'Longer description of this service for the detail page.',
      icon: 'Briefcase', // Lucide icon name
      features: [
        'Feature one',
        'Feature two',
        'Feature three',
      ],
    },
    {
      id: 'service-2',
      name: 'Service Two',
      slug: 'service-two',
      shortDescription: 'Brief description of this service.',
      description: 'Longer description of this service for the detail page.',
      icon: 'Settings',
      features: [
        'Feature one',
        'Feature two',
        'Feature three',
      ],
    },
    {
      id: 'service-3',
      name: 'Service Three',
      slug: 'service-three',
      shortDescription: 'Brief description of this service.',
      description: 'Longer description of this service for the detail page.',
      icon: 'Star',
      features: [
        'Feature one',
        'Feature two',
        'Feature three',
      ],
    },
  ],

  // ============================================
  // TESTIMONIALS
  // ============================================
  testimonials: [
    {
      id: 'testimonial-1',
      quote: 'This is a great testimonial that highlights specific results and emotional benefits.',
      author: 'John Smith',
      role: 'CEO, Company Name',
      location: 'Your City',
      rating: 5,
    },
    {
      id: 'testimonial-2',
      quote: 'Another testimonial with specific outcomes and a recommendation.',
      author: 'Jane Doe',
      role: 'Owner, Business Name',
      location: 'Your City',
      rating: 5,
    },
    {
      id: 'testimonial-3',
      quote: 'A third testimonial showing the breadth of satisfied customers.',
      author: 'Bob Johnson',
      role: 'Manager, Organization',
      location: 'Your City',
      rating: 5,
    },
  ],

  // ============================================
  // FAQ
  // ============================================
  faq: [
    {
      question: 'What services do you offer?',
      answer: 'We offer a comprehensive range of services including... Be specific and helpful.',
    },
    {
      question: 'How much does it cost?',
      answer: 'Our pricing varies based on your specific needs. Contact us for a free quote.',
    },
    {
      question: 'How long does the process take?',
      answer: 'Typical timelines range from X to Y, depending on the scope of work.',
    },
    {
      question: 'Do you serve my area?',
      answer: 'We proudly serve [Your City] and surrounding areas including [list areas].',
    },
  ],

  // ============================================
  // SOCIAL PROOF
  // ============================================
  stats: {
    yearsExperience: 10,
    happyClients: 500,
    projectsCompleted: 1000,
    starRating: 4.9,
    reviewCount: 150,
  },

  // ============================================
  // FOOTER
  // ============================================
  footer: {
    columns: [
      {
        title: 'Services',
        links: [
          { name: 'Service One', href: '/services/service-one/' },
          { name: 'Service Two', href: '/services/service-two/' },
          { name: 'Service Three', href: '/services/service-three/' },
        ],
      },
      {
        title: 'Company',
        links: [
          { name: 'About Us', href: '/about/' },
          { name: 'Contact', href: '/contact/' },
          { name: 'Privacy Policy', href: '/privacy/' },
        ],
      },
    ],
    copyright: `© ${new Date().getFullYear()} Your Business Name. All rights reserved.`,
  },
};

// Type exports for TypeScript
export type SiteData = typeof siteData;
export type Service = typeof siteData.services[number];
export type Testimonial = typeof siteData.testimonials[number];
export type FAQ = typeof siteData.faq[number];

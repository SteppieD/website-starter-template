import type { Metadata, Viewport } from 'next';
import { siteData } from '@/lib/data/site-data';
import { generateOrganizationSchema, generateLocalBusinessSchema } from '@/lib/seo';
import Navigation from '@/components/navigation';
import Footer from '@/components/footer';
import './globals.css';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: '#3b82f6',
};

export const metadata: Metadata = {
  metadataBase: new URL(siteData.site.url),
  title: {
    default: siteData.site.title,
    template: `%s | ${siteData.business.name}`,
  },
  description: siteData.site.defaultDescription,
  keywords: ['your', 'keywords', 'here'],
  authors: [{ name: siteData.business.name }],
  creator: siteData.business.name,
  openGraph: {
    type: 'website',
    locale: 'en_CA',
    url: siteData.site.url,
    siteName: siteData.business.name,
    title: siteData.site.title,
    description: siteData.site.defaultDescription,
    images: [
      {
        url: siteData.site.ogImage,
        width: 1200,
        height: 630,
        alt: siteData.business.name,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteData.site.title,
    description: siteData.site.defaultDescription,
    images: [siteData.site.ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/manifest.json',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {/* Preconnect to external domains */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />

        {/* Schema Markup */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@graph': [
                generateOrganizationSchema(),
                generateLocalBusinessSchema(),
              ],
            }),
          }}
        />
      </head>
      <body className="min-h-screen-safe flex flex-col">
        <Navigation />
        <main className="flex-1 pt-16 md:pt-20">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

import { MetadataRoute } from 'next';
import { siteData } from '@/lib/data/site-data';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/private/'],
      },
      // Block competitor SEO bots (optional - uncomment if desired)
      // {
      //   userAgent: 'AhrefsBot',
      //   disallow: '/',
      // },
      // {
      //   userAgent: 'SemrushBot',
      //   disallow: '/',
      // },
    ],
    sitemap: `${siteData.site.url}/sitemap.xml`,
  };
}

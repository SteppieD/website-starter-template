# Website Starter Template

A production-ready Next.js starter template optimized for SEO, mobile responsiveness, and static deployment to Hostinger.

## Quick Start

### 1. Duplicate for a New Site

```bash
cp -r /Volumes/video-drive/website-starter-template /Volumes/video-drive/my-new-site
cd /Volumes/video-drive/my-new-site
npm install
```

### 2. Customize Site Data

Edit `lib/data/site-data.ts` - this is the **single source of truth** for your entire site:

- Business name, tagline, description
- Contact info (phone, email, address)
- Services offered
- Testimonials
- FAQ content
- Navigation links
- Footer content

### 3. Customize Branding

**Colors:** Edit `tailwind.config.ts` to change the primary and secondary color palettes.

**Fonts:** Add custom fonts in `app/layout.tsx` and update CSS variables in `app/globals.css`.

**Logo:** Replace `/public/images/logo.png` and update Navigation component.

### 4. Run Development Server

```bash
npm run dev
```

Visit `http://localhost:3000`

### 5. Build for Production

```bash
npm run build
```

This creates the `out/` folder with all static files.

### 6. Deploy to Hostinger

1. Upload contents of `out/` folder to `public_html`
2. Ensure `.htaccess` is uploaded (included in `public/`)
3. Enable SSL in Hostinger hPanel

---

## File Structure

```
├── app/
│   ├── layout.tsx          # Root layout with nav, footer, schema
│   ├── page.tsx            # Homepage
│   ├── globals.css         # Global styles
│   ├── sitemap.ts          # Auto-generated sitemap
│   ├── robots.ts           # Robots.txt configuration
│   ├── not-found.tsx       # 404 page
│   ├── about/page.tsx      # About page
│   ├── contact/page.tsx    # Contact page
│   └── services/page.tsx   # Services listing
├── components/
│   ├── navigation.tsx      # Mobile-responsive nav
│   ├── footer.tsx          # SEO-optimized footer
│   └── ui/
│       └── button.tsx      # Reusable button component
├── lib/
│   ├── data/
│   │   └── site-data.ts    # ⭐ EDIT THIS FILE
│   ├── seo.ts              # SEO utilities & schema generators
│   └── utils.ts            # Utility functions
└── public/
    ├── manifest.json       # PWA manifest
    ├── .htaccess           # Hostinger config
    └── images/             # Site images
```

---

## Customization Checklist

### Before Launch

- [ ] Update all fields in `site-data.ts`
- [ ] Replace placeholder images
- [ ] Customize colors in `tailwind.config.ts`
- [ ] Update `manifest.json` with site name
- [ ] Add favicon and app icons
- [ ] Test contact form functionality
- [ ] Create OG image (1200x630px)
- [ ] Test on mobile devices

### SEO Checklist

- [ ] Meta descriptions under 160 characters
- [ ] All pages have unique titles
- [ ] Schema markup validated (use Google's Rich Results Test)
- [ ] Sitemap generates correctly
- [ ] Robots.txt allows indexing
- [ ] All internal links work

### Mobile Checklist

- [ ] Touch targets minimum 44px
- [ ] Forms have 16px+ font (prevents iOS zoom)
- [ ] No horizontal scrolling
- [ ] Navigation works on all breakpoints
- [ ] Images are responsive

---

## Adding New Pages

### Standard Page

Create `app/your-page/page.tsx`:

```tsx
import { siteData } from '@/lib/data/site-data';
import { generateMetadata as genMeta } from '@/lib/seo';

export const metadata = genMeta({
  title: 'Page Title',
  description: 'Page description for SEO',
  path: '/your-page/',
});

export default function YourPage() {
  return (
    <section className="section">
      <div className="container mx-auto px-4 md:px-6">
        {/* Your content */}
      </div>
    </section>
  );
}
```

### Service Detail Page

Create `app/services/[slug]/page.tsx` for dynamic service pages.

---

## Deployment Commands

### Build & Test Locally

```bash
npm run build
npx serve out
```

### Upload to Hostinger (SFTP)

```bash
HOST="your-hostinger-ip"
USER="your-username"
PASS="your-password"

expect << EOF
spawn sftp ${USER}@${HOST}
expect "password:"
send "${PASS}\r"
expect "sftp>"
send "put -r ./out/* /public_html/\r"
expect "sftp>"
send "bye\r"
expect eof
EOF
```

---

## Available Agents

Use these Claude Code agents for specialized tasks:

- `seo-website-architect` - Full site planning
- `schema-markup-specialist` - JSON-LD structured data
- `mobile-responsive-specialist` - Mobile auditing
- `seo-copywriter` - SEO-optimized content
- `hostinger-deployer` - Deployment assistance

---

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Styling:** Tailwind CSS
- **Language:** TypeScript
- **Deployment:** Static export to Hostinger
- **Icons:** Lucide React

---

## Support

Refer to documentation in `/Users/sepg/.claude/product-websites/` for detailed patterns and best practices.

# Website Starter Template - Quick Start Guide

## What You Get

A production-ready website template optimized for:
- 🔍 SEO (schema markup, meta tags, sitemap)
- 📱 Mobile-first responsive design
- ⚡ Fast static hosting (Hostinger, Netlify, Vercel)
- 🤖 AI-assisted customization with Claude Code

---

## Step 1: Set Up Your Project

```bash
# Copy the template
cp -r website-starter-template my-new-site
cd my-new-site

# Install dependencies
rm -rf node_modules && npm install

# Start development server
npm run dev
```

Visit **http://localhost:3000** to see your site.

---

## Step 2: Customize with Claude Code

Open a new terminal in your project folder and start Claude Code:

```bash
claude
```

Then paste this prompt, filling in your business details:

---

### 🤖 Claude Code Prompt

```
I need you to customize this website for my business. Here are the details:

**Business Information:**
- Business Name: [Your Business Name]
- Tagline: [Short catchy phrase]
- Industry: [e.g., Plumbing, Photography, Consulting]
- Description: [2-3 sentences about what you do]

**Contact Details:**
- Phone: [Your phone number]
- Email: [Your email]
- Address: [Full address]
- Business Hours: [e.g., Mon-Fri 8am-6pm]

**Services (list 3-6):**
1. [Service name] - [Brief description]
2. [Service name] - [Brief description]
3. [Service name] - [Brief description]

**About the Business:**
- Year Founded: [Year]
- What makes you different: [Your unique value proposition]
- Service area: [City, region, or "nationwide"]

**Brand Colors (optional):**
- Primary: [e.g., blue, #2563eb]
- Secondary: [e.g., orange, #f97316]

Please update:
1. lib/data/site-data.ts with all my business info
2. tailwind.config.ts with my brand colors
3. All page content to match my business
4. Meta descriptions and SEO titles
```

---

## Step 3: Build & Deploy

```bash
# Build for production
npm run build

# Test locally
npx serve out
```

Upload the `out/` folder contents to your hosting provider's `public_html` directory.

---

## File to Edit Manually

If you prefer manual editing, the main file is:

**`lib/data/site-data.ts`**

This single file controls:
- Business name, tagline, description
- Contact information
- Services list
- Testimonials
- FAQ content
- Navigation links
- Footer content

---

## Need Help?

Common commands:
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run lint` - Check for code issues

---

## What's Included

| Feature | Description |
|---------|-------------|
| SEO Optimized | Schema markup, meta tags, Open Graph |
| Mobile Responsive | Touch-friendly, no horizontal scroll |
| Fast Loading | Static export, optimized images |
| Auto Sitemap | Generated from your pages |
| Contact Form | Ready for your form handler |
| 5 Pages | Home, About, Services, Contact, 404 |

---

Built with Next.js 15, Tailwind CSS, and TypeScript.

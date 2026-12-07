# Running Rabbit Realty

Responsive static landing page for runningrabbitrealty.com, based on the approved ivory-and-charcoal mockup. Built with Eleventy (static HTML output) and edited through Sveltia CMS at `/admin/`. No tracking yet.

## Local development

```bash
npm install
npm start        # live-reload preview at http://localhost:8080
npm run build    # writes the site to _site/
```

## Content status

- Original supplied Running Rabbit Realty logo is included locally.
- Property photograph is generated illustrative imagery, not an actual listing. The page labels it accordingly.
- Email, telephone, brokerage, and DRE license details are intentionally TBD, as requested. Contact links go to the contact section; no inquiries are collected or falsely reported as sent.
- Search indexing is disabled with a robots meta tag while these details are incomplete. Remove that tag when the page is ready for public marketing.
- Add verified contact details and appropriate brokerage disclosures before launch. Replace illustrative property imagery with licensed regional or property photography when available.

## Hosting

Planned: Cloudflare Pages (production branch `main`, framework preset None, build command `npm run build`, output directory `_site`). No custom domain is configured yet; the domain and account ownership are open questions for Mitch and Joe.

## Editing content

- Site-wide settings (contact details, DRE and brokerage numbers, social links, search-engine visibility): `_data/site.json`, or **Site Settings** in `/admin/`.
- County and area guides: Markdown files in `content/areas/`, published at `/region/<file-name>/`, or **Area Guides** in `/admin/`. New guides start as drafts.

## Files

- index.njk: home page content
- _includes/layouts/: shared page shell (metadata, share previews) and area-guide layout
- _includes/partials/: header, footer, contact details
- _data/site.json: site-wide settings
- admin/: Sveltia CMS editor and its configuration
- styles.css: responsive layout, focus styles, and reduced-motion support
- site.js: accessible mobile menu and footer year
- assets/logo.jpg: supplied logo
- assets/foothills-home.jpg: illustrative hero and section imagery

The public pages use no forms, analytics, remote fonts, libraries, or third-party image requests. Only the `/admin/` editor loads Sveltia CMS from a CDN.

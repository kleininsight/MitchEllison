# Running Rabbit Realty

Responsive static landing page for runningrabbitrealty.com, based on the approved ivory-and-charcoal mockup. Built with Eleventy (static HTML output) and edited through Sveltia CMS at `/admin/`. Analytics are off until configured.

## Local development

```bash
npm install
npm start        # live-reload preview at http://localhost:8080
npm run build    # writes the site to _site/
```

## Content status

- Original supplied Running Rabbit Realty logo is included locally.
- Property photograph is generated illustrative imagery, not an actual listing. The page labels it accordingly.
- Email, telephone, brokerage, and DRE license details are intentionally TBD, as requested. The inquiry form is switched off until a delivery address is confirmed; no inquiries are collected or falsely reported as sent.
- Search indexing is disabled (robots meta tag and robots.txt) while these details are incomplete. Turn off "Hide from search engines" in Site Settings when the site is ready for public marketing.
- Add verified contact details and appropriate brokerage disclosures before launch. Replace illustrative property imagery with licensed regional or property photography when available.

## Hosting

Planned: Cloudflare Pages (production branch `main`, framework preset None, build command `npm run build`, output directory `_site`). No custom domain is configured yet; the domain and account ownership are open questions for Mitch and Joe.

## Editing content

All public text can be edited in `/admin/` (sign in with GitHub) or directly in the files below.

- **Pages** (`_data/home.json`, `services.json`, `about.json`, `region.json`, `contact.json`, `cta.json`): the copy for each page, including the service cards, values, portfolio highlights and testimonials, and the "Let's talk" band. Headings that need a line break take an Enter in the CMS (`\n` in the JSON).
- **Pending notes**: every unconfirmed section has a "Pending note" field. Clear it once the final content is in. Turning off "Show pending-content notes" in Site Settings hides every note at once.
- **Site Settings** (`_data/site.json`): contact details, DRE and brokerage numbers, Equal Housing Opportunity and footer disclosure, social links, analytics, and search-engine visibility.
- **Area Guides** (`content/areas/*.md`): county pages at `/region/<file-name>/`. New guides start as drafts, and drafts are not published at all.

## Inquiry form

The contact page has an inquiry form that stays switched off until it is set up (`_data/contact.json` → `form`, or Pages → Contact in `/admin/`):

1. Create a form endpoint, for example a free Formspree form pointed at Mitch's email, or a Cloudflare Pages Function if inquiries go to a CRM.
2. Paste its URL into "Form endpoint URL" and turn on "Form is live".
3. Send a test inquiry and confirm it arrives before launch.

While switched off, the preview shows the form disabled with a pending note; the public site hides it. It includes a hidden spam-trap field (`_gotcha`) and works without JavaScript.

## Launch checklist (settings)

- Site Settings: set the final Site URL, turn off "Hide from search engines" and "Show pending-content notes".
- With search engines allowed, `robots.txt` allows crawling and points to `sitemap.xml`; analytics (if configured) start loading.
- `admin/config.yml`: switch `backend.branch` back to `main` after merging.

## Files

- index.njk, services.njk, about.njk, region.njk, contact.njk: page templates (copy comes from `_data/`)
- 404.njk, robots.njk, sitemap.njk: not-found page, robots.txt and sitemap.xml
- content/areas/: county guides
- _includes/layouts/: shared page shell (metadata, share previews), interior page and area-guide layouts
- _includes/partials/: header, footer, contact details, inquiry form, analytics, call-to-action band
- _data/: site settings and page copy
- admin/: Sveltia CMS editor and its configuration
- styles.css: responsive layout, focus styles, and reduced-motion support
- site.js: mobile menu, footer year, scroll reveals, and inquiry form submission
- assets/logo.jpg: supplied logo
- assets/foothills-home.jpg: illustrative hero and section imagery

The public pages load no remote fonts, libraries or third-party images. The only third-party requests are the form endpoint (when the form is live) and analytics (when configured). The `/admin/` editor loads Sveltia CMS from a CDN.

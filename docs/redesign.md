# Portfolio redesign review

Local review on 23 December 2026. [Desktop preview](light.jpg) · [Mobile preview](dark.jpg) · [Maintenance](../README.md) · [Editorial backlog](editorial.md)

## Audit and design

| Before | After |
| --- | --- |
| Game-first headline, a boot screen and fourteen homepage sections | Two linked professional roles, portrait, selected work, capabilities, experience, writing and contact |
| Animated menus, custom pointer, scrolling effects and Three.js scenes | Six direct destinations, keyboard-operated menu, local Geist, subtle hover motion and reduced-motion overrides |
| Monospace interface, red accents, skill unlocks and availability messaging | White or charcoal surfaces, neutral text, lime highlights, experience and practical examples |
| About content inside the homepage and Skills | Dedicated About page with education, professional timeline, certificates and a linkable Skills page |
| Some verified full-stack work hidden in the archive, private or generic links, game art with unverified technical claims | Four featured projects, category links, structured case studies, separate game notes, explicit concept labels and on-demand Sketchfab |
| JSON article blocks and inline formatting with archive flags | Existing format plus explicit publishing, optional Markdown, categories, updates, contents, code styling, related reading and SEO fields |
| Contact function and form required budget | Same delivery endpoint, message validation, honeypot and email fallback, without budget collection |
| Static export and Cloudflare Pages with a separate GitHub Pages workflow | Hosting configuration retained. Native page links avoid incorrect segment-prefetch URLs seen in the local Cloudflare preview |

The portrait-led introduction follows the two supplied image references. The linked roles take inspiration from [Adham Dannaway](https://www.adhamdannaway.com/) and the experience timeline and writing index from [Tania Rascia](https://www.taniarascia.com/). No reference photos or text were reused. The existing RCAAS team record names Prabhat Bhusal and points to the local team JPEG. The 460 × 460 original and linked avatar had the same resolution. A local WebP and reversible SVG mask preserve the original face. The About treatment uses CSS. The stupa is an existing public RCAAS tour preview. The shortener screenshot comes from its React UI without live analytics.

The previous motion and Three.js modules remain outside the active page tree to preserve existing work. The blog has a validator, renderer and repository metadata but no admin route or bundled editor in this checkout. No CMS, database, added project dependency, deployment or public draft was introduced. The repository robots file permits general crawlers. Cloudflare dashboard rules were not inspected or changed.

## Verification

- Next production build generated 31 static pages including framework and metadata routes. Wrangler compiled the function and parsed both header rules. The sitemap contains 19 URLs. Canonicals, one h1 and Open Graph image presence checked across 23 content routes including four archive URLs.
- ESLint and TypeScript passed. All 10 Node tests passed, including contact validation, provider failure handling, draft defaults and Markdown safety.
- Local Chromium checked 320, 390, 820 and 1440 px widths for horizontal overflow, plus visual samples on desktop, tablet and mobile. Internal destinations and images resolved. All six mobile menu links navigated without HTTP errors. Checked keyboard opening, tabbing, Escape and focus restoration, theme retention after reload, PDF download and static content without JavaScript.
- A blocked Sketchfab request left the preview usable. Closing removed the iframe. The contact form kept the draft after a simulated error and cleared it after simulated success. No real email was sent.
- axe checks on home, About, Contact, Projects, Games and the current article returned no violations in the selected WCAG A/AA rules in either theme. Manual assistive technology and physical-device testing remain valuable.
- One simulated mobile Lighthouse 13.9.1 run against the final local Wrangler homepage scored 100 each for performance, accessibility, best practices and SEO. FCP 0.8 s, LCP 1.8 s, CLS 0, TBT 10 ms, transfer 491 KiB. No run warnings or failed requests. Lab results depend on the host, device and network. No baseline or production score was measured.
- RCAAS, GitHub and Sketchfab returned HTTP 200 for the seven links tested. LinkedIn returned 999 and three ArtStation destinations returned 403 to automation. Confirm these four links in an ordinary browser.

## Content review and follow-up

- The resume confirms a completed Kathmandu University degree, three frontend roles, a React/Django/Leaflet/PostGIS food delivery app, phone LiDAR research and padel shot classification. A separate Next.js/DRF GIS implementation needs first-hand evidence. No extra employer, freelance client, performance figure or RCAAS start date was inferred.
- The shortener implementation uses a short hash, per-IP request history, a click write before redirect and seven-day chart data. The previous counter and asynchronous write claims were removed. Confirm production status before promoting it beyond a prototype.
- Confirm RCAAS dates, exact responsibilities, public use of the tour image and any measured browser optimizations. Only public-facing functionality is described. PostgreSQL is described as supported, without identifying production infrastructure.
- Ridge Runner and Signal Depth keep the development states from the working tree. Confirm progress and supply actual gameplay, approved technical features, wireframes or builds when available. The old game artwork is conceptual. Consider replacing the low-resolution portrait with a higher-resolution original.
- Only one current article exists. Two previously published archive entries stay in the archive. Review the original LiDAR article’s YOLOv8 description alongside the resume’s model comparisons. Unsubstantiated training figures were removed. Confirm the archived Automax and Bhumlu descriptions before featuring them.
- Before any release, check the external editor if one exists, the Pages secrets, Cloudflare dashboard crawl settings and the purpose of the parallel GitHub Pages workflow. Test actual contact delivery separately after authorization.

## Changed files

Paths below cover this redesign, including files that already had work in progress. Existing deployment and unrelated landing component edits were retained.

**Added**

- `docs/{redesign.md,editorial.md,light.jpg,dark.jpg}`
- `public/gallery/{prabhat.webp,portrait-mask.svg,shortener.webp,stupa.webp}`
- `src/app/{about/page.tsx,geist.woff2,geist-license.txt}`
- `src/components/{Collection,Profile,StaticLink,Viewer}.tsx`
- `src/lib/profile.ts`

**Updated**

- `README.md`, `eslint.config.mjs`, `scripts/generate-og.mjs`, `public/og.png`
- `content/{projects,games}.json`, `content/blog/{lidar-road-defects,postgis-nearest-rider,websockets-over-polling}.json`
- `functions/{api/contact.js,contact.test.mjs}` in the existing untracked contact work
- `src/@types/common.types.ts`, `src/app/{layout.tsx,page.tsx,globals.css,manifest.ts,sitemap.ts}`
- `src/app/{blog,blog/[slug],contact,gallery,games,games/[slug],skills,work,work/[slug]}/page.tsx`
- `src/components/{ui/Navbar,ui/Footer,landing/ContactForm,blog/PostView}.tsx`
- `src/lib/{content,constants/data,blog/format,seo/metadata,seo/schema,seo/site}.ts`, `src/lib/blog/format.test.mjs`

# Prabhat Bhusal’s portfolio

[prabhatbhusal.com.np](https://www.prabhatbhusal.com.np) presents full-stack software, games and VR, Blender work and geomatics research. Next.js 16 App Router, React 19, TypeScript and Tailwind CSS 4 generate static pages for Cloudflare Pages. A separate Pages Function delivers enquiries through Resend.

[Final screenshots and QA](docs/final/README.md) · [Unpublished outline backlog](docs/editorial.md) · [Contact delivery setup](CONTACT_SETUP.md)

## Development

Use Node 24 and npm. Keep the project's legacy peer dependency setting in `.npmrc` for reproducible installs.

```sh
npm ci
npm run dev
npm run lint
npx tsc --noEmit
npm test
npm run build
npm run verify
npm run preview
```

Run `npm run verify` against the current export to check local assets, canonical URLs, sitemap entries and excluded content. Next development runs on localhost port 3000. Preview rebuilds and runs Wrangler against `out/`, including headers and Functions. Use preview for contact work. Follow [CONTACT_SETUP.md](CONTACT_SETUP.md) and keep local secrets in ignored `.dev.vars`. The direct email link works without an API. A configured preview can deliver real mail.

## Where things live

| Location | Purpose |
| --- | --- |
| `src/app/` | Routes, metadata, local Inter variable font, layout and global design tokens |
| `src/components/Profile.tsx`, `Collection.tsx` | Shared profile, work lists, article lists, media and links |
| `src/components/ui/` | Navigation, theme control and footer |
| `src/lib/profile.ts`, `src/lib/seo/site.ts` | Education, roles, capabilities, CV path, domain and public profiles |
| `content/`, `src/lib/content.ts`, `src/@types/common.types.ts` | Build-time records, loading and TypeScript contracts |
| `src/lib/blog/format.ts`, `src/components/blog/PostView.tsx` | Validation, Markdown conversion and article display |
| `public/` | Downloads, local imagery, header policy and function routing |
| `functions/api/contact.js` | Same-origin delivery endpoint |

## Visual system

Edit the root light and dark tokens in `src/app/globals.css`. The font stack uses native Apple system text when available and locally licensed Inter elsewhere. First visits default to light. The pre-paint script in layout and theme toggle share the theme storage key. Navigation uses native page links for the Cloudflare static export. See the [previous audit](docs/redesign.md) for the historical prefetch issue.

## Projects and games

Copy a similar record in `content/projects.json`. Use a unique lowercase hyphenated slug and keep it stable for existing links. Include a title, description, status, stack, sector, categories, skills, featured flag, and public GitHub/live URLs or null. Use Full-stack, Reality capture & GIS, Research or 3D modelling for the existing filters. Games are included automatically. The first featured entry leads the homepage and should include a verified wide image. Order in the JSON file controls display order.

Use optional role, objective, approach, architecture (an array of title/detail pairs), performance, highlights, challenge, solution, result, lessons and future fields for case studies. Add shots for renders, wireframes or process photos. Use stack `3D` to include a model on Games. Supply the public Sketchfab model link in live, its HTTPS embed in embed and the public ArtStation URL in artstation. The viewer mounts on demand. Archived projects retain their URLs with noindex. They disappear from current work lists. Records in `docs/needs-review.json` are fully excluded from the export. Move a record back to projects.json only after verification.

Use the [games maintenance guide](docs/games.md) for the typed library, local previews, media discovery and publication controls. Always run `npm run build` to filter unpublished media out of the static export.

## Branding

See [the usage guide](brand/README.md) and [downloadable package](Prabhat-Bhusal-brand.zip). Historical files are in `assets/original-brand/`. Live wordmarks use native text and the local fallback. The outlined masters use Inter. To rebuild the whole package, install Python fonttools and brotli in a separate environment and run `python scripts/brand.py` from the project root after npm install. This recreates SVGs, raster files, ICOs, public assets and ZIP. The adaptive SVG, ICO, PNGs and app icons use the stacked full name. The compact PB. family remains available in the package. The public-copy step in scripts/brand.py selects each family. Metadata is in layout.tsx and manifest.ts.

## Articles

Create `content/blog/<slug>.json`. Copy an existing record and immediately set status to draft, or start with this example.

```json
{
  "slug": "example-note",
  "status": "draft",
  "title": "Working title",
  "excerpt": "The question this note will answer.",
  "category": "Development Logs",
  "date": "2026-12-23",
  "tags": ["Unity"],
  "markdown": "## Question\n\nWhat evidence do we have?"
}
```

The category list lives in `format.ts`. Optional fields include author, subtitle, updated, cover, seoTitle and seoDescription. Dates are YYYY-MM-DD. Supply either blocks or a Markdown string. Markdown takes precedence and supports paragraphs, ## and ### headings, lists, quotes, fenced code, captioned images, links and simple inline emphasis/code. Use `![Diagram](/blog/flow.svg "Caption")` or an img block with src, alt, w, h and caption. Raw HTML is text. Highlighting covers common keywords, strings and comments. Use a JSON table block with headers (strings) and rows (arrays of the same length), or Markdown pipe tables with a header separator. Fenced code gets an accessible copy button. Three or more second-level headings create a contents list. Related reading uses category or shared tags.

Drafts and records without a status are excluded from exported routes. Files in a public repo and assets in public remain visible independently of page status. Keep confidential notes outside both. After explicit editorial approval, set status to published and check the date before building. Publishing is immediate on deployment regardless of the date field. Use archived true on a published article to retain its URL in the archive and exclude it from current writing, indexing and the sitemap. There is no admin route in this checkout. Any external editor must preserve these fields.

## Media and resume

Optimize images before placing them in `public/gallery/`, `public/images/games/` or `public/blog/`. Static export serves the supplied files. Project and game media use src, alt, width, height and optional caption. Blog media use w and h. Give meaningful alt text and actual dimensions. Add gallery entries in `content/photos.json`. Keep the full resolution source in `assets/main_prabhat.JPG` outside public. Run `node scripts/portrait.mjs` to generate three 4:5 WebP sizes using Sharp from the existing Next installation. Check the narrower landscape crop on mobile. Regenerate the abstract contour, mesh and point illustrations with `node scripts/terrain.mjs`. The topographic feature uses static SVGs and loads Motion only on a user interaction. Replace `public/Prabhat_s_Resume.pdf` in place or change resume in `src/lib/profile.ts`. Check both download buttons.

## SEO and deployment

Keep CNAME and siteUrl aligned with https://www.prabhatbhusal.com.np. Review `src/lib/seo/`, `src/app/sitemap.ts`, `robots.ts` and page metadata when adding routes. Run `npm run og` to rasterize the existing social SVG and brand images. Rebuild the full package after changing the artwork. Robots allows general crawling, including OAI-SearchBot. Cloudflare AI Crawl Control and other dashboard rules are independent of this repository.

Run the checks above and inspect `out/` through Wrangler. With deployment approval, `npm run deploy` builds and uploads the Cloudflare Pages project defined in `wrangler.jsonc`. Retain the root functions directory, `public/_routes.json` and `public/_headers`. A static-only upload omits email delivery. The existing GitHub Pages workflow also builds on pushes to main and manual dispatch. That secondary static host cannot run the Pages Function. Review host settings before a production push.

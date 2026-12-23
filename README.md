# Prabhat Bhusal’s portfolio

[prabhatbhusal.com.np](https://www.prabhatbhusal.com.np) presents full-stack software, games and VR, Blender work and geomatics research. Next.js 16 App Router, React 19, TypeScript and Tailwind CSS 4 generate static pages for Cloudflare Pages. A separate Pages Function delivers enquiries through Resend.

[Redesign audit and QA](docs/redesign.md) · [Unpublished outline backlog](docs/editorial.md) · [Contact delivery setup](CONTACT_SETUP.md)

## Development

Use Node 24 and npm. Keep the project's legacy peer dependency setting in `.npmrc` for reproducible installs.

```sh
npm ci
npm run dev
npm run lint
npx tsc --noEmit
npm test
npm run build
npm run preview
```

Next development runs on localhost port 3000. Preview rebuilds and runs Wrangler against `out/`, including headers and Functions. Use preview for contact work. Follow [CONTACT_SETUP.md](CONTACT_SETUP.md) and keep local secrets in ignored `.dev.vars`. The direct email link works without an API. A configured preview can deliver real mail.

## Where things live

| Location | Purpose |
| --- | --- |
| `src/app/` | Routes, metadata, local Geist font, layout and global design tokens |
| `src/components/Profile.tsx`, `Collection.tsx` | Shared profile, work lists, article lists, media and links |
| `src/components/ui/` | Navigation, theme control and footer |
| `src/lib/profile.ts`, `src/lib/seo/site.ts` | Education, roles, capabilities, CV path, domain and public profiles |
| `content/`, `src/lib/content.ts`, `src/@types/common.types.ts` | Build-time records, loading and TypeScript contracts |
| `src/lib/blog/format.ts`, `src/components/blog/PostView.tsx` | Validation, Markdown conversion and article display |
| `public/` | Downloads, local imagery, header policy and function routing |
| `functions/api/contact.js` | Same-origin delivery endpoint |

## Projects and games

Copy a similar record in `content/projects.json`. Use a unique lowercase hyphenated slug and keep it stable for existing links. Include a title, description, status, stack, sector, categories, badge, skills, featured flag, and public GitHub/live URLs or null. The first category owns the card. Additional categories link to it. Set `featured` to true with a genuine cover for home placement. Order in the file determines placement, with up to six featured entries.

Use optional role, objective, approach, highlights, challenge, solution, result, lessons and future fields for case studies. Add shots for renders, wireframes or process photos. Use stack `3D` to include a model on Games. Supply the public Sketchfab model link in live, its HTTPS embed in embed and the public ArtStation URL in artstation. The viewer mounts on demand. Archived projects retain direct URLs and an archive listing with noindex.

For games, copy a record in `content/games.json`. Choose Unity or Unreal Engine, list actual tools in tech and specify genre, platforms, role and notes. Valid status values are `concept`, `prototype`, `in development`, `playable demo` and `released`. Set mediaKind to concept or gameplay. Add features only when implemented. Optional links are download, source, itch and steam. Use local video and captions paths for a movie and WebVTT track. Keep unapproved game details outside the repository. All game records are public.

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

The category list lives in `format.ts`. Optional fields include author, subtitle, updated, cover, seoTitle and seoDescription. Dates are YYYY-MM-DD. Supply either blocks or a Markdown string. Markdown takes precedence and supports paragraphs, ## and ### headings, lists, quotes, fenced code, captioned images, links and simple inline emphasis/code. Use `![Diagram](/blog/flow.svg "Caption")` or an img block with src, alt, w, h and caption. Raw HTML is text. Highlighting covers common keywords, strings and comments. Three or more second-level headings create a contents list. Related reading uses category or shared tags.

Drafts and records without a status are excluded from exported routes. Files in a public repo and assets in public remain visible independently of page status. Keep confidential notes outside both. After explicit editorial approval, set status to published and check the date before building. Publishing is immediate on deployment regardless of the date field. Use archived true on a published article to retain its URL in the archive and exclude it from current writing, indexing and the sitemap. There is no admin route in this checkout. Any external editor must preserve these fields.

## Media and resume

Optimize images before placing them in `public/gallery/`, `public/games/` or `public/blog/`. Static export serves the supplied files. Project and game media use src, alt, width, height and optional caption. Blog media use w and h. Give meaningful alt text and actual dimensions. Add gallery entries in `content/photos.json`. The hero mask fits this specific RCAAS photo. Update or remove the mask when changing portrait. Replace `public/Prabhat_s_Resume.pdf` in place or change resume in `src/lib/profile.ts`. Check both download buttons.

## SEO and deployment

Keep CNAME and siteUrl aligned with https://www.prabhatbhusal.com.np. Review `src/lib/seo/`, `src/app/sitemap.ts`, `robots.ts` and page metadata when adding routes. Run `npm run og` after editing the social card script. Robots allows general crawling, including OAI-SearchBot. Cloudflare AI Crawl Control and other dashboard rules are independent of this repository.

Run the checks above and inspect `out/` through Wrangler. With deployment approval, `npm run deploy` builds and uploads the Cloudflare Pages project defined in `wrangler.jsonc`. Retain the root functions directory, `public/_routes.json` and `public/_headers`. A static-only upload omits email delivery. The existing GitHub Pages workflow also builds on pushes to main and manual dispatch. That secondary static host cannot run the Pages Function. Review host settings before a production push.

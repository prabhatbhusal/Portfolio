# Prabhat Bhusal’s portfolio

[prabhatbhusal.com.np](https://www.prabhatbhusal.com.np) presents full-stack software, games and VR, Blender work and geomatics research. Next.js 16 App Router, React 19, TypeScript and Tailwind CSS 4 generate static pages for Cloudflare Pages. A separate Pages Function delivers enquiries through Resend.

[Current screenshots](docs/burgundy/) ? [Previous screenshots and QA](docs/final/README.md) · [Unpublished outline backlog](docs/editorial.md) · [Contact delivery setup](CONTACT_SETUP.md)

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

Edit the root light and dark tokens in `src/app/globals.css`. The font stack uses native Apple system text when available and locally licensed Inter elsewhere. First visits default to dark. The light theme remains available. See `src/app/identity.css` for the layered portrait, controls and reading styles. The portrait mask uses the exact 4:5 crop created by the portrait script. If the photo changes, realign the silhouette in `public/gallery/portrait-mask.svg`. The library and player styles are in `src/app/showcase.css`. The pre-paint script in layout and theme toggle share the theme storage key. Navigation uses native page links for the Cloudflare static export. See the [previous audit](docs/redesign.md) for the historical prefetch issue.

## Projects and games

Copy a similar record in `content/projects.json`. Use a unique lowercase hyphenated slug and keep it stable for existing links. Include a title, description, status, stack, sector, categories, skills, featured flag, and public GitHub/live URLs or null. Use Full-stack, Reality capture & GIS, Research or 3D modelling for the existing filters. Published games beyond the planning stage are included automatically. The first featured entry leads the homepage and should include a verified wide image. Order in the JSON file controls display order.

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

## Publishing a Unity game

1. Add an entry in [content/games.ts](content/games.ts) with a stable unused numeric ID, lowercase slug, title, accurate description, engine, language, status, dimension when known, projectType, published and featured. Start unpublished. Choose Independent or GameDev.tv. Planned coursework appears in Games once published and stays out of Work. Use the [media guide](docs/games.md) for title.webp, cover.webp, numbered screenshots, captions and optional trailer. Use actual screenshots only. Unavailable fields should be omitted.
2. Install Unity Web Build Support for your editor in Unity Hub. Open Build Profiles (Build Settings on older versions), switch to Web, verify scene order, select a release build and turn off Development Build. Start with single-threaded WebGL 2. In Player Publishing Settings choose Disabled, Gzip or Brotli with Decompression Fallback off. Export outside the repo. Check the generated index.html for the exact loader, framework, binary, data and streaming paths. Test the standalone export over HTTP locally or HTTPS on a private preview. See [Unity browser requirements](https://docs.unity3d.com/6000.0/Documentation/Manual/webgl-browsercompatibility.html) and [server configuration](https://docs.unity3d.com/6000.0/Documentation/Manual/webgl-deploying.html).
3. Add unityVersion, optional technologies, controls (an array of input/action pairs), mechanics, technicalBreakdown, technicalChallenges, lessonsLearned and verified links as available. Use windowsUrl for a tested ZIP containing the Windows executable, Data directory and required DLLs, preferably on a dedicated download host. Use githubUrl, itchUrl and steamUrl for external listings. Keep secrets, debug symbols and private assets out of public, Git and the build folder.
4. Stage the four runtime files as siblings, with any required StreamingAssets folder alongside them. The following is a configuration example only. Replace the slug, version and filenames with your own. The player supports the standard createUnityInstance loader. Custom templates, extra worker files and .unityweb fallback exports may need additional integration.

~~~ts
web: {
  verified: false,
  base: "/unity/your-slug/v1",
  loader: "Game.loader.js",
  framework: "Game.framework.js.br",
  code: "Game.wasm.br",
  data: "Game.data.br",
  // streamingAssets: "StreamingAssets",
  // threads: true,
},
~~~

5. After testing the real standalone files, use verified true and a confirmed Playable Demo, Completed or Released status. Use published true in a private local export to exercise the integration before merging. This flag is a manual attestation. The build checks configuration and local file presence, and cannot certify a remote runtime. No build downloads occur until Play Now. Keep unverified configurations disabled. Use a separate version directory for every update, test the new files first, then switch base and rebuild. Keep older remote versions during rollout for cached pages and rollback.

### Hosting choices

**Cloudflare Pages.** For the example above, stage files under the ignored directory unity-builds/unity/your-slug/v1/. Supply them securely in CI before the build if deploying from Git. Never put runtime exports in public/unity. Run npm run build to copy only published, playable builds into out/unity and generate out/_headers. Next development mode does not run this copy step. The postbuild rejects local runtime files above 25 MiB. [Pages limits](https://developers.cloudflare.com/pages/platform/limits/) allow 20,000 files on Free and up to 100,000 on eligible paid plans with PAGES_WRANGLER_MAJOR_VERSION=4. [Pages headers](https://developers.cloudflare.com/pages/configuration/headers/) allow 100 rules and 2,000 characters per line. Four file rules per local build count towards that limit. Large builds belong on separate hosting. GitHub Pages ignores the Cloudflare headers and Functions.

**R2 or an authorized HTTPS origin.** Create a bucket for public releases only, attach a custom domain, and upload the same versioned folder using the dashboard or an authorized S3 client. Set base to the full HTTPS folder URL without trailing slash, query or credentials. Use a dedicated trusted host because its loader runs with the portfolio's privileges. [R2 limits](https://developers.cloudflare.com/r2/platform/limits/) list 5 GiB per single upload and about 5 TiB with multipart. Browser memory and CDN caching limits can be much lower. Set the following object metadata before uploading.

| File | Content-Type |
| --- | --- |
| Loader and framework JavaScript | application/javascript |
| WebAssembly | application/wasm |
| Data | application/octet-stream |

For compressed files preserve the underlying MIME type and set Content-Encoding to br for .br or gzip for .gz. Omit it for uncompressed bytes. Use Cache-Control public,max-age=31536000,immutable for versioned runtime files. Avoid double compression. Set the correct type on individual StreamingAssets too. Configure [R2 CORS](https://developers.cloudflare.com/r2/buckets/cors/) for GET and HEAD from https://www.prabhatbhusal.com.np and the exact preview origins you use. Allow Range if needed, expose Content-Length and Content-Range, and purge stale cached headers after changing CORS. Keep all write credentials server-side.

The build extends the existing site CSP for playable entries with WebAssembly compilation, blob resources and exact configured origins for scripts and connections. Review out/_headers before release. Do not add broad script wildcards. Set threads only for builds requiring isolation. The export adds COOP same-origin and COEP require-corp on that clean game URL. Check crossOriginIsolated and SharedArrayBuffer on the deployed page. Cross-origin resources need appropriate CORS or CORP headers. Check the specific Unity version's worker requirements and serve additional worker files from an appropriate origin before enabling threads.

### Release checks and troubleshooting

Run npm ci, npx playwright install chromium, npm run lint, npx tsc --noEmit, npm test, npm run build, npm run verify and npm run test:browser. The browser suite opens the export locally, checks responsive layouts and accessibility, and exercises the actual player component with a mock loader. Refresh captures with node scripts/portfolio-browser.mjs --capture. Use npm run preview for the Pages headers and Functions. Verify the real game in desktop browsers with a cold cache. Check network traffic before clicking, progress, keyboard and pointer controls, Esc, fullscreen, restart, exit, navigation and memory after repeat plays. Verify downloads and metadata. Test a protected preview before any production deployment.

- For a blank canvas, check the console for WebGL 2, memory, CSP, isolation and worker errors. Test a 64-bit desktop browser with hardware acceleration.
- For a stalled download, inspect each URL in Network. A 404 or HTML fallback usually means a path or filename mismatch. Check status, MIME, CORS, encoding and whether the compressed body is being transformed. Test with an Origin header when diagnosing CORS.
- For stale files, publish to a fresh version path and purge affected cache entries if needed. For a broken release disable verified and rebuild or roll back the deployment. Never overwrite immutable files.

# Portfolio redesign review

Local branch `feature/terrain-unity`. No deployment or remote configuration changes.

| View | Previous | Current |
| --- | --- | --- |
| Home, desktop | [1440](../final/home-1440-dark-hero.jpg) | [1440](home-1440.jpg) |
| Home, mobile | [390](../final/home-390-dark-hero.jpg) | [390](home-390.jpg) |
| Games, desktop | [1440](../final/games-1440-dark.jpg) | [1440](games-1440.jpg) |
| Games, mobile | [390](../final/games-390-dark.jpg) | [390](games-390.jpg) |
| Game detail | [390](../final/game-390.jpg) | [390](detail-390.jpg) · [1440](detail-1440.jpg) |

Previous images come from the repository's design review. Current images show the local production export in Chromium with reduced motion. Run `node scripts/portfolio-browser.mjs --capture` after building to refresh them.

## Audit and changes

The existing App Router site uses a Next.js static export, local Inter, preprocessed photos, native links, file-backed project and article data, shared metadata helpers and a Cloudflare Pages contact Function. It already had a screenshot viewer, game routes and filtering. Only two independent games were visible in production. Neither had a dimension recorded. Nine GameDev.tv entries were hidden with unconfirmed progress. No Unity export was present.

| Files | Changes |
| --- | --- |
| `src/app/{layout.tsx,manifest.ts,globals.css,showcase.css,page.tsx}`, `src/components/{Profile.tsx,ui/Navbar.tsx,ui/ThemeToggle.tsx}` | Dark first visit with saved light choice, terrain and portrait treatment, mountain mark, work and games navigation, selected games |
| `content/{games,registry}.ts`, `src/@types/common.types.ts`, `src/lib/content.ts` | Stable IDs, registry validation, media discovery and build eligibility |
| `src/components/{Games,UnityPlayer}.tsx`, `src/app/games/[slug]/page.tsx`, `src/app/work/page.tsx` | Game filters, typographic placeholders, optional sections and isolated click-to-load sessions. The nine planned entries have routes and sitemap entries but stay out of Work. Independent dimensions remain unspecified. |
| `scripts/{filter-game-assets,unity-hosting,verify-export}.mjs`, `.gitignore`, `eslint.config.mjs` | Exclude staged builds, filter planned media, generate deployment headers and check project links |
| `scripts/{unity.test,player-browser,portfolio-browser}.mjs`, `package.json`, `package-lock.json` | Registry, header, lifecycle, layout and accessibility tests |
| `README.md`, `docs/games.md`, `docs/terrain/` | Publishing, hosting, review and screenshots |

The work preserves the project and blog records, public photos, résumé, existing routes, SEO helpers, Cloudflare routing and delivery function. The static header policy remains unchanged until a verified playable entry is enabled. The existing GitHub Pages workflow still runs on pushes to main. Keep review work off main until approved.

## Verification

- ESLint, TypeScript, 14 Node tests, production export and 30 content page checks passed. Node reports a nonfatal module-type warning when importing TypeScript from the build scripts.
- Chromium checked home, games, Ridge Runner, Work, RCAAS Studio, contact, about and writing at 320, 390, 768, 1024 and 1440 pixels. Automated axe WCAG 2.0/2.1 A and AA checks found no violations on those pages at 390 and 1440. Keyboard menu, filters, navigation and saved theme passed. This sample does not establish full accessibility conformance.
- The controlled loader exercised progress, keyboard focus, fullscreen, restart, exit, cancellation, loader failure, runtime failure, component removal and missing WebAssembly. Real Unity, performance under gameplay, pointer capture in a game and remote hosting still require a release build.
- Local Wrangler returned 200 for home, games, Ridge Runner and the PDF, 404 for a missing route and 405 for GET on the POST-only contact endpoint. Contact tests used mocks. No live message was sent.
- HTTP checks returned 200 for the portfolio domain variants after redirects, RCAAS Studio, two GitHub repos and two Sketchfab models. ArtStation returned 403 for [JwwP1d](https://www.artstation.com/artwork/JwwP1d) and [9BBZ6Q](https://www.artstation.com/artwork/9BBZ6Q). Check those in a normal browser before release.

Follow the [Unity release checklist](../../README.md#publishing-a-unity-game) for staging, R2 metadata, CORS, versioning and real runtime verification.

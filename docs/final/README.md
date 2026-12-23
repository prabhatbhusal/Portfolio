# Prabhat Bhusal · Final portfolio

[Local Cloudflare Pages preview](http://127.0.0.1:8792/) · [Maintenance guide](../../README.md)

## Full-page captures

| Route | Desktop light | Desktop dark | Mobile light | Mobile dark |
| --- | --- | --- | --- | --- |
| Home | [1440 px](home-1440-light.jpg) | [1440 px](home-1440-dark.jpg) | [390 px](home-390-light.jpg) | [390 px](home-390-dark.jpg) |
| Project archive | [1440 px](work-1440-light.jpg) | [1440 px](work-1440-dark.jpg) | [390 px](work-390-light.jpg) | [390 px](work-390-dark.jpg) |
| RCAAS Studio | [1440 px](studio-1440-light.jpg) | [1440 px](studio-1440-dark.jpg) | [390 px](studio-390-light.jpg) | [390 px](studio-390-dark.jpg) |
| Games | [1440 px](games-1440-light.jpg) | [1440 px](games-1440-dark.jpg) | [390 px](games-390-light.jpg) | [390 px](games-390-dark.jpg) |
| About | [1440 px](about-1440-light.jpg) | [1440 px](about-1440-dark.jpg) | [390 px](about-390-light.jpg) | [390 px](about-390-dark.jpg) |
| Writing | [1440 px](writing-1440-light.jpg) | [1440 px](writing-1440-dark.jpg) | [390 px](writing-390-light.jpg) | [390 px](writing-390-dark.jpg) |
| LiDAR article | [1440 px](article-1440-light.jpg) | [1440 px](article-1440-dark.jpg) | [390 px](article-390-light.jpg) | [390 px](article-390-dark.jpg) |
| Contact | [1440 px](contact-1440-light.jpg) | [1440 px](contact-1440-dark.jpg) | [390 px](contact-390-light.jpg) | [390 px](contact-390-dark.jpg) |
| 404 | [1440 px](missing-1440-light.jpg) | [1440 px](missing-1440-dark.jpg) | [390 px](missing-390-light.jpg) | [390 px](missing-390-dark.jpg) |

The desktop viewport is 1440 × 900. The phone viewport is 390 × 844. Full-page captures include the footer and use reduced motion so every section is visible. See the mobile menu in [light](menu-light.jpg) and [dark](menu-dark.jpg).

Additional homepage viewports include [768 × 1024](home-768-light.jpg), [1366 × 768](home-1366-light.jpg), [1920 × 1080](home-1920-light.jpg) and [2560 × 1440](home-2560-light.jpg).

## Implementation

The homepage pairs a natural 4:5 portrait with Prabhat’s full-stack and game development work. A wider mobile crop preserves the face while keeping actions near the introduction. The higher resolution of the main photograph suits the larger composition. The previous verified RCAAS portrait remains available. CSS draws attention to the photograph using fine contours and circular alignment guides.

The abstract terrain is derived from one procedural height field. Contours load as an ordinary lazy image, with the mesh and points requested on selection. Motion loads only on interaction when reduced motion is off. No animation loop or WebGL context is required. Static text, links and the original terrain remain readable without JavaScript.

The review server, old scene modules, unused dependencies, generated game illustrations and unconfirmed commercial entries are absent from the public build. The local pre-change archives are in the ignored build/checkpoint-cd794ce folder. Source.zip captures revision cd794ce and local.zip holds the earlier experiments and original untracked photo. Extract to a separate directory to recover prior work.

## Release review on 23 December 2026

[Local export](http://127.0.0.1:8792/) · [Development game previews](http://localhost:3000/games) · [Games guide](../games.md) · [Footer](footer.png) · [Game detail](game-390.jpg)

### Branding and design

[Horizontal](horizontal.png) · [Stacked](stacked.png) · [Monogram](monogram.png) · [Actual browser-rendered sizes](icons.png) · [Sharing card](../../brand/og.png) · [ZIP](../../Prabhat-Bhusal-brand.zip) · [Specifications](../../brand/README.md)

The existing navigation wordmark, licensed local Inter and the [shared reference](https://chatgpt.com/s/i_6b2bbed3194081919e6e2d6210fd8c8d) guided the work. The [terrain view](terrain.png) uses a fixed grid, circular guides and changing annotations. Matching title strips identify the project index and RCAAS components. Homepage section numbers and portrait guides are hidden on narrow screens. Short green rules align archive rows, capabilities and case studies. Footer and email icons use native titles and accessible names. The contact form retains its text labels. The browser title uses the stacked full-name favicon in both themes. It is difficult to read at 16 px, so PB. remains available in the ZIP. The header uses registration marks and navigation dots. A generated ink mask frames the original portrait on the homepage. Its floating animation runs once and respects reduced motion. Existing source icons and the prior social card are preserved in assets/original-brand.

### Results

- TypeScript, ESLint, 11 automated tests, production compilation and export verification passed. The 21 content pages plus the error page retain the Cloudflare configuration, security headers and PDF. Checks cover local destinations, assets, canonicals, titles, description and sharing tags, JSON-LD parsing and sitemap destinations. A temporary blog draft sentinel and separate unpublished game media fixtures were absent from their respective exports. Fixtures were removed from source.
- Verified the production icon declarations, manifest paths, 16/32/48 ICO payloads, PNG dimensions and 1200 × 630 sharing image. Checked outlined SVGs, transparency and 2400 px logo exports. ZIP integrity passed. The favicon preview uses Chromium at 1× in light and dark at 16, 32 and 48 CSS px. Browser chrome and physical devices were not captured.
- Chromium passed 616 route, width and theme combinations. The 22 routes included a missing page. Widths were 320, 360, 375, 390, 430, 768, 820, 1024, 1280, 1366, 1440, 1536, 1920 and 2560 px including 820 × 390 landscape. No horizontal overflow was detected. The footer and contact icons measured at least 44 × 44 CSS px across seven widths. Reviewed desktop, phone, QHD, photo, navigation, archive, RCAAS, games, about, blog, contact, footer and error captures.
- Axe reported no violations under selected WCAG A and AA rules for nine representative production routes in both themes. Also exercised keyboard and touch menu controls, Escape, focus restoration, theme persistence, first visit with dark OS preference, résumé download, work filters, terrain changes, blocked Sketchfab, JavaScript-disabled home, 200% CSS zoom and mocked contact success and failure. Manual assistive technology testing remains outstanding.
- All nine GameDev.tv detail previews and the game index passed layout checks at the 12 requested widths in both themes and Axe checks in both themes. Verified filter counts of 11 overall, four 2D, five 3D and two independent. No missing image responses or browser exceptions. Tested thumbnail selection, previous/next, fullscreen dialog, arrow keys, Escape, focus return and synthetic swipe using temporary brand graphics in slots 01 and 07. Axe also passed with the gallery open and closed. No gameplay artwork was generated or published.
- Windows Playwright WebKit completed repeat live resizes from 320 through 2560 and back to 390 on both a blank control and the exported homepage, including after the footer change. The earlier browser exit did not recur. No reproducible application defect was identified. The original cause remains unknown. Firefox failed to create even a blank page inside the sandbox and passed both controls and site tests outside it.
- Lighthouse 13.9.1 before the final drawing refinements on local Wrangler, simulated mobile, scored 99 performance, 100 accessibility, 100 best practices and 100 SEO. FCP 0.9 s, LCP 2.0 s, CLS 0, total blocking time 30 ms, transfer 501 KiB. No run warnings. This single lab result does not establish field performance.
- Seven public links returned HTTP 200 including GitHub profile and repositories, Sketchfab profile and models and RCAAS. LinkedIn returned 999 and ArtStation returned 403 for its profile and two artwork links. Automated checks could not confirm those four destinations.

### Content and release decision

The résumé corroborates the degree, education dates, three dated roles, certifications, email and several project descriptions. RCAAS work and the two existing independent games rely on prior portfolio records. No new employment dates, releases or gameplay claims were added. The nine Unity learning projects remain unpublished with unconfirmed status. Three existing articles are published. The LiDAR article uses the documented comparison models and avoids an unverified YOLOv8 pipeline or shipped GIS export. [Original wording](../lidar-methods-original.json) is retained for review. [Other unconfirmed entries](../needs-review.json) remain excluded.

Ready for local release review. Use Node 24 and npm run build followed by npm run verify. Direct next build skips the game media filtering step. Node may report a module detection warning while reading the TypeScript game list. No deployment, push, new article publication or live email occurred. Confirm target Resend settings and authorize a delivery test before relying on production contact delivery. GitHub Pages cannot run the Cloudflare Function.

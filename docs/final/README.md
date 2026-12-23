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

The homepage pairs a natural 4:5 portrait with Prabhat’s full-stack and game development work. A wider mobile crop preserves the face while keeping actions near the introduction. The higher resolution of the main photograph suits the larger composition. The previous verified RCAAS portrait remains available. CSS draws attention to the photograph using a fine contour illustration and a survey cross.

The abstract terrain is derived from one procedural height field. Contours load as an ordinary lazy image, with the mesh and points requested on selection. Motion loads only on interaction when reduced motion is off. No animation loop or WebGL context is required. Static text, links and the original terrain remain readable without JavaScript.

The review server, old scene modules, unused dependencies, generated game illustrations and unconfirmed commercial entries are absent from the public build. The local pre-change archives are in the ignored build/checkpoint-cd794ce folder. Source.zip captures revision cd794ce and local.zip holds the earlier experiments and original untracked photo. Extract to a separate directory to recover prior work.

## Review on 23 December 2026

- The first visual pass shortened the hero on laptops, aligned the Blender renders, reduced repeated contact details and brought article titles into the reading column.
- The second pass refined mobile portrait framing and landscape navigation. It also fixed a keyboard timing issue in the menu and kept footer text at full contrast while entering the viewport.
- Production compilation, TypeScript, ESLint, all 11 automated tests and the static export verification passed. The export has 21 content pages plus the error page and framework assets. Local links, referenced assets, canonical URLs, metadata, JSON-LD parsing, sitemap, headers, route configuration and the PDF were checked. A temporary draft sentinel was absent from an actual export and removed before the final build.
- Chromium checked 22 routes including a missing URL, each in both themes, at 320, 360, 375, 390, 430, 768, 820, 1024, 1280, 1366, 1440, 1536, 1920 and 2560 CSS pixels. No page overflow was detected. Checks included 820 × 390 landscape, 200% CSS zoom and Chromium page scaling. No physical device or desktop browser menu zoom test was performed.
- Axe found no violations under the selected WCAG A and AA rules on nine representative routes in each theme. Keyboard, Escape, focus return, touch navigation, saved theme, first visit with a dark OS preference, download, six filter states, static fallback with JavaScript disabled, all three terrain views and blocked Sketchfab were exercised. An in-memory draft fixture verified code copying, table rendering and contents links. Contact success and failure were mocked without sending email.
- Firefox passed navigation, theme and layout smoke checks. WebKit loaded the homepage at independent 390 and 1366 px viewports. Live resize testing stopped when the Windows WebKit process closed. Physical devices and assistive technology remain useful checks.
- One final Lighthouse 13.9.1 simulated mobile run against local Wrangler scored 100 for performance, accessibility, best practices and SEO. FCP 0.8 s, LCP 1.5 s, CLS 0, total blocking time 10 ms and transfer 485 KiB. No run warnings. This is a lab measurement. Field INP and production scores are unknown.

## Release notes

The local build is ready for deployment review. No push, deployment, real email or article publication occurred. Keep the existing Cloudflare security headers and Pages Function. Before relying on production delivery, verify Resend configuration in the target Pages environment and perform an authorized delivery test. The separate GitHub Pages workflow still cannot run the Function.

RCAAS dates were omitted. Ridge Runner and Signal Depth retain the repository’s development labels and have no gameplay claims or downloads. Automax and Bhumlu records are held in [needs-review.json](../needs-review.json) pending confirmation. A separate Next.js GIS app needs supporting material. The current published LiDAR article mentions YOLOv8 while the resume names additional model comparisons. Reconcile the methods before expanding that article. LinkedIn and ArtStation previously restricted automated link checks. Confirm those profiles in an ordinary browser. The repository has no bundled blog administration interface. The existing JSON authoring format and draft protections remain in place.

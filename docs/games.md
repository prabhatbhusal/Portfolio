# Maintaining the games library

Edit [content/games.ts](../content/games.ts). Each entry follows [GameItem](../src/@types/common.types.ts). Copy a similar record, assign an unused positive integer ID and choose a unique lowercase hyphenated slug, and start with `published: false` and `featured: false`. The array controls display order and previous/next links.

Use `npm run dev` and visit [Games](http://localhost:3000/games) to review all entries. Local development includes unpublished games. Keep the preview private. The production Work list and sitemap use published entries only.

## Artwork and gameplay

Create `public/images/games/<slug>/`. Use genuine, approved material. Planned records show typographic covers and skip automatic discovery. The export removes media folders for planned or unpublished games. Leave explicit media fields empty until approved. Add `title.webp` for the detail page and `cover.webp` for the grid. Either can serve both placements. With neither file the title appears as type. Use 1920 × 1080 or 1600 × 900, optimized for web. PNG, JPG, JPEG, AVIF and WebP are accepted. Keep one file per slot.

Add `screenshot-01.webp`, `screenshot-02.webp` and so on. Gaps and additional numbers are fine. Files sort numerically. Reload after changing assets and rebuild for release. To supply accurate alt descriptions, dimensions and optional captions, set `titleImage`, `coverImage` or the full `screenshots` array explicitly. Each item accepts `{ src, alt, width, height, caption? }`. Use site-relative URLs starting with `/images/games/<slug>/`. An explicit empty array hides screenshots. Verify the actual scenes and descriptions before publishing.

For a trailer or gameplay clip, set `gameplayVideo` to a local MP4 or WebM URL and `captions` to a WebVTT file. Keep draft media inside its own game folder. Avoid putting confidential material in public or source control.

## Editorial controls

- Choose `projectType` of `GameDev.tv` or `Independent`. Set `dimension` to `2D` or `3D` when verified. Set engine, programmingLanguage and optional genre and platforms.
- Use `Unconfirmed` until verified. Other statuses are Planned, In Development, Prototype, Playable Demo, Completed and Released. Supply releaseDate only for a confirmed release.
- Add mechanics as a string array. Use role, notes, technicalChallenges, lessonsLearned and personalContributions for the case study. Independent PC games can include developmentLogs as an array of `{ title, href }` pointing to published articles. Leave unknown fields out.
- Set githubUrl, itchUrl, steamUrl and downloadUrl to verified HTTPS or site-relative destinations.
- Set `published: true` after review. Switch to false to hide again. Featured games take priority in the three homepage slots. Independent projects beyond the planning stage fill remaining slots. The games grid hides empty or redundant filters.
- Use Node 24 and `npm run build` followed by `npm run verify`. The build removes unpublished game directories from the generated export. Running Next directly skips that protection. Preview the production output with `npm run preview`. Verify media, captions, keyboard controls and distribution links before release.

import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join } from "node:path";
import assert from "node:assert/strict";

import { games } from "../content/games.ts";
import { unityHeaders } from "./unity-hosting.mjs";
import sharp from "sharp";
const read = (f) => readFileSync(f, "utf8");
const base = "https://" + read("CNAME").trim();
const sitemap = read("out/sitemap.xml");
const files = readdirSync("out", { recursive: true }).map((f) =>
  f.replaceAll("\\", "/"),
);
const blocked = readdirSync("content/blog")
  .map((file) => JSON.parse(read(join("content/blog", file))))
  .filter((p) => p.status !== "published")
  .map((p) => "/blog/" + p.slug);
const hidden = games.filter((g) => !g.published);
blocked.push(...hidden.map((g) => "/games/" + g.slug));
for (const game of hidden)
  assert(
    !files.some((file) => file.includes("/" + game.slug + "/")),
    game.slug,
  );
for (const game of games.filter((g) => g.published))
  assert(files.includes("games/" + game.slug + ".html"));
blocked.push(
  ...JSON.parse(read("docs/needs-review.json")).map((p) => "/work/" + p.slug),
);
const pages = files.filter(
  (f) => f.endsWith(".html") && !["404.html", "_not-found.html"].includes(f),
);
function resolve(url) {
  const path = decodeURIComponent(url.split(/[?#]/, 1)[0]).slice(1);
  return path === ""
    ? "index.html"
    : files.includes(path)
      ? path
      : path + ".html";
}
for (const page of pages) {
  const html = read(join("out", page));
  const path = "/" + (page === "index.html" ? "" : page.slice(0, -5));
  const icons = [
    ...html.matchAll(/<link rel="(?:apple-touch-)?icon" href="([^"]+)"/g),
  ].map((m) => m[1].split("?")[0]);
  assert.deepEqual(icons, [
    "/favicon.ico",
    "/favicon-16x16.png",
    "/favicon-32x32.png",
    "/favicon-48x48.png",
    "/favicon.svg",
    "/apple-touch-icon.png",
  ]);
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  assert.equal(new URL(canonical).href, new URL(path, base).href, page);
  assert.equal(html.match(/<h1[ >]/g)?.length, 1, page);
  for (const key of ['name="description"', 'property="og:image"', "<title>"])
    assert(html.includes(key), page + " missing " + key);
  for (const [, data] of html.matchAll(
    /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g,
  ))
    JSON.parse(data);
  for (const [, href] of html.matchAll(/(?:href|src|poster)="(\/[^"]*)"/g)) {
    assert(files.includes(resolve(href)), page + " missing " + href);
  }
}
for (const [, url] of sitemap.matchAll(/<loc>([^<]*)<\/loc>/g)) {
  assert.equal(new URL(url).origin, base);
  assert(files.includes(resolve(new URL(url).pathname)), url);
}
for (const path of blocked) {
  assert(!files.includes(resolve(path)) && !sitemap.includes(path), path);
}
for (const file of files.filter((f) => /\.(html|txt|js|xml)$/.test(f))) {
  const data = read(join("out", file));
  for (const word of [
    ...blocked,
    ...hidden.map((g) => g.title),
    "/lab/layout.css",
    "Compare designs",
    "Unpublished editorial backlog",
    "DRAFT_EXCLUSION_SENTINEL",
  ])
    assert(!data.includes(word), file + " contains " + word);
}
assert(
  !files.some((f) => /phase-7|main_prabhat|editorial\.md|^lab\//i.test(f)),
);
for (const file of ["_routes.json", "Prabhat_s_Resume.pdf"]) {
  assert(existsSync("out/" + file));
  assert(readFileSync("public/" + file).equals(readFileSync("out/" + file)));
}
console.log(
  "Verified",
  pages.length,
  "content pages, local links and assets, metadata, sitemap, headers, CV and excluded content.",
);

assert.equal(
  read("out/_headers"),
  unityHeaders(read("public/_headers"), games),
);
for (const project of JSON.parse(read("content/projects.json"))) {
  const page = read("out/work/" + project.slug + ".html");
  for (const url of [project.github, project.live, project.artstation].filter(
    Boolean,
  ))
    assert(page.includes(url), project.slug + " missing " + url);
}
const manifest = JSON.parse(read("out/manifest.webmanifest"));
for (const icon of manifest.icons) assert(files.includes(icon.src.slice(1)));
for (const name of ["favicon.svg", "favicon.ico", "apple-touch-icon.png"]) {
  const variant = name.endsWith(".svg") ? "adaptive" : "light";
  assert(
    readFileSync("out/" + name).equals(
      readFileSync("brand/icons/stacked/" + variant + "/" + name),
    ),
    name,
  );
}
const ico = readFileSync("out/favicon.ico");
assert.equal(ico.readUInt16LE(4), 3);
for (const [i, n] of [16, 32, 48].entries()) {
  const pos = 6 + 16 * i;
  assert.equal(ico[pos], n);
  const start = ico.readUInt32LE(pos + 12);
  assert(
    ico
      .subarray(start, start + ico.readUInt32LE(pos + 8))
      .equals(readFileSync("out/favicon-" + n + "x" + n + ".png")),
  );
}
for (const f of files.filter((f) =>
  /^(android-chrome|maskable|favicon-|apple-touch-icon|og).*\.png$/.test(f),
)) {
  const meta = await sharp("out/" + f).metadata();
  const size =
    f === "apple-touch-icon.png" ? 180 : Number(f.match(/(\d+)x/)?.[1]);
  assert.deepEqual(
    [meta.width, meta.height],
    f === "og.png" ? [1200, 630] : [size, size],
    f,
  );
}
const downloads = games
  .filter((g) => g.published && g.windowsUrl)
  .map((g) => g.windowsUrl);
assert(
  !files.some(
    (f) =>
      (f.endsWith(".zip") && !downloads.includes("/" + f)) ||
      f.startsWith("brand/"),
  ),
);
assert(read("out/index.html").includes(base + "/og.png"));
console.log(
  "Verified branding, icon dimensions, ICO entries, manifest and game publication.",
);

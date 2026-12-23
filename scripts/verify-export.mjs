import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join } from "node:path";
import assert from "node:assert/strict";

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
for (const file of ["_routes.json", "_headers", "Prabhat_s_Resume.pdf"]) {
  assert(existsSync("out/" + file));
  assert(readFileSync("public/" + file).equals(readFileSync("out/" + file)));
}
console.log(
  "Verified",
  pages.length,
  "content pages, local links and assets, metadata, sitemap, headers, CV and excluded content.",
);

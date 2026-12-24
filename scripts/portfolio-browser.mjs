import { AxeBuilder } from "@axe-core/playwright";
import { existsSync, mkdirSync, readdirSync } from "node:fs";
import assert from "node:assert/strict";
import { games } from "../content/games.ts";
import { canPlay } from "../content/registry.ts";
import { chromium } from "playwright";
const browser = await chromium.launch();
try {
  const context = await browser.newContext({ reducedMotion: "reduce" });
  const page = await context.newPage();
  const published = games.filter((g) => g.published);
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.route("**/*", (route) => {
    const { pathname, hostname } = new URL(route.request().url());
    if (hostname !== "localhost" || pathname.includes(".."))
      return route.abort();
    let path = "out" + (pathname === "/" ? "/index.html" : pathname);
    if (pathname !== "/" && !pathname.split("/").pop().includes("."))
      path += ".html";
    return existsSync(path) ? route.fulfill({ path }) : route.abort();
  });
  page.setDefaultTimeout(5000);
  const visit = (path) => page.goto("http://localhost" + path);
  const routes = {
    home: "/",
    games: "/games",
    detail: "/games/ridge-runner",
    work: "/work",
    studio: "/work/rcaas-studio-platform",
    contact: "/contact",
    about: "/about",
    writing: "/blog",
    article: "/blog/learning-game-development",
    ada: "/blog/chatgpt-ada-game-development",
    missing: "/404.html",
  };
  for (const file of readdirSync("out", { recursive: true })) {
    if (
      !file.endsWith(".html") ||
      ["index.html", "_not-found.html", "404.html"].includes(file)
    )
      continue;
    const path = "/" + file.replaceAll("\\", "/").slice(0, -5);
    if (!Object.values(routes).includes(path)) routes[file] = path;
  }
  for (const width of [1440, 390, 768, 320, 1024]) {
    await page.setViewportSize({ width, height: width === 390 ? 844 : 900 });
    for (const [name, path] of Object.entries(routes)) {
      await visit(path);
      if (path.startsWith("/blog/")) {
        for (const selector of [
          ".byline time",
          ".signature img",
          "a[rel=prev]",
          "a[rel=next]",
          'meta[property="og:type"][content=article]',
          'meta[name="twitter:card"]',
        ]) {
          assert.equal(
            await page.locator(selector).count(),
            1,
            path + " " + selector,
          );
        }
      }
      await page.evaluate(() => document.fonts.ready);
      assert.equal(await page.locator("html.dark").count(), 1);
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        width + " " + name,
      );
      assert.equal(
        await page.getByText("Play Now").count(),
        Number(
          published.some((g) => canPlay(g) && path === "/games/" + g.slug),
        ),
      );
      if (width === 1440 || width === 390) {
        const { violations } = await new AxeBuilder({ page })
          .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
          .analyze();
        errors.push(
          ...violations.map((v) => [
            name,
            width,
            v.id,
            v.nodes[0].target,
            v.nodes[0].failureSummary,
          ]),
        );
      }
      if (
        process.argv.includes("--capture") &&
        [1440, 390].includes(width) &&
        ["home", "games", "article"].includes(name)
      ) {
        mkdirSync("docs/burgundy", { recursive: true });
        await page.screenshot({
          path: "docs/burgundy/" + name + "-" + width + ".jpg",
          quality: 87,
        });
      }
    }
    console.log("Checked width", width);
  }
  await visit("/games");
  for (const filter of ["2D", "3D", "Independent", "Coursework", "All Games"]) {
    const count = published.filter(
      (g) =>
        filter === "All Games" ||
        g.dimension === filter ||
        g.projectType === (filter === "Coursework" ? "GameDev.tv" : filter),
    ).length;
    if (!count) continue;
    await page.getByRole("button", { name: filter, exact: true }).click();
    await page.waitForFunction(
      (n) => document.querySelectorAll(".game").length === n,
      count,
    );
  }
  await page.locator(".game").first().click();
  await page.waitForURL("**/games/" + published[0].slug);
  await page.setViewportSize({ width: 390, height: 844 });
  const menu = page.getByRole("button", { name: "Open menu" });
  await menu.press("Enter");
  await page.getByRole("link", { name: "Work", exact: true }).first().waitFor();
  await page.keyboard.press("Escape");
  assert(await menu.evaluate((el) => el === document.activeElement));
  await page.locator(".theme:visible").click();
  await page.reload();
  assert.equal(await page.locator("html.dark").count(), 0);
  await visit("/contact");
  let release;
  const pending = new Promise((resolve) => {
    release = resolve;
  });
  await page.route("**/api/contact", async (route) => {
    await pending;
    await route.fulfill({ status: 503, json: { ok: false } });
  });
  await page.locator("#name").fill("Browser test");
  await page.locator("#email").fill("test@example.com");
  await page.locator("#message").fill("Local form state check");
  await page.getByRole("button", { name: "Send message" }).click();
  const sending = page.getByRole("button", { name: /Sending/ });
  await sending.waitFor();
  assert(await sending.isDisabled());
  assert.equal(await sending.getAttribute("aria-busy"), "true");
  release();
  await page.getByText(/could not be sent/).waitFor();
  assert.equal(
    await page.locator("#message").inputValue(),
    "Local form state check",
  );
  assert(await page.getByRole("button", { name: "Send message" }).isEnabled());
  for (const path of [
    "/",
    "/games",
    "/blog/learning-game-development",
    "/contact",
  ]) {
    await visit(path);
    const { violations } = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    errors.push(
      ...violations.map((v) => [
        path,
        v.id,
        v.nodes[0].target,
        v.nodes[0].failureSummary,
      ]),
    );
  }
  assert.deepEqual(errors, []);
  console.log(
    "Filters, navigation, keyboard menu, themes, accessibility and contact retry passed",
  );
} finally {
  await browser.close();
}

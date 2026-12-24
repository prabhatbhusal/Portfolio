import { chromium } from "playwright";
import { build } from "esbuild";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { unityHeaders } from "./unity-hosting.mjs";

const web = {
  verified: true,
  base: "/unity/test/v1",
  loader: "test.js",
  framework: "test.framework.js",
  code: "test.wasm",
  data: "test.data",
};
const headers = unityHeaders(readFileSync("public/_headers", "utf8"), [
  {
    slug: "test",
    id: 1,
    engine: "Unity",
    status: "Playable Demo",
    published: true,
    web,
  },
]);
const { outputFiles } = await build({
  stdin: {
    contents: `
    import {createRoot} from "react-dom/client";
    import Player from "./src/components/UnityPlayer";
    const root = createRoot(document.getElementById("app"));
    window.unmount = () => root.unmount();
    root.render(<Player build={${JSON.stringify(web)}} title="Mock"/>);
  `,
    loader: "jsx",
    resolveDir: process.cwd(),
  },
  jsx: "automatic",
  bundle: true,
  write: false,
  define: { "process.env": "{}", "process.env.NODE_ENV": '"production"' },
});
const browser = await chromium.launch({
  args: ["--enable-unsafe-swiftshader"],
});
try {
  const page = await browser.newPage();
  page.setDefaultTimeout(5000);
  page.on("pageerror", (error) => console.error(error.message));
  let loads = 0;
  let broken = false;
  await page.route("**/*", (route) => {
    const path = new URL(route.request().url()).pathname;
    if (path === "/")
      return route.fulfill({
        headers: {
          "Content-Security-Policy": headers.match(
            /Content-Security-Policy: (.*)/,
          )[1],
        },
        contentType: "text/html",
        body: '<main id="app"></main><script src="/app.js"></script>',
      });
    if (path === "/app.js")
      return route.fulfill({
        contentType: "text/javascript",
        body: outputFiles[0].text,
      });
    assert.equal(path, web.base + "/" + web.loader);
    loads++;
    if (broken) return route.abort();
    return route.fulfill({
      contentType: "text/javascript",
      body: `
      window.createUnityInstance = (canvas,config,progress) => {
        parent.config = config;
        progress(.37);
        return new Promise(resolve => {
          parent.ready = () => resolve({ Quit: async () => {parent.quits++} });
        });
      };
    `,
    });
  });
  await page.goto("http://localhost/");
  await page.evaluate(() => {
    window.quits = 0;
  });
  const click = (name) => page.getByRole("button", { name }).click();
  const ready = async () => {
    await page.getByText("Loading 37%").waitFor();
    await page.evaluate(() => window.ready());
    await page.getByText("Restart").waitFor();
  };
  await page.getByText("Play Now").waitFor();
  assert.equal(loads, 0);
  await click("Play Now");
  await ready();
  assert.equal(
    await page.evaluate(() => window.config.codeUrl),
    "http://localhost/unity/test/v1/test.wasm",
  );
  assert(
    await page
      .frameLocator("iframe")
      .locator("canvas")
      .evaluate((el) => el === el.ownerDocument.activeElement),
  );
  await page.keyboard.press("Escape");
  assert.equal(
    await page.evaluate(() => document.activeElement.textContent.trim()),
    "Fullscreen",
  );
  await click("Fullscreen");
  await page.waitForFunction(() => !!document.fullscreenElement);
  await click("Fullscreen");
  await page.waitForFunction(() => !document.fullscreenElement);
  await click("Restart");
  await ready();
  assert.equal(await page.locator("iframe").count(), 1);
  assert.equal(await page.evaluate(() => window.quits), 1);
  await click("Exit game");
  await page.getByText("Play Now").waitFor();
  assert.equal(await page.evaluate(() => window.quits), 2);
  await click("Play Now");
  await page.getByText("Loading 37%").waitFor();
  await click("Exit game");
  await page.getByText("Play Now").waitFor();
  assert.equal(await page.locator("iframe").count(), 0);
  broken = true;
  await click("Play Now");
  await page.getByRole("alert").waitFor();
  broken = false;
  await click("Play Now");
  await ready();
  await page.evaluate(() => window.config.showBanner("mock crash", "error"));
  await page.getByRole("alert").waitFor();
  await click("Play Now");
  await ready();
  await page.evaluate(() => window.unmount());
  assert.equal(await page.evaluate(() => window.quits), 4);
  await page.reload();
  await page.evaluate(() => {
    window.WebAssembly = undefined;
  });
  await click("Play Now");
  await page.getByText(/WebGL 2/).waitFor();
  assert.equal(loads, 6);
  console.log(
    "Mock player passed loading, focus, fullscreen, restart, exit, cancellation, errors, cleanup and compatibility",
  );
} finally {
  await browser.close();
}

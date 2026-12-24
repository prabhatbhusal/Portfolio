import { copyFileSync, mkdirSync, readdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { canPlay, validateGames } from "../content/registry.ts";

export function unityHeaders(headers, games, copy = false) {
  const playable = validateGames(games).filter(
    (g) => g.published && canPlay(g),
  );
  if (!playable.length) return headers;
  const origins = new Set();
  for (const { web, slug } of playable) {
    if (web.base.startsWith("https://")) {
      origins.add(new URL(web.base).origin);
    } else {
      const files = [web.loader, web.framework, web.code, web.data];
      const root = "unity-builds" + web.base;
      if (web.streamingAssets) {
        for (const path of readdirSync(join(root, web.streamingAssets), {
          recursive: true,
        })) {
          const name = web.streamingAssets + "/" + path.replaceAll("\\", "/");
          if (statSync(join(root, name)).isFile()) files.push(name);
        }
      }
      for (const file of files) {
        const url = web.base + "/" + file;
        if (copy) {
          if (statSync(join(root, file)).size > 25 * 1024 ** 2)
            throw new Error("Pages file exceeds 25 MiB: " + url);
          mkdirSync(dirname("out" + url), { recursive: true });
          copyFileSync(join(root, file), "out" + url);
        }
        if (file.includes("/")) continue;
        const mime =
          file === web.code
            ? "application/wasm"
            : file === web.data
              ? "application/octet-stream"
              : "application/javascript";
        const encoding = file.endsWith(".br")
          ? "br"
          : file.endsWith(".gz")
            ? "gzip"
            : "";
        headers +=
          "\n" +
          url +
          "\n  Content-Type: " +
          mime +
          "\n  Cache-Control: public,max-age=31536000,immutable\n";
        if (encoding) headers += "  Content-Encoding: " + encoding + "\n";
      }
    }
    if (web.threads) {
      headers +=
        "\n/games/" +
        slug +
        "\n  Cross-Origin-Opener-Policy: same-origin\n  Cross-Origin-Embedder-Policy: require-corp\n";
    }
  }
  const hosts = [...origins].map((origin) => " " + origin).join("");
  headers = headers
    .replace(
      "script-src 'self'",
      "script-src 'self' 'wasm-unsafe-eval' blob:" + hosts,
    )
    .replace(
      "connect-src 'self'",
      "worker-src 'self' blob:; connect-src 'self' blob:" + hosts,
    );
  const lines = headers.split(/\r?\n/);
  if (
    lines.filter((line) => line.startsWith("/")).length > 100 ||
    lines.some((line) => line.length > 2000)
  )
    throw new Error(
      "Pages header limits exceeded. Move builds to a dedicated origin.",
    );
  return headers;
}

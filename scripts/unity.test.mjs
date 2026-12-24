import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { unityHeaders } from "./unity-hosting.mjs";
import { games } from "../content/games.ts";
import { validateGames, canPlay } from "../content/registry.ts";

const headers = readFileSync("public/_headers", "utf8");
const game = {
  ...games[0],
  status: "Playable Demo",
  web: {
    verified: true,
    base: "/unity/ridge-runner/v1",
    loader: "game.loader.js",
    code: "game.wasm.br",
    framework: "game.framework.js.gz",
    data: "game.data",
  },
};
test("Unique stable IDs and no playable production entries without verified builds", () => {
  validateGames(games);
  assert.throws(() => validateGames([...games, games[0]]));
  assert.throws(() => validateGames([game, { ...game, id: 99 }]));
  assert(canPlay(game));
  assert(!canPlay({ ...game, status: "Planned" }));
  assert(!canPlay({ ...game, web: { ...game.web, verified: false } }));
  assert.equal(unityHeaders(headers, [{ ...game, published: false }]), headers);
});
test("Reject traversal, credentials and insecure build origins", () => {
  for (const base of [
    "//bad.test/v1",
    "http://bad.test/v1",
    "https://user:pass@bad.test/v1",
    "/unity/ridge-runner/../other/v1",
  ])
    assert.throws(() =>
      validateGames([{ ...game, web: { ...game.web, base } }]),
    );
  assert.throws(() =>
    validateGames([{ ...game, web: { ...game.web, loader: "../game.js" } }]),
  );
});
test("Scope file headers, caching, isolation and remote CSP", () => {
  const local = unityHeaders(headers, [game]);
  assert.match(local, /application\/wasm\n.*immutable\n  Content-Encoding: br/);
  assert.match(
    local,
    /application\/javascript\n.*immutable\n  Content-Encoding: gzip/,
  );
  assert.match(local, /application\/octet-stream/);
  assert(!local.includes("Cross-Origin-Opener-Policy"));
  const remote = unityHeaders(headers, [
    {
      ...game,
      web: { ...game.web, base: "https://cdn.example/game/v1", threads: true },
    },
  ]);
  assert(
    remote.includes(
      "/games/ridge-runner\n  Cross-Origin-Opener-Policy: same-origin",
    ),
  );
  assert(remote.includes("Cross-Origin-Embedder-Policy: require-corp"));
  assert.match(
    remote,
    /script-src [^;]*wasm-unsafe-eval[^;]*https:\/\/cdn.example/,
  );
  assert.match(remote, /connect-src [^;]*https:\/\/cdn.example/);
});

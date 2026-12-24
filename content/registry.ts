import type { GameItem } from "../src/@types/common.types";

export function canPlay(game: GameItem) {
  return (
    game.engine === "Unity" &&
    game.web?.verified === true &&
    ["Playable Demo", "Completed", "Released"].includes(game.status)
  );
}

export function validateGames(items: GameItem[]) {
  const ids = new Set<number>();
  const slugs = new Set<string>();
  for (const game of items) {
    const { id, slug, web } = game;
    if (
      !Number.isSafeInteger(id) ||
      id < 1 ||
      ids.has(id) ||
      !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug) ||
      slugs.has(slug)
    )
      throw new Error("Invalid or duplicate game ID or slug for " + slug);
    ids.add(id);
    slugs.add(slug);
    if (!web) continue;
    const base = new URL(web.base, "https://local.invalid");
    const local =
      web.base === base.pathname && web.base.startsWith("/unity/" + slug + "/");
    const remote =
      web.base === base.origin + base.pathname && base.protocol === "https:";
    const file = /^[\w-][\w.-]*$/;
    if (
      game.engine !== "Unity" ||
      (!local && !remote) ||
      !/^\/([\w-]+\/)+[\w-]+$/.test(base.pathname) ||
      ![web.loader, web.framework, web.data, web.code].every((name) =>
        file.test(name),
      ) ||
      !web.loader.endsWith(".js") ||
      !/\.js(\.gz|\.br)?$/.test(web.framework) ||
      !/\.wasm(\.gz|\.br)?$/.test(web.code) ||
      !/\.data(\.gz|\.br)?$/.test(web.data) ||
      (web.streamingAssets && !/^[\w-]+$/.test(web.streamingAssets))
    )
      throw new Error("Invalid Unity configuration for " + slug);
  }
  return items;
}

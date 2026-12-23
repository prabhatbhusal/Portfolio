import fs from "node:fs";
import path from "node:path";
import projects from "../../content/projects.json";
import games from "../../content/games.json";
import photos from "../../content/photos.json";
import { cache } from "react";

import type { GalleryItem, GameItem, WorkProject } from "@/@types/common.types";
import { validatePost } from "@/lib/blog/format";

/* the site is static: everything it shows is read from content/ at build
   time. edit those files and redeploy to change it */

const read = (file: string) =>
  JSON.parse(
    fs.readFileSync(path.join(process.cwd(), "content", file), "utf8"),
  );

function numbered<T extends { slug: string }>(items: T[]) {
  const seen = new Set<string>();
  return items.map((item, i) => {
    if (seen.has(item.slug) || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(item.slug))
      throw new Error("Invalid or duplicate slug " + item.slug);
    seen.add(item.slug);
    return { ...item, id: i + 1 };
  });
}
function gameItem(
  item: Omit<GameItem, "engine" | "mediaKind" | "status"> & {
    engine: string;
    mediaKind?: string;
    status: string;
  },
): GameItem {
  const { engine, mediaKind, status } = item;
  if (engine !== "Unity" && engine !== "Unreal Engine")
    throw new Error("Unknown engine " + engine);
  if (
    mediaKind !== undefined &&
    mediaKind !== "concept" &&
    mediaKind !== "gameplay"
  )
    throw new Error("Unknown media type");
  if (
    status !== "concept" &&
    status !== "prototype" &&
    status !== "in development" &&
    status !== "playable demo" &&
    status !== "released"
  )
    throw new Error("Unknown game status " + status);
  return {
    ...item,
    engine,
    mediaKind,
    status,
    ...(mediaKind !== "gameplay"
      ? { cover: undefined, shots: [], video: undefined }
      : {}),
  };
}

export const getAllPosts = cache(async () =>
  fs
    .readdirSync(path.join(process.cwd(), "content", "blog"))
    .filter((file) => file.endsWith(".json"))
    .map((file) => validatePost(read(`blog/${file}`)))
    .filter((post) => post.status === "published")
    .toSorted((a, b) => b.date.localeCompare(a.date)),
);

/* "archived": true keeps an entry's page at its url but takes it out of
   current lists and the sitemap. Drafts are never included in getAllPosts. */
export const getPosts = cache(async () =>
  (await getAllPosts()).filter((post) => !post.archived),
);

export const getAllProjects = cache(async () =>
  numbered<Omit<WorkProject, "id">>(projects),
);

export const getProjects = cache(async () =>
  (await getAllProjects()).filter((project) => !project.archived),
);

// 3d work lives in projects.json with the rest, and is listed under games too
export const getModels = cache(async () =>
  (await getProjects()).filter((project) => project.stack === "3D"),
);

export const getGames = cache(async () => numbered(games).map(gameItem));

export const getPhotos = cache(async () =>
  numbered<Omit<GalleryItem, "id">>(photos),
);

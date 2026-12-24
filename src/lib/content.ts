import fs from "node:fs";
import path from "node:path";
import projects from "../../content/projects.json";
import { validateGames, canPlay } from "../../content/registry";
import { games } from "../../content/games";
import photos from "../../content/photos.json";
import { cache } from "react";

import type {
  GalleryItem,
  GameShot,
  GameItem,
  WorkProject,
} from "@/@types/common.types";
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
function gameItem(item: GameItem): GameItem {
  if (!canPlay(item)) item = { ...item, web: undefined };
  if (item.status === "Planned") return item;
  const base = "/images/games/" + item.slug;
  const dir = path.join(process.cwd(), "public", base);
  const files = fs.existsSync(dir)
    ? fs
        .readdirSync(dir)
        .filter((file) =>
          /^(title|cover|screenshot-\d+)\.(avif|webp|png|jpe?g)$/i.test(file),
        )
        .sort((a, b) => a.localeCompare(b, "en", { numeric: true }))
    : [];
  const shot = (file: string, label: string): GameShot => ({
    src: base + "/" + file,
    alt: item.title + " " + label,
    width: 1600,
    height: 900,
  });
  function art(kind: string) {
    const file = files.find((f) => f.toLowerCase().startsWith(kind + "."));
    return file ? shot(file, kind + " artwork") : undefined;
  }
  return {
    ...item,
    titleImage: item.titleImage ?? art("title"),
    coverImage: item.coverImage ?? art("cover"),
    screenshots:
      item.screenshots ??
      files
        .filter((f) => /^screenshot/i.test(f))
        .map((f, i) => shot(f, "gameplay screenshot " + (i + 1))),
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

export const getGames = cache(async () =>
  validateGames(games)
    .filter((g) => g.published || process.env.NODE_ENV === "development")
    .map(gameItem),
);

export const getPhotos = cache(async () =>
  numbered<Omit<GalleryItem, "id">>(photos),
);

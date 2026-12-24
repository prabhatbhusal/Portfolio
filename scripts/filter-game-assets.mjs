// Next copies public wholesale. Keep only published game folders in out.
import { unityHeaders } from "./unity-hosting.mjs";
import {
  readFileSync,
  writeFileSync,
  existsSync,
  readdirSync,
  rmSync,
} from "node:fs";
import { games } from "../content/games.ts";
const allowed = new Set(
  games.filter((g) => g.published && g.status !== "Planned").map((g) => g.slug),
);
const root = "out/images/games";
for (const folder of readdirSync(root, { withFileTypes: true })) {
  if (!allowed.has(folder.name))
    rmSync(root + "/" + folder.name, { recursive: true, force: true });
}

if (existsSync("public/unity"))
  throw new Error("Stage Unity files outside public in unity-builds/unity");
writeFileSync(
  "out/_headers",
  unityHeaders(readFileSync("public/_headers", "utf8"), games, true),
);

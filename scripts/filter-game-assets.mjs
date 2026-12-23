// Next copies public wholesale. Keep only published game folders in out.
import { readdirSync, rmSync } from "node:fs";
import { games } from "../content/games.ts";
const allowed = new Set(games.filter((g) => g.published).map((g) => g.slug));
const root = "out/images/games";
for (const folder of readdirSync(root, { withFileTypes: true })) {
  if (!allowed.has(folder.name))
    rmSync(root + "/" + folder.name, { recursive: true, force: true });
}

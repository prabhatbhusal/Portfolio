import sharp from "sharp";
import { readdirSync, copyFileSync } from "node:fs";
const png = (file, width, dest) =>
  sharp(file, { density: 144 })
    .resize(width)
    .png({ compressionLevel: 9 })
    .toFile(dest);
await png("brand/og.svg", 1200, "brand/og.png");
copyFileSync("brand/og.png", "public/og.png");
for (const name of readdirSync("brand/logos", { recursive: true })) {
  if (name.endsWith(".svg"))
    await png(
      "brand/logos/" + name,
      2400,
      "brand/logos/" + name.replace(".svg", ".png"),
    );
}
for (const family of ["stacked", "monogram"])
  for (const theme of ["light", "dark", "adaptive"]) {
    const base = "brand/icons/" + family + "/" + theme + "/";
    for (const n of [16, 32, 48, 180, 192, 512]) {
      await png(
        base + (n < 100 ? "favicon" : "app") + ".svg",
        n,
        base +
          (n === 180
            ? "apple-touch-icon"
            : (n < 100 ? "favicon" : "android-chrome") + "-" + n + "x" + n) +
          ".png",
      );
      if (n >= 192)
        await png(
          base + "maskable.svg",
          n,
          base + "maskable-" + n + "x" + n + ".png",
        );
    }
  }

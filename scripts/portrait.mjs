import sharp from "sharp";
for (const width of [400, 800, 1200]) {
  await sharp("assets/main_prabhat.JPG")
    .rotate()
    .resize(width, width * 1.25, { position: "centre" })
    .webp({ quality: 86 })
    .toFile("public/gallery/prabhat-" + width + ".webp");
}

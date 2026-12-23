import { writeFile } from "node:fs/promises";
// One abstract mountain, sampled in polar coordinates. Height is constant per ring.
function point(r, a, plan = false) {
  const edge =
    1 +
    0.13 * Math.sin(3 * a + 2 * r) +
    0.08 * Math.sin(5 * a - r) +
    0.04 * Math.cos(9 * a + 3 * r);
  const x = 244 * r * edge * Math.cos(a) + 24 * Math.sin(5 * r);
  const y = 182 * r * edge * Math.sin(a);
  const z = 174 * Math.exp(-4 * r * r) + 34 * (1 - r);
  return [310 + x, (plan ? 213 : 266) + y * (plan ? 1 : 0.58) - (plan ? 0 : z)]
    .map(Math.round)
    .join(",");
}
function path(points) {
  return '<path d="M' + points.join(" ") + '"/>';
}
for (const type of ["plan", "contours", "mesh", "points"]) {
  const n = type === "points" ? 49 : type === "mesh" ? 26 : 34;
  let shapes = "";
  for (let i = 1; i <= n; i++) {
    const count =
      type === "points" ? Math.ceil((168 * i) / n) : type === "mesh" ? 54 : 150;
    const ring = Array.from({ length: count + 1 }, (_, j) =>
      point(i / n, (2 * Math.PI * j) / count, type === "plan"),
    );
    shapes +=
      type === "points"
        ? '<path d="M' + ring.slice(1).join("h0.1M") + 'h0.1"/>'
        : path(ring);
  }
  if (type === "mesh")
    for (let j = 0; j < 54; j++)
      shapes += path(
        Array.from({ length: n + 1 }, (_, i) =>
          point(i / n, (2 * Math.PI * j) / 54),
        ),
      );
  await writeFile(
    "public/gallery/" + type + ".svg",
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 620 430" fill="none" stroke="#345d55" stroke-width="' +
      (type === "points" ? 2.8 : 1.15) +
      '" stroke-linejoin="round" stroke-linecap="round">' +
      shapes +
      "</svg>",
  );
}

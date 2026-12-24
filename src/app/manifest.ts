import type { MetadataRoute } from "next";

import { author, siteDescription, siteName } from "@/lib/seo/site";

export const dynamic = "force-static";

const manifest = (): MetadataRoute.Manifest => ({
  name: `${siteName} — ${author.jobTitle}`,
  short_name: siteName,
  description: siteDescription,
  start_url: "/",
  display: "standalone",
  background_color: "#080808",
  theme_color: "#080808",
  icons: [
    { src: "/android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
    { src: "/android-chrome-512x512.png", sizes: "512x512", type: "image/png" },
    {
      src: "/maskable-192x192.png",
      sizes: "192x192",
      type: "image/png",
      purpose: "maskable",
    },
    {
      src: "/maskable-512x512.png",
      sizes: "512x512",
      type: "image/png",
      purpose: "maskable",
    },
  ],
});

export default manifest;

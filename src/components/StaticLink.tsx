import type { ComponentProps } from "react";

// Use the exported HTML directly. The segment URLs prefetched by Next 16.3.4
// do not match the files served from out/ by Cloudflare Pages.
export default function StaticLink(props: ComponentProps<"a">) {
  return <a {...props} />;
}

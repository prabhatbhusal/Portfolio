"use client";
import { Button } from "./ui/Button";
import { useState } from "react";
export default function Viewer({ url, title }: { url: string; title: string }) {
  const [open, set] = useState(false);
  return (
    <div>
      <Button variant="outline" aria-expanded={open} onClick={() => set(!open)}>
        {open ? "Close viewer" : "Load interactive 3D model"}
      </Button>
      {open && (
        <iframe
          className="viewer"
          title={title + " on Sketchfab"}
          loading="lazy"
          src={url}
          allowFullScreen
        />
      )}
    </div>
  );
}

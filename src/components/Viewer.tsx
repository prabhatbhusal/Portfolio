"use client";
import { useState } from "react";
export default function Viewer({ url, title }: { url: string; title: string }) {
  const [open, set] = useState(false);
  return (
    <div>
      <button
        className="btn outlinebtn"
        aria-expanded={open}
        onClick={() => set(!open)}
      >
        {open ? "Close viewer" : "Load interactive 3D model"}
      </button>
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

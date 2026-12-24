"use client";
import { Button } from "../ui/Button";
import { useState } from "react";
export default function CopyCode({ text }: { text: string }) {
  const [label, set] = useState("Copy code");
  return (
    <Button
      variant="text"
      type="button"
      aria-live="polite"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          set("Copied");
        } catch {
          set("Select code to copy");
        }
        setTimeout(() => set("Copy code"), 2400);
      }}
    >
      {label}
    </Button>
  );
}

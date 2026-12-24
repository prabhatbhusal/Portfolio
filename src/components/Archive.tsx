"use client";
import { Button } from "./ui/Button";
import { useState } from "react";
type Entry = { slug: string; categories: string[]; content: React.ReactNode };
export default function Archive({ items }: { items: Entry[] }) {
  const [active, select] = useState("All");
  const choices = ["All", ...new Set(items.flatMap((i) => i.categories))];
  const rows =
    active === "All"
      ? items
      : items.filter((i) => i.categories.includes(active));
  return (
    <div className="rail archive">
      <div className="filters" role="group" aria-label="Filter projects">
        {choices.map((c) => (
          <Button
            variant="tab"
            key={c}
            onClick={() => select(c)}
            aria-pressed={c === active}
          >
            {c}
          </Button>
        ))}
      </div>
      <div className="drawingLabel">
        <span>Project index</span>
        <span role="status">
          {rows.length} {rows.length === 1 ? "entry" : "entries"}
        </span>
      </div>
      {rows.map((i) => (
        <div key={i.slug}>{i.content}</div>
      ))}
    </div>
  );
}

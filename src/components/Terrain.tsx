"use client";
import { Button } from "./ui/Button";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
const views = { contours: "Contours", mesh: "Wireframe", points: "Points" };
export default function Terrain() {
  const [mode, setMode] = useState("contours");
  const annotations: Record<string, string> = {
    contours: "Lines connect equal elevations",
    mesh: "Edges connect surface vertices",
    points: "Points sample the terrain surface",
  };
  const interacted = useRef(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (
      !el ||
      !interacted.current ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    let stopped = false;
    let cancel: (() => void) | undefined;
    import("motion/mini").then(({ animate }) => {
      if (stopped) return;
      const animation = animate(
        el,
        {
          opacity: [0.35, 1],
          transform: ["translateY(5px)", "translateY(0px)"],
        },
        { duration: 0.34 },
      );
      cancel = () => animation.stop();
    });
    return () => {
      stopped = true;
      cancel?.();
    };
  }, [mode]);
  return (
    <figure className="terrain">
      <div className="terrainPlot">
        <span className="guides" aria-hidden="true" />
        <div ref={ref}>
          <Image
            src={"/gallery/" + mode + ".svg"}
            alt={
              "An abstract mountain represented as " +
              views[mode as keyof typeof views].toLowerCase()
            }
            width={620}
            height={430}
            loading="lazy"
          />
        </div>
      </div>
      <figcaption className="mono" aria-live="polite">
        <span className="drawingLabel">
          <span>Terrain study</span>
          <span>{views[mode as keyof typeof views]}</span>
        </span>
        {annotations[mode]}
      </figcaption>
      <div className="modes" role="group" aria-label="Terrain representation">
        {Object.entries(views).map(([k, label]) => (
          <Button
            variant="tab"
            key={k}
            onClick={() => {
              interacted.current = true;
              setMode(k);
            }}
            aria-pressed={mode === k}
          >
            {label}
          </Button>
        ))}
      </div>
    </figure>
  );
}

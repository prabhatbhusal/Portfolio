"use client";
import { Button } from "./ui/Button";
import Image from "next/image";
import { useRef, useState } from "react";
import { ArrowUpRight, Maximize2 } from "lucide-react";
import type { GameItem, GameShot } from "@/@types/common.types";
import Link from "./StaticLink";

export function GameCover({
  game,
  detail = false,
}: {
  game: GameItem;
  detail?: boolean;
}) {
  const art = detail
    ? (game.titleImage ?? game.coverImage)
    : (game.coverImage ?? game.titleImage);
  return (
    <figure className="gameCover" data-pattern={game.id % 4}>
      {art ? (
        <Image
          src={art.src}
          width={art.width}
          height={art.height}
          alt={art.alt}
          loading={detail ? "eager" : "lazy"}
        />
      ) : (
        <span aria-hidden="true">
          {game.title}
          <i>.</i>
        </span>
      )}
    </figure>
  );
}

export function GameGrid({
  items,
  filters = false,
}: {
  items: GameItem[];
  filters?: boolean;
}) {
  const [active, setActive] = useState("All");
  const match = (g: GameItem, key: string) =>
    key === "All" || key === g.dimension || key === g.projectType;
  const categories = ["All", "2D", "3D", "Independent", "GameDev.tv"].filter(
    (k) => items.some((g) => match(g, k)),
  );
  const visible = items.filter((g) => match(g, active));
  return (
    <>
      {filters &&
        categories.length > 1 &&
        items.some((g) => g.dimension || g.projectType !== "Independent") && (
          <div className="filters" role="group" aria-label="Game category">
            {categories.map((k) => (
              <Button
                variant="tab"
                key={k}
                aria-pressed={active === k}
                onClick={() => setActive(k)}
              >
                {k === "All"
                  ? "All Games"
                  : k === "GameDev.tv"
                    ? "Coursework"
                    : k}
              </Button>
            ))}
            <span className="gameCount mono" role="status">
              {visible.length} games
            </span>
          </div>
        )}
      <div className="games">
        {visible.map((g) => (
          <Link className="game" key={g.slug} href={"/games/" + g.slug}>
            <GameCover game={g} />
            <div className="meta">
              {[g.projectType, g.dimension, g.engine]
                .filter(Boolean)
                .join(" · ")}
            </div>
            {filters ? <h2>{g.title}</h2> : <h3>{g.title}</h3>}
            {g.status !== "Planned" && <p>{g.description}</p>}
            <small>
              {[
                g.genre,
                g.status === "Prototype"
                  ? "Prototype in development"
                  : g.status,
                ...(g.platforms ?? []),
              ]
                .filter(Boolean)
                .join(" · ")}
            </small>
            <span className="accent">
              View project <ArrowUpRight size={16} />
            </span>
          </Link>
        ))}
      </div>
    </>
  );
}

export function Screenshots({ images }: { images: GameShot[] }) {
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const start = useRef<number | null>(null);
  const current = images[index];
  function move(step: number) {
    setIndex((i) => (i + step + images.length) % images.length);
  }
  const controls = images.length > 1 && (
    <div className="modes">
      <Button variant="tab" onClick={() => move(-1)}>
        Previous
      </Button>
      <span aria-live="polite">
        {index + 1} / {images.length}
      </span>
      <Button variant="tab" onClick={() => move(1)}>
        Next
      </Button>
    </div>
  );
  const preview = (
    <Image
      key={current.src}
      className="largeShot"
      src={current.src}
      width={current.width}
      height={current.height}
      alt={current.alt}
      loading="lazy"
    />
  );
  return (
    <section
      className="screens"
      aria-label="Gameplay screenshots"
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
          e.preventDefault();
          move(e.key === "ArrowLeft" ? -1 : 1);
        }
      }}
      onTouchStart={(e) => {
        start.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (start.current !== null) {
          const dx = e.changedTouches[0].clientX - start.current;
          if (Math.abs(dx) > 48) move(dx < 0 ? 1 : -1);
        }
        start.current = null;
      }}
    >
      <Button
        variant="media"
        className="expandShot"
        onClick={() => dialog.current?.showModal()}
        aria-label={"Enlarge " + current.alt}
      >
        {preview}
        <Maximize2 />
      </Button>
      {current.caption && <p>{current.caption}</p>}
      {controls}
      {images.length > 1 && (
        <div className="thumbs">
          {images.map((shot, i) => (
            <Button
              variant="media"
              key={shot.src}
              aria-pressed={index === i}
              onClick={() => setIndex(i)}
            >
              <Image
                src={shot.src}
                width={144}
                height={81}
                loading="lazy"
                alt={shot.alt}
              />
            </Button>
          ))}
        </div>
      )}
      <dialog ref={dialog} aria-label="Fullscreen gameplay">
        <Button variant="secondary" onClick={() => dialog.current?.close()}>
          Close
        </Button>
        {preview}
        {controls}
      </dialog>
    </section>
  );
}

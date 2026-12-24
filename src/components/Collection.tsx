import { ButtonLink } from "./ui/Button";
import Link from "@/components/StaticLink";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { WorkProject, GameShot } from "@/@types/common.types";
import { formatDate, readingTime, type BlogPost } from "@/lib/blog/format";
export function Section({
  title,
  href,
  label,
  children,
  id,
}: {
  title: string;
  href?: string;
  label?: string;
  children: React.ReactNode;
  id?: string;
}) {
  return (
    <section className="band" id={id}>
      <div className="rail">
        <div className="heading">
          <h2>{title}</h2>
          {href && (
            <ButtonLink variant="text" className="accent" href={href}>
              {label} <ArrowRight size={17} />
            </ButtonLink>
          )}
        </div>
        {children}
      </div>
    </section>
  );
}
export function Head({
  title,
  children,
}: {
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="rail head">
      <h1>{title}</h1>
      {children}
    </div>
  );
}
export function Shot({
  image,
  eager = false,
}: {
  image: GameShot;
  eager?: boolean;
}) {
  return (
    <figure>
      <Image
        src={image.src}
        loading={eager ? "eager" : "lazy"}
        width={image.width}
        height={image.height}
        alt={image.alt}
      />
      {image.caption && <figcaption>{image.caption}</figcaption>}
    </figure>
  );
}
export function Links({
  items,
  context,
}: {
  items: Record<string, string | null | undefined>;
  context?: string;
}) {
  return (
    <div className="actions">
      {Object.entries(items).map(([name, url]) =>
        url && /^(https:\/\/|\/(?!\/))/.test(url) ? (
          <ButtonLink
            variant="text"
            key={name}
            className="accent"
            href={url}
            aria-label={context ? name + " for " + context : undefined}
          >
            {name}
            <ArrowUpRight size={16} />
          </ButtonLink>
        ) : null,
      )}
    </div>
  );
}
export function Projects({
  items,
  showcase = false,
}: {
  items: WorkProject[];
  showcase?: boolean;
}) {
  return (
    <div className={showcase ? "grid2 portfolio showcase" : "grid2 portfolio"}>
      {items.map((p, index) => (
        <article key={p.slug}>
          {p.cover && (
            <Link
              href={"/work/" + p.slug}
              className="card"
              aria-label={p.title}
              tabIndex={-1}
            >
              <Shot image={p.cover} />
            </Link>
          )}
          <div className="copy">
            <div className="meta">
              {p.sector} · {p.status}
            </div>
            <h3>
              <Link href={"/work/" + p.slug}>
                {p.title} <ArrowUpRight size={21} />
              </Link>
            </h3>
            <p>{p.description}</p>
            {showcase && index === 0 && <p>{p.role}</p>}
            <small>{p.skills.slice(0, 4).join(" · ")}</small>
            <Links
              context={p.title}
              items={{
                "Case study": "/work/" + p.slug,
                [p.stack === "3D" ? "Sketchfab" : "Live site"]: p.live,
                Source: p.github,
              }}
            />
          </div>
        </article>
      ))}
    </div>
  );
}
export function Writing({ posts }: { posts: BlogPost[] }) {
  return posts.map((p) => (
    <Link key={p.slug} href={"/blog/" + p.slug} className="writing">
      {p.cover && (
        <Image
          src={p.cover.src}
          width={p.cover.w || 640}
          height={p.cover.h || 360}
          alt={p.cover.alt}
        />
      )}
      <div>
        <div className="meta">
          {p.category} · {formatDate(p.date)} · {readingTime(p)}
        </div>
        <h3>{p.title} ↗</h3>
        <p>{p.excerpt}</p>
      </div>
    </Link>
  ));
}

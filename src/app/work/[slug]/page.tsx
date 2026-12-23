import { notFound } from "next/navigation";
import Link from "@/components/StaticLink";
import { getAllProjects } from "@/lib/content";
import { pageMetadata } from "@/lib/seo/metadata";
import { breadcrumbSchema, projectSchema } from "@/lib/seo/schema";
import JsonLd from "@/components/seo/JsonLd";
import { Shot, Links } from "@/components/Collection";
import Viewer from "@/components/Viewer";
type Props = { params: Promise<{ slug: string }> };
export async function generateStaticParams() {
  return (await getAllProjects()).map(({ slug }) => ({ slug }));
}
async function entry({ params }: Props) {
  const { slug } = await params;
  const p = (await getAllProjects()).find((x) => x.slug === slug);
  if (!p) notFound();
  return p;
}
export async function generateMetadata(props: Props) {
  const p = await entry(props);
  return {
    ...pageMetadata({
      title: p.title,
      description: p.description,
      path: "/work/" + p.slug,
      image: p.cover ? { ...p.cover, url: p.cover.src } : undefined,
    }),
    ...(p.archived ? { robots: { index: false } } : {}),
  };
}
export default async function Detail(props: Props) {
  const p = await entry(props);
  const entries = await getAllProjects();
  const index = entries.findIndex((item) => item.slug === p.slug);
  return (
    <main className="rail detail">
      <JsonLd data={projectSchema(p)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Projects", path: "/work" },
          { name: p.title, path: "/work/" + p.slug },
        ])}
      />
      <Link className="accent" href="/work">
        ← All projects
      </Link>
      <div className="meta">
        {[p.sector, p.year, p.status].filter(Boolean).join(" · ")}
      </div>
      <h1>{p.title}</h1>
      <p className="lead">{p.description}</p>
      <Links
        items={{
          "Visit project": p.live,
          Source: p.github,
          ArtStation: p.artstation,
        }}
      />
      {p.cover && <Shot image={p.cover} eager />}
      {p.embed && <Viewer url={p.embed} title={p.title} />}
      {p.architecture && (
        <figure className="architecture">
          <figcaption className="drawingLabel">
            <span>System overview</span>
            <span>{p.title}</span>
          </figcaption>
          <ol>
            {p.architecture.map((node) => (
              <li key={node.title}>
                <strong>{node.title}</strong>
                <p>{node.detail}</p>
              </li>
            ))}
          </ol>
        </figure>
      )}
      <div className="story">
        {[
          ["Objective", p.objective],
          ["My role", p.role],
          ["Technologies", p.skills.join(" · ")],
          ["Approach", p.approach],
          ["Performance", p.performance],
          ["Technical challenge", p.challenge],
          ["Solution and trade-offs", p.solution],
          ["Results", p.result],
          ["Lessons learned", p.lessons],
          ["Future improvements", p.future],
        ].map(
          ([name, value]) =>
            value && (
              <section key={name}>
                <h2>{name}</h2>
                <p>{value}</p>
              </section>
            ),
        )}
        {p.highlights?.length ? (
          <section>
            <h2>Development details</h2>
            <ul>
              {p.highlights.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </section>
        ) : null}
      </div>
      {p.shots?.map((image) => (
        <Shot key={image.src} image={image} />
      ))}
      {p.video && (
        <video
          aria-label={p.title + " demonstration"}
          controls
          preload="none"
          src={p.video}
        >
          {p.captions && (
            <track kind="captions" srcLang="en" src={p.captions} />
          )}
        </video>
      )}
      {entries.length > 1 && (
        <nav className="neighbors" aria-label="More work">
          {[-1, 1].map((offset) => {
            const sibling =
              entries[(index + offset + entries.length) % entries.length];
            return (
              <Link key={offset} href={"/work/" + sibling.slug}>
                <small>{offset < 0 ? "Previous" : "Next"}</small>
                {sibling.title}
              </Link>
            );
          })}
        </nav>
      )}
    </main>
  );
}

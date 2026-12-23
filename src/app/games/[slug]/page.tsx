import { notFound } from "next/navigation";
import Link from "@/components/StaticLink";
import { getGames } from "@/lib/content";
import { pageMetadata } from "@/lib/seo/metadata";
import { breadcrumbSchema, videoGameSchema } from "@/lib/seo/schema";
import JsonLd from "@/components/seo/JsonLd";
import { Shot, Links } from "@/components/Collection";

type Props = { params: Promise<{ slug: string }> };
export async function generateStaticParams() {
  return (await getGames()).map(({ slug }) => ({ slug }));
}
async function entry({ params }: Props) {
  const { slug } = await params;
  const p = (await getGames()).find((x) => x.slug === slug);
  if (!p) notFound();
  return p;
}
export async function generateMetadata(props: Props) {
  const p = await entry(props);
  return {
    ...pageMetadata({
      title: p.title,
      description: p.description,
      path: "/games/" + p.slug,
      image: p.cover ? { ...p.cover, url: p.cover.src } : undefined,
    }),
  };
}
export default async function Detail(props: Props) {
  const p = await entry(props);
  const entries = await getGames();
  const index = entries.findIndex((item) => item.slug === p.slug);
  return (
    <main className="rail detail">
      <JsonLd data={videoGameSchema(p)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Games", path: "/games" },
          { name: p.title, path: "/games/" + p.slug },
        ])}
      />
      <Link className="accent" href="/games">
        ← All games
      </Link>
      <div className="meta">
        {[p.genre, p.engine, ...p.platforms, p.year, p.status]
          .filter(Boolean)
          .join(" · ")}
      </div>
      <h1>{p.title}</h1>
      <p className="lead">{p.description}</p>
      <Links
        items={{
          Download: p.download,
          "itch.io": p.itch,
          Steam: p.steam,
          Source: p.source,
        }}
      />
      {p.cover && <Shot image={p.cover} eager />}

      <div className="story">
        {[
          ["My role", p.role],
          ["Tools", p.tech.join(" · ")],
          ["Development notes", p.notes],
        ].map(
          ([name, value]) =>
            value && (
              <section key={name}>
                <h2>{name}</h2>
                <p>{value}</p>
              </section>
            ),
        )}
        {p.features?.length ? (
          <section>
            <h2>Technical features</h2>
            <ul>
              {p.features.map((x) => (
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
        <nav className="neighbors" aria-label="More games">
          {[-1, 1].map((offset) => {
            const sibling =
              entries[(index + offset + entries.length) % entries.length];
            return (
              <Link key={offset} href={"/games/" + sibling.slug}>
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

import { notFound } from "next/navigation";
import Link from "@/components/StaticLink";
import { getGames } from "@/lib/content";
import { pageMetadata } from "@/lib/seo/metadata";
import { breadcrumbSchema, videoGameSchema } from "@/lib/seo/schema";
import JsonLd from "@/components/seo/JsonLd";
import { GameCover, Screenshots } from "@/components/Games";
import UnityPlayer from "@/components/UnityPlayer";
import { Links } from "@/components/Collection";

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
  const art = p.titleImage ?? p.coverImage;
  return {
    ...(!p.published && { robots: { index: false, follow: false } }),
    ...pageMetadata({
      title: p.title,
      description: p.description,
      path: "/games/" + p.slug,
      image: art ? { ...art, url: art.src } : undefined,
    }),
  };
}
export default async function Detail(props: Props) {
  const p = await entry(props);
  const entries = await getGames();
  const index = entries.findIndex((item) => item.slug === p.slug);
  return (
    <main className="rail detail">
      {p.published && p.projectType === "Independent" && (
        <JsonLd
          data={videoGameSchema({ ...p, cover: p.titleImage ?? p.coverImage })}
        />
      )}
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
        {[
          p.projectType,
          p.dimension,
          p.genre,
          [p.engine, p.unityVersion].filter(Boolean).join(" "),
          p.programmingLanguage,
          ...(p.platforms ?? []),
          p.releaseDate,
          p.status === "Prototype" ? "Prototype in development" : p.status,
        ]
          .filter(Boolean)
          .join(" · ")}
      </div>
      <h1>{p.title}</h1>
      <p className="lead">{p.description}</p>
      <Links
        items={{
          "Download for Windows": p.windowsUrl,
          Download: p.downloadUrl,
          "itch.io": p.itchUrl,
          Steam: p.steamUrl,
          Source: p.githubUrl,
        }}
      />
      {p.web ? (
        <UnityPlayer
          title={p.title}
          build={p.web}
          poster={p.titleImage ?? p.coverImage}
        />
      ) : (
        <GameCover game={p} detail />
      )}

      <div className="story">
        {[
          ["My role", p.role],
          ["Technical breakdown", p.technicalBreakdown],
          ["Technologies", p.technologies?.join(", ")],
          ["Technical challenges", p.technicalChallenges],
          ["Lessons learned", p.lessonsLearned],
          ["My improvements", p.personalContributions],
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
        {!!p.controls?.length && (
          <section>
            <h2>Controls</h2>
            <ul>
              {p.controls.map(({ input, action }) => (
                <li key={input}>
                  <kbd>{input}</kbd> {action}
                </li>
              ))}
            </ul>
          </section>
        )}
        {p.mechanics?.length ? (
          <section>
            <h2>Mechanics</h2>
            <ul>
              {!!p.controls?.length && (
                <section>
                  <h2>Controls</h2>
                  <ul>
                    {p.controls.map(({ input, action }) => (
                      <li key={input}>
                        <kbd>{input}</kbd> {action}
                      </li>
                    ))}
                  </ul>
                </section>
              )}
              {p.mechanics.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </section>
        ) : null}
      </div>
      {p.developmentLogs?.map((log) => (
        <Link className="accent" key={log.href} href={log.href}>
          {log.title}
        </Link>
      ))}
      {!!p.screenshots?.length && <Screenshots images={p.screenshots} />}
      {p.gameplayVideo && (
        <video
          aria-label={p.title + " demonstration"}
          controls
          preload="none"
          src={p.gameplayVideo}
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

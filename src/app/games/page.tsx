import { Head, Section, Shot, Projects } from "@/components/Collection";
import Link from "@/components/StaticLink";
import { getGames, getModels } from "@/lib/content";
import { pageMetadata } from "@/lib/seo/metadata";
export const metadata = pageMetadata({
  title: "Games",
  description:
    "Explore my Unity and Unreal Engine projects, development notes and Blender assets.",
  path: "/games",
});
export default async function Games() {
  return (
    <main>
      <Head title="Games">
        <p>
          Independent projects in Unity and Unreal Engine. I’m exploring
          movement, atmosphere and level design for PC games.
        </p>
      </Head>
      <div className="rail grid2 gallery">
        {(await getGames()).map((g) => (
          <Link key={g.slug} className="card" href={"/games/" + g.slug}>
            <Shot image={g.cover} />
            <div className="meta">
              {g.engine} · {g.status}{" "}
              {g.mediaKind === "concept" && "· Concept art"}
            </div>
            <h2>{g.title} ↗</h2>
            <p>{g.tagline}</p>
          </Link>
        ))}
      </div>
      <Section title="3D modelling">
        <Projects items={await getModels()} />
      </Section>
    </main>
  );
}

import { Section, Shot, Projects } from "@/components/Collection";
import Link from "@/components/StaticLink";
import { getGames, getModels } from "@/lib/content";
import { pageMetadata } from "@/lib/seo/metadata";
import { ArrowUpRight } from "lucide-react";
export const metadata = pageMetadata({
  title: "Games",
  path: "/games",
  description:
    "My independent PC game projects, Unity and Unreal Engine development notes and Blender models.",
});
export default async function Games() {
  return (
    <main>
      <div className="gameIntro">
        <div className="rail">
          <h1>Games</h1>
          <p>
            Experiments in movement, atmosphere and level design. I’m exploring
            how terrain and architecture can guide players through a space.
          </p>
        </div>
      </div>
      <div className="rail games">
        {(await getGames()).map((g) => (
          <Link className="game" key={g.slug} href={"/games/" + g.slug}>
            {g.cover && <Shot image={g.cover} />}
            <div className="meta">
              {g.engine} · {g.status}
            </div>
            <h2>
              {g.title} <ArrowUpRight />
            </h2>
            <p>{g.description}</p>
            <small>
              {g.genre} · {g.platforms.join(", ")}
            </small>
          </Link>
        ))}
      </div>
      <Section title="3D modelling">
        <Projects items={await getModels()} />
      </Section>
    </main>
  );
}

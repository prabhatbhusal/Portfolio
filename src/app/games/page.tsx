import { Section, Projects } from "@/components/Collection";
import { GameGrid } from "@/components/Games";
import { getGames, getModels } from "@/lib/content";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata = pageMetadata({
  title: "Games",
  path: "/games",
  description:
    "Game development in Unity and Unreal Engine, independent PC projects and Blender models.",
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
      <div className="rail gameArchive">
        <GameGrid items={await getGames()} filters />
      </div>
      <Section title="3D modelling">
        <Projects items={await getModels()} />
      </Section>
    </main>
  );
}

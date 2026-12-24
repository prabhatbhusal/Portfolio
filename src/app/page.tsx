import { Intro, Capabilities, Experience } from "@/components/Profile";
import { Projects, Section, Writing } from "@/components/Collection";
import { GameGrid } from "@/components/Games";
import { getGames, getProjects, getPosts } from "@/lib/content";
export default async function Home() {
  const featured = (await getGames())
    .filter(
      (g) =>
        g.featured ||
        (g.projectType === "Independent" && g.status !== "Planned"),
    )
    .sort((a, b) => Number(b.featured) - Number(a.featured))
    .slice(0, 3);
  const [projects, posts] = await Promise.all([getProjects(), getPosts()]);
  return (
    <main>
      <Intro />
      <Section
        title="Selected work"
        id="work"
        href="/work"
        label="View all projects"
      >
        <Projects items={projects.filter((p) => p.featured)} showcase />
      </Section>
      {featured.length > 0 && (
        <Section title="Selected games" href="/games" label="All games">
          <GameGrid items={featured} />
        </Section>
      )}
      <Section title="Capabilities">
        <Capabilities />
      </Section>
      <Section
        title="Experience & background"
        id="about"
        href="/about"
        label="About me"
      >
        <Experience brief />
      </Section>
      {posts.length > 0 && (
        <Section title="Selected writing" href="/blog" label="All writing">
          <Writing posts={posts.slice(0, 3)} />
        </Section>
      )}
    </main>
  );
}

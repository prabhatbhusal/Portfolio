import { Intro, Capabilities, Experience } from "@/components/Profile";
import { Projects, Section, Writing } from "@/components/Collection";
import { getProjects, getPosts } from "@/lib/content";
export default async function Home() {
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
      <Section title="Capabilities" href="/games" label="Explore games">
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

import { Intro, Capabilities, Experience, Reach } from "@/components/Profile";
import { Projects, Section, Writing } from "@/components/Collection";
import { getProjects, getPosts } from "@/lib/content";
export default async function Home() {
  const [projects, posts] = await Promise.all([getProjects(), getPosts()]);
  return (
    <main>
      <Intro />
      <Section title="Featured projects" href="/work" label="View all projects">
        <Projects items={projects.filter((p) => p.featured).slice(0, 6)} />
      </Section>
      <Section title="What I build" href="/games" label="Explore games">
        <Capabilities />
      </Section>
      <Section title="Experience" href="/about" label="About me" id="about">
        <Experience />
      </Section>
      {posts.length > 0 && (
        <Section title="Recent writing" href="/blog" label="All articles">
          <Writing posts={posts.slice(0, 3)} />
        </Section>
      )}
      <Section
        title="Get in touch"
        href="/contact"
        label="Send a message"
        id="contact"
      >
        <Reach />
      </Section>
    </main>
  );
}

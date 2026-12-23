import { Head, Section, Writing } from "@/components/Collection";
import { getAllPosts, getPosts } from "@/lib/content";
import { pageMetadata } from "@/lib/seo/metadata";
export const metadata = pageMetadata({
  title: "Writing",
  description:
    "Technical writing and project notes on software, game development and geomatics.",
  path: "/blog",
});
export default async function Blog() {
  const archive = (await getAllPosts()).filter((post) => post.archived);
  return (
    <main>
      <Head title="Writing">
        <p>Notes from development, fieldwork and research.</p>
      </Head>
      <Section title="Latest articles">
        <Writing posts={await getPosts()} />
      </Section>
      {archive.length > 0 && (
        <Section title="Archive">
          <Writing posts={archive} />
        </Section>
      )}
    </main>
  );
}

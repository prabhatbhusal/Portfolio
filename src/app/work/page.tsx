import Link from "@/components/StaticLink";
import { Head, Projects, Section } from "@/components/Collection";
import { getAllProjects, getProjects } from "@/lib/content";
import { slugify } from "@/lib/blog/format";
import { pageMetadata } from "@/lib/seo/metadata";
export const metadata = pageMetadata({
  title: "Projects",
  description:
    "Full-stack software, GIS, reality capture, research and Blender projects by Prabhat Bhusal.",
  path: "/work",
});
export default async function Work() {
  const all = await getProjects();
  const archive = (await getAllProjects()).filter((p) => p.archived);
  const categories = Array.from(new Set(all.flatMap((p) => p.categories)));
  return (
    <main>
      <Head title="Projects">
        <nav className="actions" aria-label="Project categories">
          {categories.map((c) => (
            <a className="accent" key={c} href={"#" + slugify(c)}>
              {c}
            </a>
          ))}
          <Link className="accent" href="/games">
            Games ↗
          </Link>
        </nav>
      </Head>
      {categories.map((c) => (
        <Section title={c} key={c} id={slugify(c)}>
          {c === "Reality capture & GIS" && (
            <p className="lead">
              From phone LiDAR to interactive digital twins, geomatics connects
              the measurements I collect to the places people explore on screen.
            </p>
          )}
          <Projects items={all.filter((p) => p.categories[0] === c)} />
          <div className="actions">
            {all
              .filter((p) => p.categories.slice(1).includes(c))
              .map((p) => (
                <Link key={p.slug} className="accent" href={"/work/" + p.slug}>
                  {p.title} ↗
                </Link>
              ))}
          </div>
        </Section>
      ))}
      {archive.length > 0 && (
        <Section title="Archive">
          <Projects items={archive} />
        </Section>
      )}
    </main>
  );
}

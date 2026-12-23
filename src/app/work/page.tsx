import { Head, Shot } from "@/components/Collection";
import Archive from "@/components/Archive";
import Link from "@/components/StaticLink";
import { getGames, getProjects } from "@/lib/content";
import { pageMetadata } from "@/lib/seo/metadata";
import { ArrowUpRight } from "lucide-react";
export const metadata = pageMetadata({
  title: "Work",
  path: "/work",
  description:
    "Full-stack software, games, 3D modelling, spatial applications and research by Prabhat Bhusal.",
});
export default async function Work() {
  const [projects, games] = await Promise.all([getProjects(), getGames()]);
  const entries = [...projects, ...games.filter((g) => g.published)].map(
    (p) => {
      const game = "engine" in p;
      const cover = game ? (p.coverImage ?? p.titleImage) : p.cover;
      const categories = game
        ? ["Games & VR"]
        : p.categories.map((c) =>
            c === "Reality capture & GIS" ? "Geospatial" : c,
          );
      return {
        slug: p.slug,
        categories,
        content: (
          <Link
            className="indexRow"
            href={(game ? "/games/" : "/work/") + p.slug}
          >
            <div>
              <div className="meta">
                {[
                  game ? p.engine : p.sector,
                  game ? p.releaseDate : p.year,
                  p.status === "Unconfirmed" ? null : p.status,
                ]
                  .filter(Boolean)
                  .join(" · ")}
              </div>
              <h2>{p.title}</h2>
              <p>{p.description}</p>
              <small>
                {(game ? [p.engine, p.programmingLanguage] : p.skills)
                  .slice(0, 5)
                  .join(" · ")}
              </small>
            </div>
            {cover && <Shot image={cover} />}
            <ArrowUpRight aria-hidden="true" />
          </Link>
        ),
      };
    },
  );
  return (
    <main>
      <Head title="Work" />
      <Archive items={entries} />
    </main>
  );
}

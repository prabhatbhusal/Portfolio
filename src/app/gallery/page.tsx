import { Head, Shot } from "@/components/Collection";
import { getPhotos } from "@/lib/content";
import { pageMetadata } from "@/lib/seo/metadata";
export const metadata = pageMetadata({
  title: "Gallery",
  description: "Photographs from Nepal and 3D renders in Blender.",
  path: "/gallery",
});
export default async function Gallery() {
  return (
    <main>
      <Head title="Gallery" />
      <div className="rail grid2 gallery">
        {(await getPhotos()).map((p) => (
          <Shot
            key={p.slug}
            image={{
              ...p.image,
              caption: [p.title, p.location, p.date].join(" · "),
            }}
          />
        ))}
      </div>
    </main>
  );
}

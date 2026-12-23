import { Head, Section } from "@/components/Collection";
import { Capabilities } from "@/components/Profile";
import { pageMetadata } from "@/lib/seo/metadata";
export const metadata = pageMetadata({
  title: "Skills",
  description:
    "Development tools and skills across web, games, real-time 3D and geomatics.",
  path: "/skills",
});
export default function Skills() {
  return (
    <main>
      <Head title="Skills" />
      <Section title="Practice and tools" href="/work" label="See projects">
        <Capabilities />
      </Section>
    </main>
  );
}

import { Portrait, CV, Experience, Capabilities } from "@/components/Profile";
import { Section } from "@/components/Collection";
import { education, certifications } from "@/lib/profile";
import { pageMetadata } from "@/lib/seo/metadata";
export const metadata = pageMetadata({
  title: "About",
  path: "/about",
  description:
    "My background in geomatics engineering at Kathmandu University, web development, game design and spatial computing.",
  type: "profile",
});
export default function About() {
  return (
    <main>
      <div className="rail about">
        <Portrait />
        <div>
          <h1>About me</h1>
          <p>
            I’m Prabhat, a developer based in Kathmandu, Nepal. I completed my
            bachelor’s degree in Geomatics Engineering at Kathmandu University.
          </p>
          <p>
            In my thesis I used LiDAR to study road surfaces. At RCAAS
            Technology, I work on a different question about the same kind of
            data. How can someone explore a place from their browser?
          </p>
          <p>
            Outside work, I model wooden props in Blender and experiment with
            terrain in Unity. I am learning how a slope or a change in lighting
            can guide players through a level in PC and VR games.
          </p>
          <CV />
        </div>
      </div>
      <Section title="Education and research">
        <h3>{education.degree}</h3>
        <p>
          {education.school} · {education.dates}
        </p>
        <p>
          Published research on spatial optimization and road condition
          monitoring. My coursework included GIS, drone surveying, machine
          learning and LiDAR.
        </p>
        <p>Udemy certificates include {certifications.join(" and ")}.</p>
      </Section>
      <Section title="Experience">
        <Experience />
      </Section>
      <Section title="Technical interests">
        <Capabilities />
      </Section>
    </main>
  );
}

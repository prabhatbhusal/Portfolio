import Link from "@/components/StaticLink";
import Image from "next/image";
import {
  MapPin,
  ArrowRight,
  Download,
  Mail,
  CodeXml,
  Gamepad2,
  Box,
  Map,
} from "lucide-react";
import { FaGithub, FaLinkedin, FaArtstation } from "react-icons/fa";
import { SiSketchfab } from "react-icons/si";
import { author } from "@/lib/seo/site";
import { resume, experience, capabilities } from "@/lib/profile";
export function Social() {
  return (
    <div className="social">
      {[FaGithub, FaLinkedin, SiSketchfab, FaArtstation, Mail].map(
        (Icon, i) => (
          <a
            key={i}
            aria-label={
              [
                "GitHub",
                "LinkedIn",
                "Sketchfab",
                "ArtStation",
                "Email Prabhat",
              ][i]
            }
            href={author.sameAs[i] ?? "mailto:" + author.email}
          >
            <Icon aria-hidden="true" size={21} />
          </a>
        ),
      )}
    </div>
  );
}
export function CV() {
  return (
    <a className="btn outlinebtn" href={resume} download>
      <Download size={17} />
      Download CV
    </a>
  );
}
export function Portrait() {
  return (
    <div className="portrait">
      <Image
        src="/gallery/prabhat.webp"
        width={460}
        height={460}
        loading="eager"
        fetchPriority="high"
        alt="Portrait of Prabhat Bhusal wearing a charcoal blazer"
      />
    </div>
  );
}
export function Intro() {
  return (
    <section className="hero rail">
      <div className="intro">
        <div className="location">
          <MapPin size={16} />
          {author.location}
        </div>
        <h1>Prabhat Bhusal.</h1>
        <p className="role">
          <Link href="/work">Full-stack developer</Link>
          <br />
          <span>
            <Link href="/games">&amp; game/VR developer.</Link>
          </span>
        </p>
        <p className="summary">
          I build web applications, immersive experiences and geospatial tools.
          I hold a bachelor’s degree in Geomatics Engineering from Kathmandu
          University.
        </p>
        <div className="actions">
          <Link href="/work" className="btn primary">
            View Projects <ArrowRight size={18} />
          </Link>
          <CV />
        </div>
        <Social />
      </div>
      <Portrait />
    </section>
  );
}
export function Capabilities() {
  return (
    <div className="grid2">
      {capabilities.map(({ title, text, tools }, i) => {
        const Icon = [CodeXml, Gamepad2, Box, Map][i];
        return (
          <div className="ability" key={title}>
            <Icon />
            <div>
              <h3>{title}</h3>
              <p>{text}</p>
              <small>{tools}</small>
            </div>
          </div>
        );
      })}
    </div>
  );
}
export function Experience() {
  return (
    <>
      {experience.map((e) => (
        <div className="job" key={e.company}>
          <div>
            <h3>{e.company}</h3>
            <small>{e.dates}</small>
          </div>
          <div>
            <strong>{e.role}</strong>
            <p>{e.work}</p>
          </div>
        </div>
      ))}
      <p className="aside">
        Alongside freelance work, my independent projects include{" "}
        <Link href="/work/url-shortener">a URL shortener</Link>,{" "}
        <Link href="/games">game prototypes</Link> and{" "}
        <Link href="/work#3d-modelling">Blender props</Link>.
      </p>
    </>
  );
}
export function Reach() {
  return (
    <>
      <a className="accent" href={"mailto:" + author.email}>
        {author.email}
      </a>
      <Social />
    </>
  );
}

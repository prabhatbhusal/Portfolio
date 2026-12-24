import {
  ArrowDown,
  ArrowUpRight,
  Download,
  Gamepad2,
  MapPin,
  Mail,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { author } from "@/lib/seo/site";
import { resume, capabilities, experience, education } from "@/lib/profile";
import { ButtonLink } from "./ui/Button";
import Terrain from "./Terrain";
export function CV() {
  return (
    <ButtonLink href={resume} download>
      <Download size={17} />
      Download CV
    </ButtonLink>
  );
}
export function Portrait() {
  return (
    <div className="portrait">
      <div className="portraitPrint">
        {/* Static export uses pre-generated sources instead of an image server. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          width="800"
          height="1000"
          fetchPriority="high"
          loading="eager"
          src="/gallery/prabhat-800.webp"
          srcSet="/gallery/prabhat-400.webp 400w, /gallery/prabhat-800.webp 800w, /gallery/prabhat-1200.webp 1200w"
          sizes="(max-width: 720px) 88vw, (max-width: 1200px) 42vw, 520px"
          alt="Prabhat Bhusal wearing sunglasses and a black jacket"
        />
      </div>
    </div>
  );
}
export function Intro() {
  return (
    <section className="rail hero">
      <div className="intro">
        <div className="location">
          <MapPin size={17} />
          {author.location}
        </div>
        <h1>
          Prabhat Bhusal<span>.</span>
        </h1>
        <p className="role">Full-Stack &amp; Game Developer</p>
      </div>
      <Portrait />
      <div className="pitch">
        <p className="summary">
          I build web applications, interactive 3D experiences and games. My
          background in geomatics engineering shapes how I bring real places
          into digital environments.
        </p>
        <div className="actions">
          <ButtonLink variant="primary" href="#work">
            View work <ArrowDown size={17} />
          </ButtonLink>
          <ButtonLink variant="secondary" href="/games">
            <Gamepad2 size={19} /> Explore games
          </ButtonLink>
        </div>
        <div className="social">
          <ButtonLink variant="text" href={resume} download>
            <Download size={17} /> CV
          </ButtonLink>
          {[FaGithub, FaLinkedin].map((Icon, i) => (
            <ButtonLink variant="text" href={author.sameAs[i]} key={i}>
              <Icon size={19} />
              {i ? "LinkedIn" : "GitHub"}
              <ArrowUpRight size={14} />
            </ButtonLink>
          ))}
        </div>
      </div>
    </section>
  );
}
export function Capabilities() {
  return (
    <div className="expertise">
      <Terrain />
      <div>
        {capabilities.map((c) => (
          <div className="ability" key={c.title}>
            <h3>{c.title}</h3>
            <p>{c.text}</p>
            <small>{c.tools}</small>
          </div>
        ))}
      </div>
    </div>
  );
}
export function Experience({ brief = false }: { brief?: boolean }) {
  return (
    <div className="timeline">
      {experience.map((e) => (
        <div className="job" key={e.company}>
          <div>
            <h3>{e.company}</h3>
            {e.dates && <small>{e.dates}</small>}
          </div>
          <div>
            <strong>{e.role}</strong>
            {!brief && <p>{e.work}</p>}
          </div>
        </div>
      ))}
      {brief && (
        <div className="job">
          <div>
            <h3>{education.school}</h3>
            <small>{education.dates}</small>
          </div>
          <strong>{education.degree}</strong>
        </div>
      )}
    </div>
  );
}
export function Reach() {
  return (
    <ButtonLink
      variant="icon"
      className="iconLink"
      href={"mailto:" + author.email}
      aria-label={"Email Prabhat Bhusal at " + author.email}
      title={author.email}
    >
      <Mail size={23} />
    </ButtonLink>
  );
}

import {
  ArrowUp,
  ArrowUpRight,
  BriefcaseBusiness,
  Images,
  CodeXml,
  FileDown,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { SiSketchfab, SiArtstation } from "react-icons/si";
import { Reach } from "../Profile";
import { ButtonLink } from "./Button";
import Link from "@/components/StaticLink";
import { author } from "@/lib/seo/site";
import { resume } from "@/lib/profile";
export default function Footer() {
  return (
    <footer id="contact">
      <div className="rail">
        <div className="invitation">
          <div>
            <h2>
              Have a project in mind?
              <br />
              <Link href="/contact">
                Let’s talk. <ArrowUpRight />
              </Link>
            </h2>
          </div>
          <div className="footlinks">
            <Reach />
            {[FaGithub, FaLinkedin, SiSketchfab, SiArtstation].map(
              (Icon, i) => {
                const label = ["GitHub", "LinkedIn", "Sketchfab", "ArtStation"][
                  i
                ];
                return (
                  <ButtonLink
                    variant="icon"
                    key={label}
                    className="iconLink"
                    href={author.sameAs[i]}
                    aria-label={label}
                    title={label}
                  >
                    <Icon size={22} aria-hidden="true" />
                  </ButtonLink>
                );
              },
            )}
            <ButtonLink
              variant="icon"
              className="iconLink"
              href={resume}
              download
              title="Download resume"
              aria-label="Download resume"
            >
              <FileDown size={22} />
            </ButtonLink>
          </div>
        </div>
        <div className="baseline">
          <span>
            © {new Date().getFullYear()}{" "}
            <strong className="identity">
              Prabhat Bhusal<span>.</span>
            </strong>
          </span>
          <span>{author.location}</span>
          <div className="footNav">
            <ButtonLink
              variant="icon"
              className="iconLink"
              href="/work"
              aria-label="Work"
              title="Work"
            >
              <BriefcaseBusiness size={19} />
            </ButtonLink>
            <ButtonLink
              variant="icon"
              className="iconLink"
              href="/gallery"
              aria-label="Gallery"
              title="Gallery"
            >
              <Images size={19} />
            </ButtonLink>
            <ButtonLink
              variant="icon"
              className="iconLink"
              href="/skills"
              aria-label="Skills"
              title="Skills"
            >
              <CodeXml size={21} />
            </ButtonLink>
            <ButtonLink
              variant="icon"
              className="iconLink"
              href="#top"
              aria-label="Back to top"
              title="Back to top"
            >
              <ArrowUp size={20} />
            </ButtonLink>
          </div>
        </div>
      </div>
    </footer>
  );
}

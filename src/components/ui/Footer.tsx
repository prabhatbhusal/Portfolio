import { ArrowUp, ArrowUpRight } from "lucide-react";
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
            <a className="mail" href={"mailto:" + author.email}>
              {author.email}
            </a>
          </div>
          <div className="footlinks">
            {author.sameAs.map((url, i) => (
              <a key={url} href={url}>
                {["GitHub", "LinkedIn", "Sketchfab", "ArtStation"][i]}{" "}
                <ArrowUpRight size={15} />
              </a>
            ))}
            <a href={resume} download>
              Resume <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
        <div className="baseline">
          <span>© {new Date().getFullYear()} Prabhat Bhusal</span>
          <span>{author.location}</span>
          <Link href="/work">Work</Link>
          <Link href="/gallery">Gallery</Link>
          <Link href="/skills">Skills</Link>
          <a href="#top">
            Back to top <ArrowUp size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}

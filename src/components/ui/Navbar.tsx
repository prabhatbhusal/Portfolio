"use client";
import Link from "@/components/StaticLink";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { Download, Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import { resume } from "@/lib/profile";
const links = [
  ["Home", "/"],
  ["Projects", "/work"],
  ["Games", "/games"],
  ["About", "/about"],
  ["Blog", "/blog"],
  ["Contact", "/contact"],
];
export default function Navbar() {
  const path = usePathname();
  const [open, set] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  return (
    <header
      className="mast"
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          set(false);
          trigger.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) set(false);
      }}
    >
      <div className="rail bar">
        <Link
          href="/"
          aria-label="PB. Prabhat Bhusal home"
          className="logo"
          onClick={() => set(false)}
        >
          PB<span>.</span>
        </Link>
        <button
          className="menu"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="navigation"
          ref={trigger}
          onClick={() => set(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav id="navigation" aria-label="Main" className={open ? "opened" : ""}>
          {links.map(([name, url]) => (
            <Link
              key={url}
              href={url}
              aria-current={
                path === url
                  ? "page"
                  : path.startsWith(url + "/")
                    ? "location"
                    : undefined
              }
              onClick={() => set(false)}
            >
              {name}
            </Link>
          ))}
        </nav>
        <div className="controls">
          <ThemeToggle className="theme" />
          <a className="btn darkbtn" href={resume} download>
            <Download size={16} />
            Download CV
          </a>
        </div>
      </div>
    </header>
  );
}

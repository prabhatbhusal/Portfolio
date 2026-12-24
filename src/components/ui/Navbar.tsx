"use client";
import { Button, ButtonLink } from "./Button";
import { useEffect, useState, useRef } from "react";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Download, Menu, X } from "lucide-react";
import Link from "@/components/StaticLink";
import ThemeToggle from "./ThemeToggle";
import { resume } from "@/lib/profile";

const links = [
  ["Work", "/work"],
  ["Games", "/games"],
  ["About", "/about"],
  ["Writing", "/blog"],
];
export default function Navbar() {
  const path = usePathname();
  const trigger = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [compact, setCompact] = useState(false);
  useEffect(() => {
    const check = () => setCompact(window.scrollY > 32);
    check();
    window.addEventListener("scroll", check, { passive: true });
    const close = () => setOpen(false);
    window.addEventListener("pageshow", close);
    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("pageshow", close);
    };
  }, []);
  const tools = (
    <>
      <ButtonLink variant="text" className="resume" href={resume} download>
        <Download size={16} />
        Resume
      </ButtonLink>
      <ButtonLink
        variant="primary"
        href="/contact"
        aria-current={path === "/contact" ? "page" : undefined}
      >
        Contact <ArrowUpRight size={17} />
      </ButtonLink>
    </>
  );
  return (
    <header
      className={"mast" + (compact ? " compact" : "")}
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          setOpen(false);
          trigger.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <div className="rail bar">
        <Link href="/" className="identity" onClick={() => setOpen(false)}>
          <svg
            width="35"
            height="32"
            viewBox="0 0 36 32"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M1 21 13 3l7 10-4 6h-5l4-6-2-3-8 11Z"
              fill="var(--highlight)"
            />
            <path
              d="m11 27 12-18 11 18H17l3-4h7l-4-6-7 10Z"
              fill="currentColor"
            />
          </svg>
          Prabhat Bhusal<span>.</span>
        </Link>
        <div className="mobile">
          <ThemeToggle className="theme" />
          <Button
            variant="icon"
            ref={trigger}
            aria-label={open ? "Close menu" : "Open menu"}
            className="menu"
            aria-expanded={open}
            aria-controls="pages"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
        <nav
          id="pages"
          className={open ? "opened" : ""}
          aria-label="Main"
          onClick={() => setOpen(false)}
        >
          {links.map(([label, url]) => (
            <Link
              key={url}
              className="navlink"
              href={url}
              aria-current={
                path === url
                  ? "page"
                  : path.startsWith(url + "/")
                    ? "location"
                    : undefined
              }
            >
              {label}
            </Link>
          ))}
          <div className="mobile">{tools}</div>
        </nav>
        <div className="controls">
          <ThemeToggle className="theme" />
          {tools}
        </div>
      </div>
    </header>
  );
}

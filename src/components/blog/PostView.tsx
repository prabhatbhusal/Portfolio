/* eslint-disable @next/next/no-img-element -- post images are arbitrary
   uploads (and data: urls in the admin preview); a static export has no
   optimiser, so a plain img with width/height is the honest element */
import CopyCode from "./CopyCode";
import React from "react";
import { author } from "@/lib/seo/site";
import Link from "../StaticLink";

import {
  formatDate,
  parseInline,
  readingTime,
  slugify,
  type Block,
  type BlogPost,
} from "@/lib/blog/format";

/* text goes through React as text nodes — never as html — so nothing in a
   post file can inject markup. links were filtered by parseInline */
export const InlineText = ({ text }: { text: string }) => (
  <>
    {parseInline(text).map((part, i) => {
      switch (part.kind) {
        case "strong":
          return <strong key={i}>{part.text}</strong>;
        case "em":
          return <em key={i}>{part.text}</em>;
        case "code":
          return <code key={i}>{part.text}</code>;
        case "link": {
          const external = /^https?:/i.test(part.href);
          return (
            <a
              key={i}
              href={part.href}
              {...(external && {
                target: "_blank",
                rel: "noopener noreferrer",
              })}
            >
              {part.text}
            </a>
          );
        }
        default:
          return <React.Fragment key={i}>{part.text}</React.Fragment>;
      }
    })}
  </>
);

const BlockView = ({ block, index }: { block: Block; index: number }) => {
  switch (block.type) {
    case "h2":
      return (
        <h2
          id={slugify(block.text) + "-" + index}
          className="display mt-14 text-2xl font-bold leading-tight text-ink md:text-[2rem]"
        >
          {block.text}
        </h2>
      );
    case "h3":
      return (
        <h3 className="display mt-10 text-xl font-semibold leading-snug text-ink md:text-2xl">
          {block.text}
        </h3>
      );
    case "quote":
      return (
        <blockquote className="mt-10 border-l-2 border-brand pl-5 text-xl leading-relaxed text-ink md:text-2xl">
          <InlineText text={block.text} />
        </blockquote>
      );
    case "code":
      return (
        <div className="snippet">
          <CopyCode text={block.text} />
          <pre
            tabIndex={0}
            className="mt-8 overflow-x-auto rounded-2xl border border-line bg-raised p-5 mono text-[13px] leading-relaxed text-ink"
          >
            <code>{highlight(block.text)}</code>
          </pre>
        </div>
      );
    case "table":
      return (
        <div
          className="tableShell"
          tabIndex={0}
          role="region"
          aria-label="Article table"
        >
          <table>
            <thead>
              <tr>
                {block.headers.map((h, i) => (
                  <th scope="col" key={i}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, i) => (
                <tr key={i}>
                  {row.map((cell, j) => (
                    <td key={j}>
                      <InlineText text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "list": {
      const List = block.ordered ? "ol" : "ul";
      return (
        <List
          className={`mt-6 flex flex-col gap-2.5 pl-6 text-[17px] leading-[1.75] text-ink-soft ${
            block.ordered ? "list-decimal" : "list-disc"
          } marker:text-brand-ink`}
        >
          {block.items.map((item, i) => (
            <li key={i} className="pl-1">
              <InlineText text={item} />
            </li>
          ))}
        </List>
      );
    }
    case "img":
      return (
        <figure className="mt-10">
          <img
            src={block.src}
            alt={block.alt}
            width={block.w}
            height={block.h}
            loading="lazy"
            decoding="async"
            className="h-auto w-full rounded-2xl border border-line bg-raised"
          />
          {block.caption && (
            <figcaption className="mt-3 text-center text-[13px] text-ink-faint">
              {block.caption}
            </figcaption>
          )}
        </figure>
      );
    default:
      return (
        <p className="mt-6 text-[17px] leading-[1.8] text-ink-soft">
          <InlineText text={block.text} />
        </p>
      );
  }
};

/** the one template every post renders through — the site and the admin
 *  preview both use it, so what you preview is what ships */
const PostView = ({ post }: { post: BlogPost }) => (
  <article className="journal">
    <header className="rail articleHead">
      <span className="category">{post.category}</span>
      <h1>{post.title || "Untitled"}</h1>
      {post.subtitle && <p className="lead">{post.subtitle}</p>}
      <div className="byline">
        {(!post.author || post.author === author.name) && (
          <img width="44" height="44" src="/gallery/prabhat-400.webp" alt="" />
        )}
        <div>
          <strong>{post.author || author.name}</strong>
          <small>
            <time dateTime={post.date}>{formatDate(post.date, "long")}</time>
            {" \u00b7 "}
            {readingTime(post)}
            {post.updated && " \u00b7 Updated " + formatDate(post.updated)}
          </small>
        </div>
      </div>
    </header>

    {post.cover && (
      <div className="rail mt-12 md:mt-16">
        <img
          src={post.cover.src}
          alt={post.cover.alt}
          width={post.cover.w}
          height={post.cover.h}
          fetchPriority="high"
          className="aspect-[16/9] h-auto w-full rounded-[28px] border border-line bg-raised object-cover md:rounded-xl"
        />
      </div>
    )}

    <div className="rail articleBody">
      {/* measure kept close to 65 characters so long reads stay comfortable */}
      <div className="prose-post mx-auto">
        {post.blocks.filter((b) => b.type === "h2").length >= 3 && (
          <nav className="toc" aria-label="Table of contents">
            <strong>On this page</strong>
            {post.blocks.map(
              (b, i) =>
                b.type === "h2" && (
                  <a key={i} href={"#" + slugify(b.text) + "-" + i}>
                    {b.text}
                  </a>
                ),
            )}
          </nav>
        )}
        {post.blocks.map((block, i) => (
          <BlockView index={i} key={i} block={block} />
        ))}
        {post.tags.length > 0 && (
          <ul className="topics" aria-label="Topics">
            {post.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        )}
        {!post.author || post.author === author.name ? (
          <aside className="signature" aria-label="About the author">
            <img
              src="/gallery/prabhat-400.webp"
              alt=""
              width="64"
              height="64"
              loading="lazy"
            />
            <div>
              <Link href="/about" rel="author">
                {author.name}
              </Link>
              <small>
                {author.jobTitle} in {author.location}
              </small>
            </div>
          </aside>
        ) : (
          <p>{post.author}</p>
        )}
      </div>
    </div>
  </article>
);

export default PostView;

// Render tokens as React text, never raw HTML.
function highlight(code: string) {
  return code
    .split(
      /("[^"\n]*"|'[^'\n]*'|\/\/[^\n]*|#[^\n]*|\b(?:let|const|return|function|async|await|export|import|from|class|def|if|else|for|in|while|true|false|null|select|where|join|on|order|by|limit|as|\d+)\b)/gi,
    )
    .map((token, i) =>
      i % 2 ? (
        <span
          className={
            /^['"]/.test(token)
              ? "literal"
              : /^(#|\/\/)/.test(token)
                ? "comment"
                : "keyword"
          }
          key={i}
        >
          {token}
        </span>
      ) : (
        token
      ),
    );
}

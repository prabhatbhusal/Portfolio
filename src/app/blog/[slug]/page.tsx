import React from "react";
import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";

import PostView from "@/components/blog/PostView";
import JsonLd from "@/components/seo/JsonLd";
import { getAllPosts, getPosts } from "@/lib/content";
import { blogPostingSchema, breadcrumbSchema } from "@/lib/seo/schema";
import { pageMetadata } from "@/lib/seo/metadata";

type Props = {
  params: Promise<{ slug: string }>;
};

// every post is prerendered at build, archived ones included
export async function generateStaticParams() {
  return (await getAllPosts()).map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = (await getAllPosts()).find((item) => item.slug === slug);

  if (!post) return { title: "Not found" };

  const meta = pageMetadata({
    title: post.seoTitle || post.title,
    description: post.seoDescription || post.excerpt,
    path: `/blog/${slug}`,
    type: "article",
    publishedTime: post.date,
    modifiedTime: post.updated,
    author: post.author,
    tags: post.tags,
    ...(post.cover?.w && post.cover.h
      ? {
          image: {
            url: post.cover.src,
            width: post.cover.w,
            height: post.cover.h,
            alt: post.cover.alt || post.title,
          },
        }
      : {}),
  });

  // archived: the url still works, but search engines are asked to let it go
  return post.archived ? { ...meta, robots: { index: false } } : meta;
}

const Page = async ({ params }: Props) => {
  const { slug } = await params;
  const post = (await getAllPosts()).find((item) => item.slug === slug);

  if (!post) notFound();

  const posts = await getPosts();
  const index = posts.findIndex((item) => item.slug === slug);
  const previous =
    index < 0
      ? posts.at(-1)
      : posts.length > 1
        ? posts[(index + 1) % posts.length]
        : undefined;
  const next =
    index < 0
      ? posts[0]
      : posts.length > 2
        ? posts[(index + posts.length - 1) % posts.length]
        : undefined;
  const related = posts.find(
    (item) =>
      item.slug !== slug &&
      item !== previous &&
      item !== next &&
      (item.category === post.category ||
        item.tags.some((tag) => post.tags.includes(tag))),
  );

  return (
    <main>
      <JsonLd data={blogPostingSchema(post)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: post.title, path: `/blog/${slug}` },
        ])}
      />

      <div className="rail articleBack">
        <ButtonLink variant="text" href="/blog">
          <ArrowLeft size={16} /> All writing
        </ButtonLink>
      </div>
      <PostView post={post} />
      {(previous || next) && (
        <nav className="rail articleNav" aria-label="Article navigation">
          {previous && (
            <ButtonLink
              variant="text"
              rel="prev"
              href={"/blog/" + previous.slug}
            >
              <small>
                <ArrowLeft size={16} /> Previous article
              </small>
              {previous.title}
            </ButtonLink>
          )}
          {next && (
            <ButtonLink variant="text" rel="next" href={"/blog/" + next.slug}>
              <small>
                Next article <ArrowRight size={16} />
              </small>
              {next.title}
            </ButtonLink>
          )}
          {related && (
            <ButtonLink
              variant="text"
              className="related"
              href={"/blog/" + related.slug}
            >
              <small>Related article</small>
              {related.title}
            </ButtonLink>
          )}
        </nav>
      )}
    </main>
  );
};

export default Page;

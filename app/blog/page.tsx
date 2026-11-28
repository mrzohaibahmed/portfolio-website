import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { site } from "@/content/site";
import { FinalCta } from "@/components/sections/final-cta";
import { Card } from "@/components/ui/card";
import { PageHeader } from "@/components/ui/page-header";
import { Section } from "@/components/ui/section";
import { Tag } from "@/components/ui/tag";
import { formatDate, getAllPosts } from "@/lib/blog";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ seo: site.seo.blog, path: "/blog" });

export default async function BlogPage() {
  if (!site.features.blog) notFound();
  const posts = await getAllPosts();

  return (
    <>
      <PageHeader crumbs={[{ name: "Blog", path: "/blog" }]} title={site.blogPage.h1} lead={site.blogPage.lead} />

      <Section tone="alt" aria-label="Articles">
        {posts.length === 0 ? (
          <p className="text-center text-subhead text-muted">{site.blogPage.empty}</p>
        ) : (
          <ul className="mx-auto grid max-w-3xl gap-4">
            {posts.map((post) => (
              <li key={post.slug}>
                <Card as="article">
                  <p className="text-sm text-muted">
                    <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.readingMinutes} min read
                  </p>
                  <h2 className="mt-2 text-[28px] leading-tight font-bold tracking-tight">
                    <Link href={`/blog/${post.slug}`} className="hover:text-link">
                      {post.title}
                    </Link>
                  </h2>
                  <p className="mt-3 text-[17px] leading-relaxed text-muted">{post.description}</p>
                  {post.tags.length > 0 ? (
                    <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tags">
                      {post.tags.map((tag) => (
                        <li key={tag}>
                          <Tag>{tag}</Tag>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </Card>
              </li>
            ))}
          </ul>
        )}
      </Section>

      <FinalCta />
    </>
  );
}

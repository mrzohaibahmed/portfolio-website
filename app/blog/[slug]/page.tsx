import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FinalCta } from "@/components/sections/final-cta";
import { JsonLd } from "@/components/seo/json-ld";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { Tag } from "@/components/ui/tag";
import { formatDate, getAllPosts, getPost } from "@/lib/blog";
import { articleJsonLd } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/seo";

type Params = { slug: string };

export const dynamicParams = false;

export async function generateStaticParams(): Promise<Params[]> {
  // Empty while the blog is switched off, so every /blog/* URL is a 404.
  return (await getAllPosts()).map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const post = await getPost((await params).slug);
  if (!post) return { robots: { index: false } };
  const { meta } = post;
  return pageMetadata({
    seo: { title: meta.title, description: meta.description, keywords: meta.tags },
    path: `/blog/${meta.slug}`,
    type: "article",
    publishedTime: meta.date,
    modifiedTime: meta.updated,
    tags: meta.tags,
    ownImage: true,
  });
}

export default async function BlogPostPage({ params }: { params: Promise<Params> }) {
  const post = await getPost((await params).slug);
  if (!post) notFound();
  const { meta, content } = post;
  const path = `/blog/${meta.slug}`;

  return (
    <>
      <JsonLd
        data={articleJsonLd({
          title: meta.title,
          description: meta.description,
          path,
          date: meta.date,
          updated: meta.updated,
          tags: meta.tags,
        })}
      />

      <PageHeader
        crumbs={[
          { name: "Blog", path: "/blog" },
          { name: meta.title, path },
        ]}
        eyebrow={`${formatDate(meta.date)} · ${meta.readingMinutes} min read`}
        title={meta.title}
        lead={meta.description}
      />

      <article className="tone-base pb-20 md:pb-30">
        <Container size="narrow">
          <div className="prose-article">{content}</div>
          {meta.tags.length > 0 ? (
            <ul className="mt-12 flex flex-wrap gap-2 border-t border-hairline pt-8" aria-label="Tags">
              {meta.tags.map((tag) => (
                <li key={tag}>
                  <Tag>{tag}</Tag>
                </li>
              ))}
            </ul>
          ) : null}
        </Container>
      </article>

      <FinalCta />
    </>
  );
}

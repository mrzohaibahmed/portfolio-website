import { getAllPosts, getPost } from "@/lib/blog";
import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const alt = "Article by Zohaib Ahmed, Software Engineer";
export const size = ogSize;
export const contentType = ogContentType;

export default async function BlogPostOgImage({ params }: { params: Promise<{ slug: string }> }) {
  const post = await getPost((await params).slug);
  return renderOgImage({
    eyebrow: "Blog",
    title: post?.meta.title ?? "Blog",
    subtitle: post?.meta.description,
  });
}

export async function generateStaticParams() {
  return (await getAllPosts()).map((post) => ({ slug: post.slug }));
}

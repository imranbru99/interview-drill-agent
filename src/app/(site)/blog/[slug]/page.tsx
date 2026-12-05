import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { formatDay } from "@/lib/format";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  try {
    const post = await prisma.blogPost.findUnique({ where: { slug } });
    if (!post || !post.published) return { title: "Journal" };
    return { title: post.title, description: post.excerpt };
  } catch {
    return { title: "Journal" };
  }
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await prisma.blogPost.findUnique({ where: { slug } });
  if (!post || !post.published) notFound();
  const paragraphs = post.content.split(/\n\n+/).map((part) => part.trim()).filter(Boolean);
  return (
    <article className="prose">
      <p className="kicker">Journal</p>
      <h1>{post.title}</h1>
      <p className="muted">
        {formatDay(post.publishedAt)} · {post.authorName}
      </p>
      {paragraphs.map((paragraph) => (
        <p key={paragraph.slice(0, 48)}>{paragraph}</p>
      ))}
      <p>
        <a href="/blog">Back to the journal</a>
      </p>
    </article>
  );
}

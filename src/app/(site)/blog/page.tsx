import type { Metadata } from "next";
import { prisma } from "@/lib/db";
import { formatDay } from "@/lib/format";

export const metadata: Metadata = {
  title: "Journal",
  description: "Essays from the Green Desk about whole words, coach lists, filings, and roles.",
};

export default async function BlogPage() {
  const posts = await prisma.blogPost.findMany({
    where: { published: true },
    orderBy: { publishedAt: "desc" },
  });
  return (
    <article className="stack">
      <div className="prose">
        <p className="kicker">Journal</p>
        <h1>Notes from the people who run the cards</h1>
        <p>These posts explain the filing rule in the same language the desk uses. They are stored in SQLite and edited by staff.</p>
      </div>
      <ul className="stack-list">
        {posts.map((post) => (
          <li key={post.id}>
            <article className="panel">
              <p className="muted small">
                {formatDay(post.publishedAt)} · {post.authorName}
              </p>
              <h2>
                <a href={`/blog/${post.slug}`}>{post.title}</a>
              </h2>
              <p>{post.excerpt}</p>
            </article>
          </li>
        ))}
      </ul>
    </article>
  );
}

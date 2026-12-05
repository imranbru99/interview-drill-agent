import { Flash } from "@/components/bits";
import { prisma } from "@/lib/db";
import { formatDay } from "@/lib/format";

export const metadata = { title: "Journal admin" };

export default async function AdminBlogPage({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  const query = await searchParams;
  const posts = await prisma.blogPost.findMany({ orderBy: { publishedAt: "desc" } });
  return (
    <div className="stack">
      <div className="split">
        <div>
          <p className="kicker">Journal</p>
          <h1>Posts</h1>
        </div>
        <a className="btn" href="/admin/blog/new">
          New post
        </a>
      </div>
      <Flash saved={query.saved} note="Journal updated." />
      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Author</th>
              <th>Published</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {posts.map((post) => (
              <tr key={post.id}>
                <td>
                  <a href={`/admin/blog/${post.id}`}>{post.title}</a>
                </td>
                <td>{post.authorName}</td>
                <td>{post.published ? "Yes" : "Draft"}</td>
                <td>{formatDay(post.publishedAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

import { notFound } from "next/navigation";
import { Flash } from "@/components/bits";
import { PostForm } from "@/components/post-form";
import { prisma } from "@/lib/db";
import { deletePost, savePost } from "@/server/admin-actions";

export const metadata = { title: "Edit post" };

export default async function EditPostPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string }>;
}) {
  const { id } = await params;
  const query = await searchParams;
  const post = await prisma.blogPost.findUnique({ where: { id } });
  if (!post) notFound();
  return (
    <article>
      <p className="kicker">Journal</p>
      <h1>{post.title}</h1>
      <Flash saved={query.saved} note="Post saved." />
      <p>
        Public path: <a href={`/blog/${post.slug}`}>/blog/{post.slug}</a>
      </p>
      <PostForm action={savePost} post={post} />
      <form action={deletePost}>
        <input type="hidden" name="id" value={post.id} />
        <button className="btn btn-danger" type="submit">
          Delete post
        </button>
      </form>
    </article>
  );
}

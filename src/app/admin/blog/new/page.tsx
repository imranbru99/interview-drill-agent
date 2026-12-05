import { PostForm } from "@/components/post-form";
import { savePost } from "@/server/admin-actions";

export const metadata = { title: "New post" };

export default function NewPostPage() {
  return (
    <article>
      <p className="kicker">Journal</p>
      <h1>New post</h1>
      <PostForm action={savePost} />
    </article>
  );
}

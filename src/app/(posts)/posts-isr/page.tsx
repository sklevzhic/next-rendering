import { getISRPosts } from "./api/get-isr-posts";
import { PostsISRPage } from "./ui/posts-isr-page";

export const revalidate = 60;

export default async function Page() {
  const posts = await getISRPosts();
  
  return <PostsISRPage posts={posts} />;
}

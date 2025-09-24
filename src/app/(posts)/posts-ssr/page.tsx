import { getPosts } from "./api/get-posts";
import { PostsSSRServerPage } from "./ui/posts-ssr-server-page";

export const revalidate = 60;

export default async function Page() {
  const posts = await getPosts();
  
  return <PostsSSRServerPage posts={posts} />;
}

import { getStaticPosts } from "./api/get-static-posts";
import { PostsSSGPage } from "./ui/posts-ssg-page";

export default async function Page() {
  const posts = await getStaticPosts();
  
  return <PostsSSGPage posts={posts} />;
}

import { PostList, type Post } from '@/entities/post';

interface PostsSSRServerPageProps {
  posts: Post[];
}

export function PostsSSRServerPage({ posts }: PostsSSRServerPageProps) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      <h1 className="text-4xl font-bold text-slate-800 mb-8">
        SSR
      </h1>
      
      <PostList posts={posts} />
    </div>
  );
}

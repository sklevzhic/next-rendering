import { PostList, type Post } from '@/entities/post';

interface PostsISRPageProps {
  posts: Post[];
}

export function PostsISRPage({ posts }: PostsISRPageProps) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      <h1 className="text-4xl font-bold text-slate-800 mb-8">
        ISR
      </h1>
      
      <PostList posts={posts} />
    </div>
  );
}

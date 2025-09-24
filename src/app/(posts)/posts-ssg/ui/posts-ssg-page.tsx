import { PostList, type Post } from '@/entities/post';

interface PostsSSGPageProps {
  posts: Post[];
}

export function PostsSSGPage({ posts }: PostsSSGPageProps) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      <h1 className="text-4xl font-bold text-slate-800 mb-8">
        SSG
      </h1>
      
      <PostList posts={posts} />
    </div>
  );
}

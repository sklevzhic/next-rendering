import type { Post } from '../model/types';

interface PostCardProps {
  post: Post;
}

export function PostCard({ post }: PostCardProps) {
  return (
    <div className="rounded-lg bg-white border border-slate-200 p-3 hover:shadow-md transition-shadow">
      <h3 className="text-sm font-bold text-slate-800 mb-1 line-clamp-1">
        {post.title}
      </h3>
      <div className="flex items-center justify-between">
        <span className="text-xs text-slate-500">
          User: {post.userId}
        </span>
        <span className="text-xs text-slate-400">
          #{post.id}
        </span>
      </div>
    </div>
  );
}

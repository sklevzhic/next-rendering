'use client';

import { PostList } from '@/entities/post';
import { usePostsCSR } from '../hooks/use-posts-csr';

export function PostsCSRPage() {
  const { posts, loading, error } = usePostsCSR();

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-800 mx-auto mb-4"></div>
          <p className="text-slate-600">Загрузка постов...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <div className="bg-red-50 border border-red-200 rounded-2xl p-6 max-w-md mx-auto">
          <h3 className="text-lg font-semibold text-red-800 mb-2">Ошибка загрузки</h3>
          <p className="text-red-600">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-slate-800 mb-2">Client-Side Rendering (CSR)</h2>
        <p className="text-slate-600">
          Посты загружаются на клиенте с помощью useEffect и useState
        </p>
      </div>
      
      <PostList posts={posts} />
    </div>
  );
}


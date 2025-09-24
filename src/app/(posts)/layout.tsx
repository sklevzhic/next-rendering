import { ReactNode } from 'react';

interface AppPostsLayoutProps {
  children: ReactNode;
}

export default function PostsLayout({ children }: AppPostsLayoutProps) {
  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="rounded-2xl bg-white/90 backdrop-blur-sm border border-slate-200/50 p-6">
          {children}
        </div>
      </div>
    </div>
  );
}
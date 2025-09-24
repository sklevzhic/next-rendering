import { Post } from '@/entities/post';

export interface PostsCSRState {
  posts: Post[];
  loading: boolean;
  error: string | null;
}

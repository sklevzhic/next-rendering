import { Post } from '@/entities/post';
import { getApiUrl, API_CONFIG } from '@/shared/config/api';

export async function fetchPosts(): Promise<Post[]> {
  const response = await fetch(`${getApiUrl(API_CONFIG.ENDPOINTS.POSTS)}?_limit=10`);
  
  if (!response.ok) {
    throw new Error('Ошибка загрузки данных');
  }
  
  return response.json();
}

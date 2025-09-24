import { getApiUrl, API_CONFIG } from '@/shared/config/api';
import type { Post } from '@/entities/post';

export async function getISRPosts(): Promise<Post[]> {
  try {
    const response = await fetch(getApiUrl(`${API_CONFIG.ENDPOINTS.POSTS}?_limit=12`));
    
    if (!response.ok) {
      throw new Error('Failed to fetch posts');
    }
    
    return response.json();
  } catch (error) {
    console.error('Error fetching posts:', error);
    return [];
  }
}

export const API_CONFIG = {
  BASE_URL: process.env.NEXT_PUBLIC_API_URL || 'https://jsonplaceholder.typicode.com',
  ENDPOINTS: {
    POSTS: '/posts',
    USERS: '/users',
    COMMENTS: '/comments',
    ALBUMS: '/albums',
    PHOTOS: '/photos',
    TODOS: '/todos',
  },
} as const;

export const getApiUrl = (endpoint: string) => {
  return `${API_CONFIG.BASE_URL}${endpoint}`;
};

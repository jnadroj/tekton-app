import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/lib/api/client';
import type { ApiItem } from '@/types/api';

export function useApiItems() {
  return useQuery({
    queryKey: ['api-items'],
    queryFn: async (): Promise<ApiItem[]> => {
      const response = await apiClient.get('/posts');
      const posts = response.data.slice(0, 2000);

      return posts.map((post: { id: number; title: string; body: string }) => ({
        id: post.id,
        title: post.title,
        description: post.body,
        url: `https://jsonplaceholder.typicode.com/posts/${post.id}`,
        thumbnailUrl: `https://picsum.photos/200/200?random=${post.id}`,
      }));
    },
    staleTime: 5 * 60 * 1000,
    retry: 2,
  });
}

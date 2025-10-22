import { apiClient } from '@/lib/api/client';
import type { PaginationParams } from '../types/api';

export interface ApiItem {
  id: number;
  title: string;
  description?: string;
  url?: string;
  thumbnailUrl?: string;
}

export interface ApiItemsParams extends PaginationParams {
  search?: string;
  category?: string;
}

export class ApiItemsService {
  private static readonly ENDPOINTS = {
    POSTS: '/posts',
  } as const;

  static async getItems(params: ApiItemsParams = {}): Promise<ApiItem[]> {
    try {
      const { limit = 2000, search } = params;

      const response = await apiClient.get(this.ENDPOINTS.POSTS);
      let posts = response.data;

      // Generar más datos simulados para llegar a 2000 elementos
      const additionalPosts = [];
      for (let i = 101; i <= limit; i++) {
        const basePost = posts[i % posts.length];
        additionalPosts.push({
          ...basePost,
          id: i,
          title: `${basePost.title} (${i})`,
          body: `${basePost.body} - Elemento adicional ${i}`,
        });
      }

      posts = [...posts, ...additionalPosts].slice(0, limit);

      if (search) {
        posts = posts.filter(
          (post: { title: string; body: string }) =>
            post.title.toLowerCase().includes(search.toLowerCase()) ||
            post.body.toLowerCase().includes(search.toLowerCase())
        );
      }

      return posts.map((post: { id: number; title: string; body: string }) => ({
        id: post.id,
        title: post.title,
        description: post.body,
        url: `https://jsonplaceholder.typicode.com/posts/${post.id}`,
        thumbnailUrl: `https://picsum.photos/200/200?random=${post.id}`,
      }));
    } catch (error: unknown) {
      const errorMessage =
        error instanceof Error
          ? error.message
          : 'Error al obtener los elementos';
      throw new Error(errorMessage);
    }
  }

  static async getItemById(id: number): Promise<ApiItem> {
    try {
      const response = await apiClient.get(`${this.ENDPOINTS.POSTS}/${id}`);
      const post = response.data;

      return {
        id: post.id,
        title: post.title,
        description: post.body,
        url: `https://jsonplaceholder.typicode.com/posts/${post.id}`,
        thumbnailUrl: `https://picsum.photos/200/200?random=${post.id}`,
      };
    } catch (error: unknown) {
      const errorMessage =
        error instanceof Error ? error.message : 'Error al obtener el elemento';
      throw new Error(errorMessage);
    }
  }
}

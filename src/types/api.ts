export interface ApiItem {
  id: number;
  title: string;
  description?: string;
  url?: string;
  thumbnailUrl?: string;
}

export interface ApiResponse<T> {
  data: T;
  total: number;
  page: number;
  limit: number;
}

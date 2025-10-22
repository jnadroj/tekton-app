import { useQuery } from '@tanstack/react-query';
import { ApiItemsService } from '@/services';
import type { ApiItemsParams } from '@/services';

export function useApiItems(params: ApiItemsParams = {}) {
  return useQuery({
    queryKey: ['api-items', params],
    queryFn: () => ApiItemsService.getItems(params),
    staleTime: 5 * 60 * 1000,
    retry: 2,
  });
}

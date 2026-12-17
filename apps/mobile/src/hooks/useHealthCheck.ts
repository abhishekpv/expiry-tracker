import { useQuery } from '@tanstack/react-query';

import { apiClient } from '../services/api';

export const healthQueryKey = ['health'] as const;

export function useHealthCheck(enabled = false) {
  return useQuery({
    queryKey: healthQueryKey,
    queryFn: () => apiClient.getHealth(),
    enabled,
    retry: false,
  });
}

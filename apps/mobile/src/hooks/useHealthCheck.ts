import { useMutation } from '@tanstack/react-query';
import type { HealthCheckResponse } from '@expiry-tracker/shared';

import { apiClient } from '../services/api';

export interface HealthCheckResult {
  response: HealthCheckResponse;
  durationMs: number;
  checkedAt: string;
}

export function useHealthCheck() {
  return useMutation<HealthCheckResult, Error>({
    mutationFn: async () => {
      const start = Date.now();
      const response = await apiClient.getHealth();
      return {
        response,
        durationMs: Date.now() - start,
        checkedAt: new Date().toLocaleTimeString(),
      };
    },
  });
}

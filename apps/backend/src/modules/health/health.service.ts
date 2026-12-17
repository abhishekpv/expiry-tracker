import type { HealthCheckResponse } from '@expiry-tracker/shared';

export function getHealthStatus(): HealthCheckResponse {
  return {
    status: 'success',
    message: 'Backend is running',
  };
}

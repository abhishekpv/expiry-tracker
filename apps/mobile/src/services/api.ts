import type { ApiErrorResponse, HealthCheckResponse } from '@expiry-tracker/shared';

import { env } from '../utils/env';

export class ApiClientError extends Error {
  public readonly statusCode: number;
  public readonly code?: string;

  constructor(message: string, statusCode: number, code?: string) {
    super(message);
    this.name = 'ApiClientError';
    this.statusCode = statusCode;
    this.code = code;
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const url = `${env.apiUrl}${path}`;
  const response = await fetch(url, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...init?.headers,
    },
  });

  const body = (await response.json().catch(() => null)) as
    | T
    | ApiErrorResponse
    | null;

  if (!response.ok) {
    const errorPayload = body as ApiErrorResponse | null;
    throw new ApiClientError(
      errorPayload?.message ?? `Request failed with status ${response.status}`,
      response.status,
      errorPayload?.code
    );
  }

  return body as T;
}

export const apiClient = {
  getHealth(): Promise<HealthCheckResponse> {
    return request<HealthCheckResponse>('/api/v1/health');
  },
};

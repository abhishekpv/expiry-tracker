/**
 * Standard API response status values shared across mobile and backend.
 */
export type ApiStatus = 'success' | 'error';

/**
 * Shared health-check response contract for `GET /api/v1/health`.
 */
export interface HealthCheckResponse {
  status: 'success';
  message: string;
}

/**
 * Standard error payload returned by the backend error handler.
 */
export interface ApiErrorResponse {
  status: 'error';
  message: string;
  code?: string;
  details?: Record<string, unknown>;
}

/**
 * Runtime environment identifier.
 */
export type AppEnvironment = 'development' | 'production' | 'test';

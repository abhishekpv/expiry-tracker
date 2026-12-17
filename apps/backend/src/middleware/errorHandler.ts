import type { ApiErrorResponse } from '@expiry-tracker/shared';
import type { NextFunction, Request, Response } from 'express';

import { env } from '../config/env';
import { logger } from '../config/logger';
import { AppError } from '../utils/AppError';

export function notFoundHandler(
  req: Request,
  _res: Response,
  next: NextFunction
): void {
  next(
    new AppError(
      `Route not found: ${req.method} ${req.originalUrl}`,
      404,
      'NOT_FOUND'
    )
  );
}

export function errorHandler(
  err: unknown,
  req: Request,
  res: Response,
  _next: NextFunction
): void {
  if (err instanceof AppError) {
    logger.warn(
      {
        code: err.code,
        statusCode: err.statusCode,
        path: req.originalUrl,
        details: err.details,
      },
      err.message
    );

    const payload: ApiErrorResponse = {
      status: 'error',
      message: err.message,
      code: err.code,
      ...(err.details ? { details: err.details } : {}),
    };

    res.status(err.statusCode).json(payload);
    return;
  }

  logger.error(
    {
      err,
      path: req.originalUrl,
      method: req.method,
    },
    'Unhandled server error'
  );

  const payload: ApiErrorResponse = {
    status: 'error',
    message:
      env.NODE_ENV === 'production'
        ? 'Internal server error'
        : err instanceof Error
          ? err.message
          : 'Internal server error',
    code: 'INTERNAL_ERROR',
  };

  res.status(500).json(payload);
}

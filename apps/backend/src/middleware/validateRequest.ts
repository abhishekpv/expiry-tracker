import type { NextFunction, Request, RequestHandler, Response } from 'express';
import { z } from 'zod';

import { AppError } from '../utils/AppError';

export interface RequestValidationSchemas {
  body?: z.ZodTypeAny;
  query?: z.ZodTypeAny;
  params?: z.ZodTypeAny;
}

/**
 * Validates incoming request body, query, and/or route params using Zod schemas.
 * Validated values are attached to `res.locals.validated` (and `req.body` for body).
 */
export function validateRequest(schemas: RequestValidationSchemas): RequestHandler {
  return (req: Request, res: Response, next: NextFunction): void => {
    const validated: Record<string, unknown> = {};

    if (schemas.body) {
      const result = schemas.body.safeParse(req.body);
      if (!result.success) {
        const flattened = z.flattenError(result.error);
        next(
          new AppError('Request body validation failed', 400, 'VALIDATION_ERROR', {
            fieldErrors: flattened.fieldErrors,
            formErrors: flattened.formErrors,
          })
        );
        return;
      }
      req.body = result.data;
      validated.body = result.data;
    }

    if (schemas.query) {
      const result = schemas.query.safeParse(req.query);
      if (!result.success) {
        const flattened = z.flattenError(result.error);
        next(
          new AppError('Query parameter validation failed', 400, 'VALIDATION_ERROR', {
            fieldErrors: flattened.fieldErrors,
            formErrors: flattened.formErrors,
          })
        );
        return;
      }
      validated.query = result.data;
    }

    if (schemas.params) {
      const result = schemas.params.safeParse(req.params);
      if (!result.success) {
        const flattened = z.flattenError(result.error);
        next(
          new AppError('Route parameter validation failed', 400, 'VALIDATION_ERROR', {
            fieldErrors: flattened.fieldErrors,
            formErrors: flattened.formErrors,
          })
        );
        return;
      }
      validated.params = result.data;
    }

    res.locals.validated = validated;
    next();
  };
}

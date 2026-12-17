import { Router } from 'express';

import { handleGetHealth } from './health.controller';

const healthRouter = Router();

healthRouter.get('/', handleGetHealth);

export { healthRouter };

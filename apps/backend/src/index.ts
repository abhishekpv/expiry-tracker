import app from './app';
import { env } from './config/env';
import { logger } from './config/logger';

if (!process.env.VERCEL) {
  const server = app.listen(env.PORT, () => {
    logger.info(
      { port: env.PORT, env: env.NODE_ENV },
      `Backend server listening on http://localhost:${env.PORT}`
    );
  });

  const shutdown = (signal: string): void => {
    logger.info({ signal }, 'Shutting down backend server');
    server.close((err) => {
      if (err) {
        logger.error({ err }, 'Error while closing HTTP server');
        process.exit(1);
      }
      process.exit(0);
    });
  };

  process.on('SIGINT', () => shutdown('SIGINT'));
  process.on('SIGTERM', () => shutdown('SIGTERM'));
}

export default app;

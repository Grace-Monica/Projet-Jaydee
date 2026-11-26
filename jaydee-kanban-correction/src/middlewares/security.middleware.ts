import helmet from 'helmet';
import rateLimit from 'express-rate-limit';

export const securityHeaders = helmet();
// Factory: each application gets its own counter, including in integration tests.
export const createAuthLimiter = () => rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: { error: 'Too many authentication requests, try again later' },
});

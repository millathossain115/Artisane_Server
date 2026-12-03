import type { NextFunction, Request, Response } from 'express';

/**
 * Sets Cache-Control headers for public read-only GET responses.
 */
const cachePublic =
  (maxAgeSeconds = 60, staleWhileRevalidateSeconds = 300) =>
  (req: Request, res: Response, next: NextFunction) => {
    if (req.method === 'GET') {
      res.setHeader(
        'Cache-Control',
        `public, max-age=${maxAgeSeconds}, stale-while-revalidate=${staleWhileRevalidateSeconds}`,
      );
    }
    next();
  };

export default cachePublic;

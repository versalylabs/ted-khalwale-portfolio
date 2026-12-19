import type { VercelRequest, VercelResponse } from '@vercel/node';
import { clearCookie, fail, isAdmin, safeEqual, sameOrigin, sessionCookie } from './_lib.js';

// shortcut: in-memory throttle resets per serverless instance, move to the DB if this site is ever attacked
const attempts = new Map<string, { n: number; until: number }>();

export default function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method === 'GET') return res.json({ authenticated: isAdmin(req) });
  if (!sameOrigin(req)) return fail(res, 403, 'Forbidden');

  if (req.method === 'DELETE') {
    res.setHeader('Set-Cookie', clearCookie());
    return res.json({ authenticated: false });
  }

  if (req.method === 'POST') {
    const expected = process.env.ADMIN_PASSCODE;
    if (!expected) return fail(res, 500, 'Admin is not configured');

    const ip = String(req.headers['x-forwarded-for'] || 'local').split(',')[0].trim();
    const rec = attempts.get(ip);
    if (rec && rec.until > Date.now()) return fail(res, 429, 'Too many attempts. Try again in a few minutes.');

    const given = typeof req.body?.passcode === 'string' ? req.body.passcode : '';
    if (!safeEqual(given, expected)) {
      const n = (rec?.n ?? 0) + 1;
      attempts.set(ip, { n, until: n >= 5 ? Date.now() + 10 * 60 * 1000 : 0 });
      return fail(res, 401, 'Invalid admin password. Access denied.');
    }
    attempts.delete(ip);
    res.setHeader('Set-Cookie', sessionCookie());
    return res.json({ authenticated: true });
  }

  return fail(res, 405, 'Method not allowed');
}

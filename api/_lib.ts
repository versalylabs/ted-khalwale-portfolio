import { createHmac, timingSafeEqual } from 'node:crypto';
import type { VercelRequest, VercelResponse } from '@vercel/node';

const COOKIE = 'tk_admin';
const TTL_MS = 1000 * 60 * 60 * 12;

const secret = () => {
  const s = process.env.SESSION_SECRET;
  if (!s || s.length < 16) throw new Error('SESSION_SECRET missing or too short');
  return s;
};

const sign = (payload: string) => createHmac('sha256', secret()).update(payload).digest('base64url');

export const safeEqual = (a: string, b: string) => {
  const ha = createHmac('sha256', 'cmp').update(a).digest();
  const hb = createHmac('sha256', 'cmp').update(b).digest();
  return timingSafeEqual(ha, hb);
};

export const sessionCookie = (): string => {
  const exp = String(Date.now() + TTL_MS);
  const secure = process.env.VERCEL ? '; Secure' : '';
  return `${COOKIE}=${exp}.${sign(exp)}; HttpOnly; SameSite=Strict; Path=/api; Max-Age=${TTL_MS / 1000}${secure}`;
};

export const clearCookie = () => `${COOKIE}=; HttpOnly; SameSite=Strict; Path=/api; Max-Age=0`;

export const isAdmin = (req: VercelRequest): boolean => {
  const raw = (req.headers.cookie || '').split(';').map((c) => c.trim()).find((c) => c.startsWith(`${COOKIE}=`));
  if (!raw) return false;
  const [exp, sig] = raw.slice(COOKIE.length + 1).split('.');
  if (!exp || !sig || Number(exp) < Date.now()) return false;
  return safeEqual(sig, sign(exp));
};

// Same-origin only: blocks cross-site writes/logins even if a cookie were somehow sent.
export const sameOrigin = (req: VercelRequest): boolean => {
  const origin = req.headers.origin;
  return !origin || new URL(origin).host === req.headers.host;
};

export const fail = (res: VercelResponse, status: number, error: string) => res.status(status).json({ error });

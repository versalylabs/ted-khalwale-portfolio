import { neon } from '@neondatabase/serverless';
import type { VercelRequest, VercelResponse } from '@vercel/node';
import { fail, isAdmin, sameOrigin } from './_lib.js';

const KEYS = ['profile', 'projects', 'skills', 'articles'];
const MAX_BYTES = 2_000_000;

export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Cache-Control', 'no-store');
  const sql = neon(process.env.DATABASE_URL!);
  try {
    if (req.method === 'GET') {
      // Only public reads are shared. Authentication and writes remain same-origin.
      res.setHeader('Access-Control-Allow-Origin', 'https://tedkhalwale.github.io');
      const rows = await sql`SELECT key, value FROM content`;
      return res.json(Object.fromEntries(rows.map((r) => [r.key, r.value])));
    }

    if (!sameOrigin(req) || !isAdmin(req)) return fail(res, 401, 'Not authorised');

    if (req.method === 'PUT') {
      const { key, value } = req.body ?? {};
      if (!KEYS.includes(key) || value === undefined) return fail(res, 400, 'Invalid payload');
      const json = JSON.stringify(value);
      if (json.length > MAX_BYTES) return fail(res, 413, 'Content too large');
      await sql`INSERT INTO content (key, value) VALUES (${key}, ${json}::jsonb)
                ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = now()`;
      return res.json({ ok: true });
    }

    if (req.method === 'DELETE') {
      await sql`DELETE FROM content`;
      return res.json({ ok: true });
    }

    return fail(res, 405, 'Method not allowed');
  } catch (e) {
    console.error(e);
    return fail(res, 500, 'Server error');
  }
}

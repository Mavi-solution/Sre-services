// GET /api/visitors: visitor list and summary for the MaVi team (#admin page).
// Protected by the ADMIN_TOKEN environment variable: send it as "Authorization: Bearer <token>".
//
// Query params:
//   days=30         how far back to look (1-365)
//   identified=1    only visitors who left their contact details
//   format=csv      download as CSV
import crypto from 'node:crypto';
import { getPool } from '../server/db.js';
import { ensureVisitorTables } from '../server/visitors.js';

const safeEqual = (a, b) => {
  const ab = Buffer.from(String(a));
  const bb = Buffer.from(String(b));
  return ab.length === bb.length && crypto.timingSafeEqual(ab, bb);
};

const csvCell = (v) => {
  if (v === null || v === undefined) return '';
  let s = v instanceof Date ? v.toISOString() : String(v);
  if (/^[=+\-@]/.test(s)) s = `'${s}`; // stop spreadsheet formula injection
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const token = process.env.ADMIN_TOKEN;
  if (!token) {
    return res.status(503).json({ error: 'ADMIN_TOKEN is not configured on the server' });
  }
  const auth = String(req.headers.authorization || '');
  const given = auth.startsWith('Bearer ') ? auth.slice(7) : '';
  if (!given || !safeEqual(given, token)) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  const days = Math.min(Math.max(parseInt(req.query.days, 10) || 30, 1), 365);
  const identifiedOnly = req.query.identified === '1';

  try {
    await ensureVisitorTables();
    const pool = getPool();

    const visitors = await pool.query(
      `SELECT v.visitor_id, v.first_seen, v.last_seen, v.pageviews, v.country, v.region, v.city,
              v.device, v.browser, v.os, v.landing_page, v.referrer, v.utm_source, v.utm_medium,
              v.utm_campaign, v.name, v.email, v.company, v.phone, v.lead_source, v.identified_at,
              (SELECT ARRAY(
                 SELECT DISTINCT ON (pv.path) pv.path FROM page_views pv
                 WHERE pv.visitor_id = v.visitor_id
                 ORDER BY pv.path, pv.created_at DESC LIMIT 12)) AS pages
       FROM visitors v
       WHERE v.last_seen > NOW() - ($1 || ' days')::interval
         AND ($2::boolean = false OR v.email IS NOT NULL)
       ORDER BY v.identified_at DESC NULLS LAST, v.last_seen DESC
       LIMIT 1000`,
      [String(days), identifiedOnly]
    );

    if (req.query.format === 'csv') {
      const cols = [
        'last_seen', 'first_seen', 'name', 'email', 'company', 'phone', 'lead_source', 'country', 'region',
        'city', 'device', 'browser', 'os', 'pageviews', 'landing_page', 'referrer', 'utm_source', 'utm_medium',
        'utm_campaign', 'pages',
      ];
      const lines = [cols.join(',')].concat(
        visitors.rows.map((r) => cols.map((c) => csvCell(c === 'pages' ? (r.pages || []).join(' | ') : r[c])).join(','))
      );
      res.setHeader('Content-Type', 'text/csv; charset=utf-8');
      res.setHeader('Content-Disposition', `attachment; filename="mavi-visitors-${days}d.csv"`);
      return res.status(200).send(lines.join('\n'));
    }

    const [summary, countries, pages] = await Promise.all([
      pool.query(
        `SELECT COUNT(DISTINCT visitor_id)::int AS visitors, COUNT(*)::int AS pageviews
         FROM page_views WHERE created_at > NOW() - ($1 || ' days')::interval`,
        [String(days)]
      ),
      pool.query(
        `SELECT COALESCE(country, 'Unknown') AS country, COUNT(DISTINCT visitor_id)::int AS visitors
         FROM page_views WHERE created_at > NOW() - ($1 || ' days')::interval
         GROUP BY 1 ORDER BY 2 DESC LIMIT 10`,
        [String(days)]
      ),
      pool.query(
        `SELECT path, COUNT(*)::int AS views FROM page_views
         WHERE created_at > NOW() - ($1 || ' days')::interval
         GROUP BY 1 ORDER BY 2 DESC LIMIT 10`,
        [String(days)]
      ),
    ]);

    const leads = visitors.rows.filter((r) => r.email).length;

    return res.status(200).json({
      days,
      summary: { ...summary.rows[0], leads },
      countries: countries.rows,
      pages: pages.rows,
      visitors: visitors.rows,
    });
  } catch (err) {
    console.error('[visitors] failed:', err.message);
    return res.status(500).json({ error: 'Could not load visitors' });
  }
}

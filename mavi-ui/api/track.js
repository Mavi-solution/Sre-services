// POST /api/track: store a page view or link a visitor to the details they submitted.
// The browser only calls this after the visitor has accepted the consent banner.
import { getPool } from '../server/db.js';
import { readBody, EMAIL_RE } from '../server/helpers.js';
import {
  ensureVisitorTables,
  geoFromHeaders,
  hashIp,
  parseUserAgent,
  isBot,
  clip,
} from '../server/visitors.js';

const ID_RE = /^[A-Za-z0-9-]{8,64}$/;

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const ua = req.headers['user-agent'] || '';
  if (isBot(ua)) return res.status(204).end();

  const body = readBody(req);
  const visitorId = typeof body.visitor_id === 'string' && ID_RE.test(body.visitor_id) ? body.visitor_id : null;
  if (!visitorId) return res.status(400).json({ error: 'Invalid visitor id' });

  try {
    await ensureVisitorTables();
    const pool = getPool();

    if (body.type === 'pageview') {
      const path = clip(body.path, 200);
      if (!path) return res.status(400).json({ error: 'Missing path' });

      const sessionId = typeof body.session_id === 'string' && ID_RE.test(body.session_id) ? body.session_id : null;
      const geo = geoFromHeaders(req.headers);
      const { device, browser, os } = parseUserAgent(ua);
      const referrer = clip(body.referrer, 500);

      await pool.query(
        `INSERT INTO page_views (visitor_id, session_id, path, title, referrer, country, region, city)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
        [visitorId, sessionId, path, clip(body.title, 200), referrer, geo.country, geo.region, geo.city]
      );

      await pool.query(
        `INSERT INTO visitors (visitor_id, pageviews, country, region, city, timezone, language, device, browser, os,
                               landing_page, referrer, utm_source, utm_medium, utm_campaign, ip_hash)
         VALUES ($1, 1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15)
         ON CONFLICT (visitor_id) DO UPDATE SET
           last_seen    = NOW(),
           pageviews    = visitors.pageviews + 1,
           country      = COALESCE(EXCLUDED.country, visitors.country),
           region       = COALESCE(EXCLUDED.region, visitors.region),
           city         = COALESCE(EXCLUDED.city, visitors.city),
           device       = EXCLUDED.device,
           browser      = EXCLUDED.browser,
           os           = EXCLUDED.os,
           referrer     = COALESCE(visitors.referrer, EXCLUDED.referrer),
           utm_source   = COALESCE(visitors.utm_source, EXCLUDED.utm_source),
           utm_medium   = COALESCE(visitors.utm_medium, EXCLUDED.utm_medium),
           utm_campaign = COALESCE(visitors.utm_campaign, EXCLUDED.utm_campaign),
           ip_hash      = EXCLUDED.ip_hash`,
        [
          visitorId,
          geo.country,
          geo.region,
          geo.city,
          clip(body.timezone, 60),
          clip(body.language, 20),
          device,
          browser,
          os,
          path,
          referrer,
          clip(body.utm_source, 100),
          clip(body.utm_medium, 100),
          clip(body.utm_campaign, 100),
          hashIp(req.headers),
        ]
      );
      return res.status(204).end();
    }

    if (body.type === 'identify') {
      const email = clip(body.email, 200);
      if (email && !EMAIL_RE.test(email)) return res.status(400).json({ error: 'Invalid email' });
      const source = body.source === 'chatbot' ? 'chatbot' : 'contact_form';

      await pool.query(
        `INSERT INTO visitors (visitor_id, name, email, company, phone, lead_source, identified_at)
         VALUES ($1, $2, $3, $4, $5, $6, NOW())
         ON CONFLICT (visitor_id) DO UPDATE SET
           name          = COALESCE(EXCLUDED.name, visitors.name),
           email         = COALESCE(EXCLUDED.email, visitors.email),
           company       = COALESCE(EXCLUDED.company, visitors.company),
           phone         = COALESCE(EXCLUDED.phone, visitors.phone),
           lead_source   = EXCLUDED.lead_source,
           identified_at = NOW(),
           last_seen     = NOW()`,
        [visitorId, clip(body.name, 120), email, clip(body.company, 160), clip(body.phone, 40), source]
      );
      return res.status(204).end();
    }

    return res.status(400).json({ error: 'Unknown event type' });
  } catch (err) {
    console.error('[track] failed:', err.message);
    // Analytics must never break the site: report failure without detail.
    return res.status(500).json({ error: 'Tracking unavailable' });
  }
}

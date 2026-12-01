// Visitor-tracking storage (Postgres). Tables are created on first use.
import crypto from 'node:crypto';
import { getPool } from './db.js';

export function ensureVisitorTables() {
  if (!globalThis.__maviVisitorSchema) {
    globalThis.__maviVisitorSchema = getPool()
      .query(`
        CREATE TABLE IF NOT EXISTS visitors (
          visitor_id    TEXT PRIMARY KEY,
          first_seen    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          last_seen     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          pageviews     INTEGER NOT NULL DEFAULT 0,
          country       TEXT,
          region        TEXT,
          city          TEXT,
          timezone      TEXT,
          language      TEXT,
          device        TEXT,
          browser       TEXT,
          os            TEXT,
          landing_page  TEXT,
          referrer      TEXT,
          utm_source    TEXT,
          utm_medium    TEXT,
          utm_campaign  TEXT,
          ip_hash       TEXT,
          name          TEXT,
          email         TEXT,
          company       TEXT,
          phone         TEXT,
          lead_source   TEXT,
          identified_at TIMESTAMPTZ
        );
        CREATE TABLE IF NOT EXISTS page_views (
          id          BIGSERIAL PRIMARY KEY,
          visitor_id  TEXT NOT NULL,
          session_id  TEXT,
          path        TEXT NOT NULL,
          title       TEXT,
          referrer    TEXT,
          country     TEXT,
          region      TEXT,
          city        TEXT,
          created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
        CREATE INDEX IF NOT EXISTS page_views_visitor_idx ON page_views (visitor_id, created_at DESC);
        CREATE INDEX IF NOT EXISTS page_views_created_idx ON page_views (created_at DESC);
        CREATE INDEX IF NOT EXISTS visitors_last_seen_idx ON visitors (last_seen DESC);
      `)
      .catch((err) => {
        globalThis.__maviVisitorSchema = null;
        throw err;
      });
  }
  return globalThis.__maviVisitorSchema;
}

// Location from Vercel's edge geolocation headers (no third-party lookup needed).
export function geoFromHeaders(headers) {
  const decode = (v) => {
    if (!v) return null;
    try {
      return decodeURIComponent(String(v)).slice(0, 80);
    } catch {
      return String(v).slice(0, 80);
    }
  };
  return {
    country: decode(headers['x-vercel-ip-country']),
    region: decode(headers['x-vercel-ip-country-region']),
    city: decode(headers['x-vercel-ip-city']),
  };
}

// We never store raw IP addresses: only a salted hash, to count repeat visits from the same network.
export function hashIp(headers) {
  const ip = String(headers['x-forwarded-for'] || headers['x-real-ip'] || '')
    .split(',')[0]
    .trim();
  if (!ip) return null;
  const salt = process.env.TRACKING_SALT || 'mavi-default-salt';
  return crypto.createHash('sha256').update(`${salt}:${ip}`).digest('hex').slice(0, 32);
}

export function parseUserAgent(ua = '') {
  const s = String(ua);
  const device = /iPad|Tablet/i.test(s) ? 'Tablet' : /Mobi|Android|iPhone/i.test(s) ? 'Mobile' : 'Desktop';
  const browser = /Edg\//.test(s)
    ? 'Edge'
    : /OPR\/|Opera/.test(s)
    ? 'Opera'
    : /Chrome\//.test(s)
    ? 'Chrome'
    : /Firefox\//.test(s)
    ? 'Firefox'
    : /Safari\//.test(s)
    ? 'Safari'
    : 'Other';
  const os = /Windows/.test(s)
    ? 'Windows'
    : /iPhone|iPad|iOS/.test(s)
    ? 'iOS'
    : /Mac OS X|Macintosh/.test(s)
    ? 'macOS'
    : /Android/.test(s)
    ? 'Android'
    : /Linux/.test(s)
    ? 'Linux'
    : 'Other';
  return { device, browser, os };
}

export const isBot = (ua = '') =>
  /bot|crawl|spider|slurp|headless|lighthouse|preview|facebookexternalhit|vercel-screenshot/i.test(String(ua));

export const clip = (value, max) => (typeof value === 'string' ? value.trim().slice(0, max) : null) || null;

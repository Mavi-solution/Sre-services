// First-party visitor tracking. Nothing is sent until the visitor accepts the consent banner.
//
// - pageview: which page, when, from which referrer / campaign. Location (country, region, city)
//   is added on the server from Vercel's IP geolocation headers.
// - identify: links the anonymous visitor to the name/email they type into the contact form or
//   chatbot, so the team can follow up with someone who has asked to be contacted.

import { apiUrl } from '../config/api';

const CONSENT_KEY = 'mavi-consent';
const VISITOR_KEY = 'mavi-vid';
const SESSION_KEY = 'mavi-sid';
const ATTRIBUTION_KEY = 'mavi-attr';

export type Consent = 'granted' | 'denied' | null;

const safeGet = (store: Storage | undefined, key: string): string | null => {
  try {
    return store ? store.getItem(key) : null;
  } catch {
    return null;
  }
};

const safeSet = (store: Storage | undefined, key: string, value: string) => {
  try {
    store?.setItem(key, value);
  } catch {
    /* storage unavailable */
  }
};

const local = typeof window !== 'undefined' ? window.localStorage : undefined;
const session = typeof window !== 'undefined' ? window.sessionStorage : undefined;

const newId = () =>
  typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;

export const getConsent = (): Consent => {
  const v = safeGet(local, CONSENT_KEY);
  return v === 'granted' || v === 'denied' ? v : null;
};

export const setConsent = (value: 'granted' | 'denied') => {
  safeSet(local, CONSENT_KEY, value);
  (window as any).gtag?.('consent', 'update', { analytics_storage: value });
  if (value === 'granted') trackPageView();
};

const visitorId = () => {
  let id = safeGet(local, VISITOR_KEY);
  if (!id) {
    id = newId();
    safeSet(local, VISITOR_KEY, id);
  }
  return id;
};

const sessionId = () => {
  let id = safeGet(session, SESSION_KEY);
  if (!id) {
    id = newId();
    safeSet(session, SESSION_KEY, id);
  }
  return id;
};

// Referrer and UTM tags from the first page of the visit.
const attribution = () => {
  const saved = safeGet(session, ATTRIBUTION_KEY);
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch {
      /* fall through */
    }
  }
  const params = new URLSearchParams(window.location.search);
  const attr = {
    referrer: document.referrer && !document.referrer.startsWith(window.location.origin) ? document.referrer : '',
    utm_source: params.get('utm_source') || '',
    utm_medium: params.get('utm_medium') || '',
    utm_campaign: params.get('utm_campaign') || '',
  };
  safeSet(session, ATTRIBUTION_KEY, JSON.stringify(attr));
  return attr;
};

const send = (payload: Record<string, unknown>) => {
  try {
    fetch(apiUrl('/api/track'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      keepalive: true,
    }).catch(() => {});
  } catch {
    /* never break the page for analytics */
  }
};

let lastPath = '';

export const trackPageView = () => {
  if (getConsent() !== 'granted') return;
  const path = window.location.hash || '#home';
  if (path === lastPath) return; // avoid double counting the same page
  lastPath = path;
  if (path === '#admin') return; // don't track the admin page

  send({
    type: 'pageview',
    visitor_id: visitorId(),
    session_id: sessionId(),
    path,
    title: document.title,
    language: navigator.language,
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    screen: `${window.screen.width}x${window.screen.height}`,
    ...attribution(),
  });
};

export const identifyVisitor = (details: {
  name?: string;
  email?: string;
  company?: string;
  phone?: string;
  source: 'contact_form' | 'chatbot';
}) => {
  if (getConsent() !== 'granted') return;
  send({ type: 'identify', visitor_id: visitorId(), ...details });
};

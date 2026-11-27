import React, { useCallback, useEffect, useState } from 'react';
import { apiUrl } from '../config/api';

// Private page for the MaVi team at #admin. Needs the ADMIN_TOKEN set in Vercel.

interface VisitorRow {
  visitor_id: string;
  first_seen: string;
  last_seen: string;
  pageviews: number;
  country: string | null;
  region: string | null;
  city: string | null;
  device: string | null;
  browser: string | null;
  os: string | null;
  landing_page: string | null;
  referrer: string | null;
  utm_source: string | null;
  utm_campaign: string | null;
  name: string | null;
  email: string | null;
  company: string | null;
  phone: string | null;
  lead_source: string | null;
  pages: string[] | null;
}

interface VisitorData {
  days: number;
  summary: { visitors: number; pageviews: number; leads: number };
  countries: { country: string; visitors: number }[];
  pages: { path: string; views: number }[];
  visitors: VisitorRow[];
}

const TOKEN_KEY = 'mavi-admin-token';

const readToken = () => {
  try {
    return sessionStorage.getItem(TOKEN_KEY) || '';
  } catch {
    return '';
  }
};

const fmt = (iso: string) => new Date(iso).toLocaleString();

const flag = (cc: string | null) =>
  cc && /^[A-Z]{2}$/.test(cc)
    ? String.fromCodePoint(...cc.split('').map((c) => 127397 + c.charCodeAt(0)))
    : '🌐';

const source = (r: VisitorRow) => {
  if (r.utm_source) return `${r.utm_source}${r.utm_campaign ? ` / ${r.utm_campaign}` : ''}`;
  if (r.referrer) {
    try {
      return new URL(r.referrer).hostname.replace(/^www\./, '');
    } catch {
      return r.referrer;
    }
  }
  return 'Direct';
};

export const AdminVisitors: React.FC = () => {
  const [token, setToken] = useState(readToken);
  const [input, setInput] = useState('');
  const [days, setDays] = useState(30);
  const [identifiedOnly, setIdentifiedOnly] = useState(false);
  const [data, setData] = useState<VisitorData | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const load = useCallback(async () => {
    if (!token) return;
    setLoading(true);
    setError('');
    try {
      const res = await fetch(apiUrl(`/api/visitors?days=${days}${identifiedOnly ? '&identified=1' : ''}`), {
        headers: { Authorization: `Bearer ${token}` },
      });
      const body = await res.json().catch(() => null);
      if (!res.ok) {
        if (res.status === 401) {
          setToken('');
          try {
            sessionStorage.removeItem(TOKEN_KEY);
          } catch {
            /* ignore */
          }
        }
        throw new Error(body?.error || `Request failed (${res.status})`);
      }
      setData(body);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not load visitors');
    } finally {
      setLoading(false);
    }
  }, [token, days, identifiedOnly]);

  useEffect(() => {
    load();
  }, [load]);

  const downloadCsv = async () => {
    const res = await fetch(
      apiUrl(`/api/visitors?days=${days}&format=csv${identifiedOnly ? '&identified=1' : ''}`),
      { headers: { Authorization: `Bearer ${token}` } }
    );
    if (!res.ok) return setError('CSV download failed');
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `mavi-visitors-${days}d.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!token) {
    return (
      <div className="pt-40 pb-32 px-6 bg-slate-50 dark:bg-void-navy min-h-[70vh]">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            try {
              sessionStorage.setItem(TOKEN_KEY, input);
            } catch {
              /* ignore */
            }
            setToken(input);
          }}
          className="max-w-sm mx-auto rounded-3xl bg-white dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 p-8 shadow-xl"
        >
          <h1 className="text-2xl font-black text-slate-900 dark:text-white mb-2">Visitor insights</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">Enter the admin token to continue.</p>
          {error && <p className="text-sm text-red-500 mb-4">{error}</p>}
          <input
            type="password"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Admin token"
            autoComplete="current-password"
            className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white mb-4"
          />
          <button className="w-full px-4 py-3 rounded-xl bg-gradient-to-r from-[#42E695] to-[#3BB2B8] text-slate-950 font-black uppercase tracking-widest text-xs">
            Open
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="pt-28 pb-24 px-4 md:px-8 bg-slate-50 dark:bg-void-navy min-h-screen">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-black text-slate-900 dark:text-white">Visitor insights</h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Visitors who accepted analytics. Leads are visitors who sent the contact form or chatbot.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <select
              value={days}
              onChange={(e) => setDays(Number(e.target.value))}
              className="px-3 py-2 rounded-xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 text-sm text-slate-900 dark:text-white"
            >
              {[1, 7, 30, 90, 365].map((d) => (
                <option key={d} value={d}>
                  Last {d} {d === 1 ? 'day' : 'days'}
                </option>
              ))}
            </select>
            <label className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
              <input type="checkbox" checked={identifiedOnly} onChange={(e) => setIdentifiedOnly(e.target.checked)} />
              Leads only
            </label>
            <button onClick={load} className="px-4 py-2 rounded-xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 text-sm font-bold text-slate-900 dark:text-white">
              {loading ? 'Loading…' : 'Refresh'}
            </button>
            <button onClick={downloadCsv} className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#42E695] to-[#3BB2B8] text-slate-950 text-sm font-black">
              Download CSV
            </button>
          </div>
        </div>

        {error && <p className="mb-6 text-sm text-red-500">{error}</p>}

        {data && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              {[
                { label: 'Visitors', value: data.summary.visitors },
                { label: 'Page views', value: data.summary.pageviews },
                { label: 'Leads (with contact details)', value: data.summary.leads },
              ].map((s) => (
                <div key={s.label} className="rounded-2xl bg-white dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 p-6">
                  <div className="text-3xl font-black text-slate-900 dark:text-white">{s.value}</div>
                  <div className="text-xs font-semibold text-slate-500">{s.label}</div>
                </div>
              ))}
            </div>

            <div className="grid md:grid-cols-2 gap-4 mb-8">
              <div className="rounded-2xl bg-white dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 p-6">
                <h2 className="text-xs font-black uppercase tracking-widest text-slate-500 mb-4">Top countries</h2>
                {data.countries.map((c) => (
                  <div key={c.country} className="flex justify-between text-sm py-1 text-slate-700 dark:text-slate-200">
                    <span>{flag(c.country)} {c.country}</span>
                    <span className="font-bold">{c.visitors}</span>
                  </div>
                ))}
                {data.countries.length === 0 && <p className="text-sm text-slate-500">No data yet.</p>}
              </div>
              <div className="rounded-2xl bg-white dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 p-6">
                <h2 className="text-xs font-black uppercase tracking-widest text-slate-500 mb-4">Top pages</h2>
                {data.pages.map((p) => (
                  <div key={p.path} className="flex justify-between text-sm py-1 text-slate-700 dark:text-slate-200">
                    <span className="truncate mr-4">{p.path}</span>
                    <span className="font-bold">{p.views}</span>
                  </div>
                ))}
                {data.pages.length === 0 && <p className="text-sm text-slate-500">No data yet.</p>}
              </div>
            </div>

            <div className="rounded-2xl bg-white dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-[10px] uppercase tracking-widest text-slate-500 border-b border-slate-200 dark:border-white/10">
                    {['Last seen', 'Contact', 'Location', 'Device', 'Source', 'Views', 'Pages visited'].map((h) => (
                      <th key={h} className="px-4 py-3 font-black">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {data.visitors.map((r) => (
                    <tr key={r.visitor_id} className="border-b border-slate-100 dark:border-white/5 align-top text-slate-700 dark:text-slate-200">
                      <td className="px-4 py-3 whitespace-nowrap">{fmt(r.last_seen)}</td>
                      <td className="px-4 py-3">
                        {r.email ? (
                          <div>
                            <div className="font-bold text-slate-900 dark:text-white">{r.name || '—'}</div>
                            <a href={`mailto:${r.email}`} className="text-blue-600 dark:text-[#42E695] underline">{r.email}</a>
                            {r.company && <div className="text-xs text-slate-500">{r.company}</div>}
                            {r.phone && <div className="text-xs text-slate-500">{r.phone}</div>}
                            <div className="text-[10px] uppercase tracking-widest text-slate-400 mt-1">via {r.lead_source?.replace('_', ' ')}</div>
                          </div>
                        ) : (
                          <span className="text-slate-400">Anonymous</span>
                        )}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        {flag(r.country)} {[r.city, r.region, r.country].filter(Boolean).join(', ') || 'Unknown'}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">{[r.device, r.browser, r.os].filter(Boolean).join(' · ')}</td>
                      <td className="px-4 py-3">{source(r)}</td>
                      <td className="px-4 py-3 font-bold">{r.pageviews}</td>
                      <td className="px-4 py-3 text-xs text-slate-500 max-w-xs">{(r.pages || []).join(', ')}</td>
                    </tr>
                  ))}
                  {data.visitors.length === 0 && (
                    <tr>
                      <td colSpan={7} className="px-4 py-10 text-center text-slate-500">No visitors in this period yet.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

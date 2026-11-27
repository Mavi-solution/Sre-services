import React, { useEffect, useState } from 'react';
import { getConsent, setConsent } from '../lib/tracking';

interface ConsentBannerProps {
  onPrivacyClick: () => void;
}

export const ConsentBanner: React.FC<ConsentBannerProps> = ({ onPrivacyClick }) => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // Ask after a short delay so the banner doesn't compete with the page loading.
    if (getConsent() !== null) return;
    const t = setTimeout(() => setOpen(true), 1200);
    return () => clearTimeout(t);
  }, []);

  if (!open) return null;

  const choose = (value: 'granted' | 'denied') => {
    setConsent(value);
    setOpen(false);
  };

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Cookie and analytics consent"
      className="fixed bottom-4 left-4 right-4 md:left-6 md:right-auto md:max-w-md z-[70] rounded-2xl bg-white dark:bg-[#0A1424] border border-slate-200 dark:border-white/10 shadow-2xl p-5"
    >
      <div className="flex items-start gap-3 mb-4">
        <span className="w-9 h-9 shrink-0 rounded-xl bg-gradient-to-br from-[#42E695] to-[#2E7CF6] flex items-center justify-center">
          <i className="fa-solid fa-cookie-bite text-slate-950 text-sm"></i>
        </span>
        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          We'd like to understand which pages are useful and roughly where our visitors are (country and
          city). We never sell your data.{' '}
          <button onClick={onPrivacyClick} className="underline font-semibold text-slate-900 dark:text-white">
            Privacy policy
          </button>
        </p>
      </div>
      <div className="flex gap-3">
        <button
          onClick={() => choose('granted')}
          className="flex-1 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#42E695] to-[#3BB2B8] text-slate-950 font-black text-xs uppercase tracking-widest"
        >
          Accept
        </button>
        <button
          onClick={() => choose('denied')}
          className="flex-1 px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-200 font-bold text-xs uppercase tracking-widest"
        >
          Decline
        </button>
      </div>
    </div>
  );
};

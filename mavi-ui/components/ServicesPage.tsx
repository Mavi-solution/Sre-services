import React from 'react';
import { services } from '../data/services';

const goTo = (hash: string) => {
  window.location.hash = hash;
};

export const ServicesPage: React.FC = () => {
  const featured = services.find((s) => s.featured);
  const rest = services.filter((s) => !s.featured);

  return (
    <div className="pt-28 pb-24 bg-slate-50 dark:bg-void-navy transition-colors duration-300">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute -top-20 left-1/4 w-[500px] h-[500px] bg-blue-500/10 blur-[140px] rounded-full pointer-events-none"></div>
        <div className="absolute top-10 right-1/4 w-[400px] h-[400px] bg-[#42E695]/10 blur-[140px] rounded-full pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10 text-center py-12">
          <h1 className="text-[10px] font-black text-blue-600 dark:text-blue-400 uppercase tracking-[0.4em] mb-4">
            Our Services
          </h1>
          <p className="text-4xl md:text-6xl font-black text-slate-900 dark:text-white tracking-tight leading-tight mb-6">
            Reliability, delivered <span className="text-moving-gradient">around the clock</span>
          </p>
          <p className="text-lg text-slate-600 dark:text-slate-300 max-w-3xl mx-auto leading-relaxed">
            From 24/7 SRE support to a dedicated Offshore Development Center, we keep your platforms
            fast, secure and online, including the hours when your own team is asleep.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Featured: ODC */}
        {featured && (
          <button
            onClick={() => goTo(`#services/${featured.slug}`)}
            className="group w-full text-left relative rounded-[32px] p-[2px] mb-12 bg-gradient-to-r from-[#42E695] via-[#3BB2B8] to-[#2E7CF6] shadow-2xl shadow-green-500/10"
          >
            <div className="rounded-[30px] bg-white dark:bg-[#07111F] p-8 md:p-12 grid lg:grid-cols-[1.3fr_1fr] gap-10 items-center">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#42E695]/10 border border-[#42E695]/30 rounded-full mb-5">
                  <i className="fa-solid fa-star text-[10px] text-green-600 dark:text-[#42E695]"></i>
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-green-600 dark:text-[#42E695]">
                    Featured Model
                  </span>
                </div>
                <h2 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white tracking-tight mb-4">
                  {featured.title}
                </h2>
                <p className="text-xl font-semibold text-slate-700 dark:text-slate-200 mb-4">{featured.tagline}</p>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-6">{featured.short}</p>
                <span className="inline-flex items-center gap-2 text-[11px] font-black uppercase tracking-[0.2em] text-blue-600 dark:text-[#42E695]">
                  Explore the ODC model
                  <i className="fa-solid fa-arrow-right-long transition-transform group-hover:translate-x-2"></i>
                </span>
              </div>
              <SunsetMini />
            </div>
          </button>
        )}

        {/* All other services */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rest.map((s) => {
            const green = s.color === 'green';
            return (
              <button
                key={s.slug}
                onClick={() => goTo(`#services/${s.slug}`)}
                className="group text-left flex flex-col rounded-[28px] bg-white dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 p-8 hover:-translate-y-1 hover:shadow-2xl hover:border-blue-500/40 transition-all duration-300"
              >
                <div
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center text-xl mb-6 ${
                    green
                      ? 'bg-green-500/10 text-green-600 dark:text-green-400'
                      : 'bg-blue-500/10 text-blue-600 dark:text-blue-400'
                  }`}
                >
                  <i className={`fa-solid ${s.icon}`}></i>
                </div>
                <h3 className="text-xl font-black text-slate-900 dark:text-white mb-2 tracking-tight">{s.title}</h3>
                <p className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3">{s.tagline}</p>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-6 flex-grow">{s.short}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {s.highlights.slice(0, 3).map((h) => (
                    <span
                      key={h.label}
                      className="px-3 py-1 rounded-full bg-slate-100 dark:bg-white/5 text-[10px] font-black uppercase tracking-widest text-slate-500 dark:text-slate-400"
                    >
                      {h.value}
                    </span>
                  ))}
                </div>
                <span className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-500 group-hover:text-blue-600 dark:group-hover:text-white transition-colors">
                  View details
                  <i className="fa-solid fa-arrow-right-long transition-transform group-hover:translate-x-2"></i>
                </span>
              </button>
            );
          })}
        </div>

        {/* CTA */}
        <div className="mt-16 rounded-[32px] bg-slate-900 dark:bg-white/[0.04] border border-slate-800 dark:border-white/10 p-10 md:p-14 text-center">
          <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight mb-4">Not sure where to start?</h2>
          <p className="text-slate-300 max-w-2xl mx-auto mb-8">
            Tell us about your platform and the hours you need covered. We'll recommend the right mix of
            services, free of charge.
          </p>
          <button
            onClick={() => goTo('#contact-page')}
            className="px-10 py-4 bg-gradient-to-r from-[#42E695] to-[#3BB2B8] text-slate-950 font-black rounded-xl hover:scale-105 transition-all duration-300 uppercase tracking-[0.1em] text-sm"
          >
            Book a Free Consultation
          </button>
        </div>
      </div>
    </div>
  );
};

// Small day/night visual for the featured ODC card.
const SunsetMini: React.FC = () => (
  <div className="rounded-2xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 p-6">
    <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-slate-500 mb-3">
      <span>
        <i className="fa-solid fa-sun text-amber-500 mr-1"></i> Your day
      </span>
      <span>
        Your night <i className="fa-solid fa-moon text-blue-400 ml-1"></i>
      </span>
    </div>
    <div className="flex h-10 rounded-xl overflow-hidden text-[10px] font-black uppercase tracking-wider">
      <div className="flex-[9] bg-amber-400/80 text-slate-900 flex items-center justify-center">Your team</div>
      <div className="flex-[15] bg-gradient-to-r from-[#42E695] to-[#2E7CF6] text-slate-950 flex items-center justify-center">
        MaVi ODC on duty
      </div>
    </div>
    <p className="text-xs text-slate-500 dark:text-slate-400 mt-4 leading-relaxed">
      When your team signs off, ours takes over: monitoring, on-call, deployments and development keep
      going, with a handover waiting for you in the morning.
    </p>
  </div>
);

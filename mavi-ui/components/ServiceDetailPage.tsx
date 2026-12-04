import React, { useState } from 'react';
import { getService, services } from '../data/services';
import { ODC_ADDRESS_LINES, ODC_MAP_URL } from '../config/company';

interface ServiceDetailPageProps {
  slug: string;
}

const goTo = (hash: string) => {
  window.location.hash = hash;
};

export const ServiceDetailPage: React.FC<ServiceDetailPageProps> = ({ slug }) => {
  const service = getService(slug);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  if (!service) {
    return (
      <div className="pt-40 pb-32 text-center bg-slate-50 dark:bg-void-navy">
        <h1 className="text-3xl font-black text-slate-900 dark:text-white mb-4">Service not found</h1>
        <button onClick={() => goTo('#services')} className="text-blue-600 dark:text-[#42E695] font-bold">
          See all services
        </button>
      </div>
    );
  }

  const green = service.color === 'green';
  const others = services.filter((s) => s.slug !== service.slug).slice(0, 3);
  const isOdc = service.slug === 'offshore-development-center';

  return (
    <div className="pt-24 pb-24 bg-slate-50 dark:bg-void-navy transition-colors duration-300">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute -top-20 left-1/3 w-[500px] h-[500px] bg-blue-500/10 blur-[140px] rounded-full pointer-events-none"></div>
        <div className="absolute top-0 right-10 w-[400px] h-[400px] bg-[#42E695]/10 blur-[140px] rounded-full pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10 py-12">
          <nav className="text-[11px] font-bold text-slate-500 mb-8">
            <button onClick={() => goTo('')} className="hover:text-blue-600 dark:hover:text-white">Home</button>
            <span className="mx-2">/</span>
            <button onClick={() => goTo('#services')} className="hover:text-blue-600 dark:hover:text-white">Services</button>
            <span className="mx-2">/</span>
            <span className="text-slate-700 dark:text-slate-300">{service.title}</span>
          </nav>

          <div className="grid lg:grid-cols-[1.4fr_1fr] gap-12 items-start">
            <div>
              <div
                className={`w-16 h-16 rounded-2xl flex items-center justify-center text-2xl mb-6 ${
                  green ? 'bg-green-500/10 text-green-600 dark:text-green-400' : 'bg-blue-500/10 text-blue-600 dark:text-blue-400'
                }`}
              >
                <i className={`fa-solid ${service.icon}`}></i>
              </div>
              <h1 className="text-[11px] font-black text-blue-600 dark:text-blue-400 uppercase tracking-[0.3em] mb-3">
                {service.title}
              </h1>
              <p className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white tracking-tight leading-tight mb-6">
                {service.tagline}
              </p>
              {service.overview.map((p) => (
                <p key={p.slice(0, 20)} className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                  {p}
                </p>
              ))}
              <div className="flex flex-col sm:flex-row gap-4 mt-8">
                <button
                  onClick={() => goTo('#contact-page')}
                  className="px-8 py-4 bg-gradient-to-r from-[#42E695] to-[#3BB2B8] text-slate-950 font-black rounded-xl hover:scale-105 transition-all duration-300 uppercase tracking-[0.1em] text-sm shadow-xl shadow-green-500/20"
                >
                  {isOdc ? 'Build My ODC Team' : 'Get a Free Consultation'}
                </button>
                <button
                  onClick={() => goTo('#services')}
                  className="px-8 py-4 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/15 text-slate-900 dark:text-white font-bold rounded-xl hover:bg-slate-100 dark:hover:bg-white/10 transition-all uppercase text-[12px] tracking-widest"
                >
                  All Services
                </button>
              </div>
            </div>

            {/* Ideal for */}
            <div className="rounded-3xl bg-white dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 p-8 shadow-xl">
              <h2 className="text-[11px] font-black uppercase tracking-[0.25em] text-slate-500 dark:text-slate-400 mb-5">
                Ideal For
              </h2>
              <ul className="space-y-4">
                {service.idealFor.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-slate-700 dark:text-slate-200">
                    <i className="fa-solid fa-circle-check text-[#42E695] mt-1"></i>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Highlights */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-14">
            {service.highlights.map((h) => (
              <div
                key={h.label}
                className="rounded-2xl bg-white dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 p-6"
              >
                <div className="text-2xl md:text-3xl font-black text-moving-gradient mb-1">{h.value}</div>
                <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">{h.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {isOdc && <SunsetCoverage />}

        {/* Capabilities */}
        <section className="py-14">
          <SectionTitle label="What We Do" title="What's included" />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {service.capabilities.map((c) => (
              <div
                key={c.title}
                className="rounded-3xl bg-white dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 p-7 hover:border-blue-500/40 hover:shadow-xl transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#42E695]/20 to-[#2E7CF6]/20 flex items-center justify-center mb-5">
                  <i className={`fa-solid ${c.icon} text-[#2E7CF6] dark:text-[#42E695]`}></i>
                </div>
                <h3 className="text-lg font-black text-slate-900 dark:text-white mb-2">{c.title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{c.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {isOdc && <EngagementModels />}

        {isOdc && <OdcLocation />}

        {/* Process */}
        <section className="py-14">
          <SectionTitle label="How It Works" title="Our process" />
          <div className="grid md:grid-cols-4 gap-6 relative">
            {service.process.map((step, i) => (
              <div
                key={step.title}
                className="relative rounded-3xl bg-white dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 p-7"
              >
                <div className="text-4xl font-black text-moving-gradient mb-3">{String(i + 1).padStart(2, '0')}</div>
                <h3 className="text-lg font-black text-slate-900 dark:text-white mb-2">{step.title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Benefits + tools */}
        <section className="py-14 grid lg:grid-cols-2 gap-8">
          <div className="rounded-3xl bg-slate-900 dark:bg-white/[0.04] border border-slate-800 dark:border-white/10 p-8 md:p-10">
            <h2 className="text-[11px] font-black uppercase tracking-[0.25em] text-[#42E695] mb-6">Business Benefits</h2>
            <ul className="space-y-4">
              {service.benefits.map((b) => (
                <li key={b} className="flex items-start gap-3 text-slate-100">
                  <i className="fa-solid fa-arrow-trend-up text-[#42E695] mt-1"></i>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl bg-white dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 p-8 md:p-10">
            <h2 className="text-[11px] font-black uppercase tracking-[0.25em] text-slate-500 dark:text-slate-400 mb-6">
              Tools & Technologies
            </h2>
            <div className="flex flex-wrap gap-3">
              {service.tools.map((t) => (
                <span
                  key={t}
                  className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-sm font-semibold text-slate-700 dark:text-slate-200"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-14">
          <SectionTitle label="FAQ" title="Common questions" />
          <div className="max-w-3xl space-y-3">
            {service.faqs.map((f, i) => (
              <div
                key={f.q}
                className="rounded-2xl bg-white dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between gap-4 text-left px-6 py-5 font-bold text-slate-900 dark:text-white"
                  aria-expanded={openFaq === i}
                >
                  {f.q}
                  <i className={`fa-solid fa-chevron-down text-xs text-slate-400 transition-transform ${openFaq === i ? 'rotate-180' : ''}`}></i>
                </button>
                {openFaq === i && (
                  <p className="px-6 pb-5 text-slate-600 dark:text-slate-400 leading-relaxed">{f.a}</p>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="rounded-[32px] p-[2px] bg-gradient-to-r from-[#42E695] via-[#3BB2B8] to-[#2E7CF6] my-8">
          <div className="rounded-[30px] bg-white dark:bg-[#07111F] p-10 md:p-14 text-center">
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white tracking-tight mb-4">
              Ready to talk about {service.title}?
            </h2>
            <p className="text-slate-600 dark:text-slate-300 max-w-2xl mx-auto mb-8">
              Book a free consultation. We'll review your setup and suggest a plan that fits your team,
              your hours and your budget.
            </p>
            <button
              onClick={() => goTo('#contact-page')}
              className="px-10 py-4 bg-gradient-to-r from-[#42E695] to-[#3BB2B8] text-slate-950 font-black rounded-xl hover:scale-105 transition-all duration-300 uppercase tracking-[0.1em] text-sm"
            >
              Talk to an Expert
            </button>
          </div>
        </section>

        {/* Other services */}
        <section className="py-14">
          <SectionTitle label="Explore More" title="Other services" />
          <div className="grid md:grid-cols-3 gap-6">
            {others.map((s) => (
              <button
                key={s.slug}
                onClick={() => goTo(`#services/${s.slug}`)}
                className="group text-left rounded-3xl bg-white dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 p-7 hover:-translate-y-1 hover:shadow-xl transition-all"
              >
                <i className={`fa-solid ${s.icon} text-xl text-blue-600 dark:text-[#42E695] mb-4`}></i>
                <h3 className="text-lg font-black text-slate-900 dark:text-white mb-2">{s.title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">{s.tagline}</p>
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-500 group-hover:text-blue-600 dark:group-hover:text-white">
                  View details <i className="fa-solid fa-arrow-right-long ml-1"></i>
                </span>
              </button>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

const SectionTitle: React.FC<{ label: string; title: string }> = ({ label, title }) => (
  <div className="mb-8">
    <h2 className="text-[10px] font-black text-blue-600 dark:text-blue-400 uppercase tracking-[0.4em] mb-3">{label}</h2>
    <p className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white tracking-tight">{title}</p>
  </div>
);

// Where the ODC team works from.
const OdcLocation: React.FC = () => (
  <section className="py-14">
    <SectionTitle label="Our ODC" title="Where your offshore team works" />
    <div className="rounded-3xl bg-white dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 p-8 md:p-10 flex flex-col md:flex-row md:items-center gap-8">
      <div className="w-16 h-16 shrink-0 rounded-2xl bg-gradient-to-br from-[#42E695]/20 to-[#2E7CF6]/20 flex items-center justify-center">
        <i className="fa-solid fa-location-dot text-2xl text-[#2E7CF6] dark:text-[#42E695]"></i>
      </div>
      <address className="not-italic flex-grow">
        <span className="block text-[10px] font-black uppercase tracking-[0.25em] text-slate-500 dark:text-slate-400 mb-2">
          MaVi Offshore Development Center · Chennai, India
        </span>
        {ODC_ADDRESS_LINES.map((line) => (
          <span key={line} className="block text-lg font-bold text-slate-900 dark:text-white">
            {line}
          </span>
        ))}
      </address>
      <a
        href={ODC_MAP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-slate-200 dark:border-white/10 text-sm font-black text-slate-700 dark:text-slate-200 hover:border-blue-500/40 hover:text-blue-600 dark:hover:text-white transition-colors"
      >
        <i className="fa-solid fa-map-location-dot"></i> View on map
      </a>
    </div>
  </section>
);

// 24-hour follow-the-sun visual for the ODC page.
const hours = Array.from({ length: 24 }, (_, h) => h);
const isYourTeam = (h: number) => h >= 9 && h < 18;
const isHandover = (h: number) => h === 8 || h === 18;

const SunsetCoverage: React.FC = () => (
  <section className="py-14">
    <SectionTitle label="Sunset-Hours Coverage" title="We take over when your team goes offline" />
    <div className="rounded-3xl bg-white dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 p-6 md:p-10">
      <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-slate-500 mb-3">
        <span>Midnight</span>
        <span>Noon (your time)</span>
        <span>Midnight</span>
      </div>
      <div className="grid grid-cols-24 gap-[3px]" style={{ gridTemplateColumns: 'repeat(24, minmax(0, 1fr))' }}>
        {hours.map((h) => (
          <div
            key={h}
            title={`${String(h).padStart(2, '0')}:00`}
            className={`h-14 rounded-md ${
              isYourTeam(h)
                ? 'bg-amber-400/80'
                : isHandover(h)
                ? 'bg-white dark:bg-white/80 border-2 border-[#42E695]'
                : 'bg-gradient-to-b from-[#42E695] to-[#2E7CF6]'
            }`}
          ></div>
        ))}
      </div>
      <div className="flex flex-wrap gap-6 mt-5 text-sm text-slate-600 dark:text-slate-300">
        <span className="flex items-center gap-2"><span className="w-4 h-4 rounded bg-amber-400/80"></span> Your in-house team</span>
        <span className="flex items-center gap-2"><span className="w-4 h-4 rounded bg-gradient-to-b from-[#42E695] to-[#2E7CF6]"></span> MaVi ODC on duty</span>
        <span className="flex items-center gap-2"><span className="w-4 h-4 rounded border-2 border-[#42E695]"></span> Handover</span>
      </div>
      <div className="grid md:grid-cols-3 gap-6 mt-10">
        {[
          { icon: 'fa-moon', title: 'Evening handover', text: 'Your team hands over open issues, deployments and priorities before signing off.' },
          { icon: 'fa-user-shield', title: 'Overnight on duty', text: 'We monitor, respond to alerts, fix incidents and keep development moving through your night.' },
          { icon: 'fa-sun', title: 'Morning report', text: 'You start the day with a clear summary: what happened, what was fixed and what needs you.' },
        ].map((c) => (
          <div key={c.title} className="flex gap-4">
            <span className="w-11 h-11 shrink-0 rounded-xl bg-gradient-to-br from-[#42E695]/20 to-[#2E7CF6]/20 flex items-center justify-center">
              <i className={`fa-solid ${c.icon} text-[#2E7CF6] dark:text-[#42E695]`}></i>
            </span>
            <div>
              <h3 className="font-black text-slate-900 dark:text-white mb-1">{c.title}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{c.text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const models = [
  {
    icon: 'fa-users',
    name: 'Dedicated Team',
    text: 'A full-time team that works only on your product, in your tools and sprints.',
    best: 'Long-term product development and operations',
  },
  {
    icon: 'fa-moon',
    name: 'Sunset-Hours Cover',
    text: 'SRE and support engineers who cover your evenings, nights, weekends and holidays.',
    best: 'Keeping systems watched 24/7 without night shifts at home',
  },
  {
    icon: 'fa-layer-group',
    name: 'Shared SRE Pod',
    text: 'A small pool of SREs shared across a few clients, with agreed response times.',
    best: 'Startups and smaller platforms',
  },
  {
    icon: 'fa-right-left',
    name: 'Build–Operate–Transfer',
    text: 'We build and run your offshore team, then transfer it to you when you\'re ready.',
    best: 'Companies planning their own offshore center',
  },
];

const EngagementModels: React.FC = () => (
  <section className="py-14">
    <SectionTitle label="ODC Model" title="Choose how we work together" />
    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
      {models.map((m) => (
        <div
          key={m.name}
          className="flex flex-col rounded-3xl bg-white dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 p-7 hover:border-[#42E695]/50 hover:shadow-xl transition-all"
        >
          <span className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#42E695] to-[#2E7CF6] flex items-center justify-center mb-5 shadow-lg">
            <i className={`fa-solid ${m.icon} text-slate-950`}></i>
          </span>
          <h3 className="text-lg font-black text-slate-900 dark:text-white mb-2">{m.name}</h3>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-5 flex-grow">{m.text}</p>
          <div className="pt-4 border-t border-slate-200 dark:border-white/10">
            <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Best for</span>
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 mt-1">{m.best}</p>
          </div>
        </div>
      ))}
    </div>
  </section>
);

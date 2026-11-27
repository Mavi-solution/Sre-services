import React from 'react';
import { products, Product } from '../data/products';

const goTo = (hash: string) => {
  window.location.hash = hash;
};

const scrollToProduct = (id: string) => {
  const el = document.getElementById(`product-${id}`);
  if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 90, behavior: 'smooth' });
};

export const ProductsPage: React.FC = () => (
  <div className="pt-28 pb-24 bg-slate-50 dark:bg-void-navy transition-colors duration-300">
    {/* Hero */}
    <section className="relative overflow-hidden">
      <div className="absolute -top-20 left-1/4 w-[500px] h-[500px] bg-[#42E695]/10 blur-[140px] rounded-full pointer-events-none"></div>
      <div className="absolute top-10 right-1/4 w-[400px] h-[400px] bg-[#2E7CF6]/10 blur-[140px] rounded-full pointer-events-none"></div>
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10 text-center py-12">
        <h1 className="text-[10px] font-black text-blue-600 dark:text-blue-400 uppercase tracking-[0.4em] mb-4">
          Products · Powered by MaVi
        </h1>
        <p className="text-4xl md:text-6xl font-black text-slate-900 dark:text-white tracking-tight leading-tight mb-6">
          Simple apps for the way <span className="text-moving-gradient">you work</span>
        </p>
        <p className="text-lg text-slate-600 dark:text-slate-300 max-w-3xl mx-auto leading-relaxed mb-10">
          Built and run by the same engineers who keep our clients' platforms reliable: secure, fast and
          easy to use from day one.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          {products.map((p) => (
            <button
              key={p.id}
              onClick={() => scrollToProduct(p.id)}
              className="flex items-center gap-3 pl-2 pr-5 py-2 rounded-2xl bg-white dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 hover:shadow-lg hover:-translate-y-0.5 transition-all"
            >
              <span className={`w-9 h-9 rounded-xl bg-gradient-to-br ${p.accent} flex items-center justify-center`}>
                <i className={`${p.icon} text-white text-sm`}></i>
              </span>
              <span className="font-bold text-slate-900 dark:text-white">{p.name}</span>
            </button>
          ))}
        </div>
      </div>
    </section>

    <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 space-y-24 mt-12">
      {products.map((p, i) => (
        <ProductBlock key={p.id} product={p} reverse={i % 2 === 1} />
      ))}
    </div>

    {/* CTA */}
    <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 mt-24">
      <div className="rounded-[32px] bg-slate-900 dark:bg-white/[0.04] border border-slate-800 dark:border-white/10 p-10 md:p-14 text-center">
        <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight mb-4">Need something custom?</h2>
        <p className="text-slate-300 max-w-2xl mx-auto mb-8">
          Our Offshore Development Center can build and run a product like these for your business.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => goTo('#contact-page')}
            className="px-10 py-4 bg-gradient-to-r from-[#42E695] to-[#3BB2B8] text-slate-950 font-black rounded-xl hover:scale-105 transition-all uppercase tracking-[0.1em] text-sm"
          >
            Request a Demo
          </button>
          <button
            onClick={() => goTo('#services/offshore-development-center')}
            className="px-10 py-4 bg-white/5 border border-white/15 text-white font-bold rounded-xl hover:bg-white/10 transition-all uppercase text-[12px] tracking-widest"
          >
            About Our ODC
          </button>
        </div>
      </div>
    </div>
  </div>
);

const ProductBlock: React.FC<{ product: Product; reverse: boolean }> = ({ product: p, reverse }) => (
  <section id={`product-${p.id}`} className="scroll-mt-28">
    <div className={`grid lg:grid-cols-2 gap-12 items-center ${reverse ? 'lg:[&>*:first-child]:order-2' : ''}`}>
      <div>
        <div className="flex items-center gap-4 mb-6">
          <span className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${p.accent} flex items-center justify-center shadow-lg`}>
            <i className={`${p.icon} text-white text-2xl`}></i>
          </span>
          <div>
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white tracking-tight">{p.name}</h2>
            <div className="text-sm font-semibold text-slate-500 dark:text-slate-400">{p.sub}</div>
          </div>
        </div>
        <div className="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-[0.15em] text-[#2E7CF6] dark:text-[#42E695] mb-4">
          <i className="fa-solid fa-bolt text-[9px]"></i> Powered by MaVi
        </div>
        <p className="text-2xl font-bold text-slate-800 dark:text-slate-100 leading-snug mb-4">{p.tagline}</p>
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-6">{p.description}</p>
        <div className="flex flex-wrap gap-2 mb-8">
          {p.audiences.map((a) => (
            <span
              key={a}
              className="px-3 py-1.5 rounded-full bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              {a}
            </span>
          ))}
        </div>
        {p.url ? (
          <a
            href={p.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-black rounded-xl hover:opacity-90 uppercase tracking-[0.1em] text-sm"
          >
            Try {p.name}
          </a>
        ) : (
          <button
            onClick={() => goTo('#contact-page')}
            className="px-8 py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-black rounded-xl hover:opacity-90 uppercase tracking-[0.1em] text-sm"
          >
            Request a Demo
          </button>
        )}
      </div>

      <AppMockup product={p} />
    </div>

    {/* Feature grid */}
    <div className={`grid md:grid-cols-2 ${p.details.length > 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-3'} gap-5 mt-12`}>
      {p.details.map((d) => (
        <div
          key={d.title}
          className="rounded-2xl bg-white dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 p-6 hover:shadow-lg transition-all"
        >
          <i className={`${d.icon} text-lg text-[#2E7CF6] dark:text-[#42E695] mb-3`}></i>
          <h3 className="font-black text-slate-900 dark:text-white mb-1">{d.title}</h3>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{d.desc}</p>
        </div>
      ))}
    </div>

    {/* Get started */}
    <div className="mt-8 rounded-2xl bg-white dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 p-6 flex flex-col md:flex-row md:items-center gap-6">
      <span className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-500 shrink-0">Get started in 3 steps</span>
      <ol className="flex flex-col md:flex-row gap-4 md:gap-8">
        {p.steps.map((s, i) => (
          <li key={s} className="flex items-center gap-3 text-sm font-semibold text-slate-700 dark:text-slate-200">
            <span className={`w-7 h-7 rounded-full bg-gradient-to-br ${p.accent} text-white text-xs font-black flex items-center justify-center`}>
              {i + 1}
            </span>
            {s}
          </li>
        ))}
      </ol>
    </div>
  </section>
);

// A simple illustrative app window built from the product's own feature list.
const AppMockup: React.FC<{ product: Product }> = ({ product: p }) => (
  <div className="relative">
    <div className={`absolute -inset-4 bg-gradient-to-br ${p.accent} opacity-20 blur-3xl rounded-[40px]`}></div>
    <div className="relative rounded-3xl bg-white dark:bg-[#0A1424] border border-slate-200 dark:border-white/10 shadow-2xl overflow-hidden">
      <div className="flex items-center gap-2 px-5 py-3 border-b border-slate-200 dark:border-white/10">
        <span className="w-3 h-3 rounded-full bg-red-400/80"></span>
        <span className="w-3 h-3 rounded-full bg-amber-400/80"></span>
        <span className="w-3 h-3 rounded-full bg-green-400/80"></span>
        <span className="ml-3 text-xs font-bold text-slate-500">{p.name}</span>
      </div>
      <div className="p-6 grid grid-cols-3 gap-3">
        {p.features.slice(0, 3).map((f, i) => (
          <div key={f} className="rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 p-3 min-h-[150px]">
            <div className={`h-2 w-1/2 rounded-full bg-gradient-to-r ${p.accent} mb-3`}></div>
            {Array.from({ length: 3 - (i % 2) }).map((_, j) => (
              <div key={j} className="rounded-lg bg-white dark:bg-white/[0.06] border border-slate-200 dark:border-white/10 p-2 mb-2">
                <div className="h-1.5 w-full rounded bg-slate-200 dark:bg-white/15 mb-1.5"></div>
                <div className="h-1.5 w-2/3 rounded bg-slate-200 dark:bg-white/10"></div>
              </div>
            ))}
          </div>
        ))}
      </div>
      <div className="px-6 pb-6 space-y-2">
        {p.features.map((f) => (
          <div key={f} className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-300">
            <i className="fa-solid fa-check text-[#42E695] mt-1 text-xs"></i>
            {f}
          </div>
        ))}
      </div>
    </div>
  </div>
);

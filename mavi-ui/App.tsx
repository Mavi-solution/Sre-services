
import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { NewYear2027 } from './components/NewYear2027';
import { About } from './components/About';
import { SREPhilosophy } from './components/SREPhilosophy';
import { ServicesTable } from './components/ServicesTable';
import { AIAdvantage } from './components/AIAdvantage';
import { ServicePortfolio } from './components/ServicePortfolio';
import { ClientsSection } from './components/ClientsSection';
import { CaseStudy } from './components/CaseStudy';
import { TechStack } from './components/TechStack';
import { ContactSection } from './components/ContactSection';
import { ProductsSection } from './components/ProductsSection';
import { ContactPage } from './components/ContactPage';
import { LegalPage } from './components/LegalPage';
import { Footer } from './components/Footer';
import { Chatbot } from './components/Chatbot';
import { ThemeToggle } from './components/ThemeToggle';
import Blog from './components/Blog';
import { ServicesPage } from './components/ServicesPage';
import { ServiceDetailPage } from './components/ServiceDetailPage';
import { ProductsPage } from './components/ProductsPage';
import { AdminVisitors } from './components/AdminVisitors';
import { ConsentBanner } from './components/ConsentBanner';
import { trackPageView } from './lib/tracking';
import type { View } from './lib/views';
import { updatePageMeta } from './lib/seo';


const App: React.FC = () => {
  const [view, setView] = useState<View>('home');
  const [serviceSlug, setServiceSlug] = useState('');

  useEffect(() => {
    updatePageMeta(view, serviceSlug);
  }, [view, serviceSlug]);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;

      if (hash === '#contact-page') {
        setView('contact');
      } else if (hash === '#privacy') {
        setView('privacy');
      } else if (hash === '#terms') {
        setView('terms');
      } else if (hash === '#blog' || hash.startsWith('#blog/')) {
        // Keep Blog mounted for #blog, #blog/1, and #blog/2.
        setView('blog');
      } else if (hash === '#services') {
        setView('services');
      } else if (hash.startsWith('#services/')) {
        setServiceSlug(hash.slice('#services/'.length));
        setView('service');
      } else if (hash === '#products') {
        setView('products');
      } else if (hash === '#admin') {
        setView('admin');
      } else {
        setView('home');
      }

      // Pages other than home start at the top.
      if (hash && hash !== '#home' && !hash.startsWith('#blog/')) {
        window.scrollTo({ top: 0 });
      }

      trackPageView();
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange();

    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  const navigateTo = (newView: View) => {
    setView(newView);

    const hashes: Record<View, string> = {
      home: '',
      contact: '#contact-page',
      privacy: '#privacy',
      terms: '#terms',
      blog: '#blog',
      services: '#services',
      service: window.location.hash,
      products: '#products',
      admin: '#admin',
    };

    if (window.location.hash !== hashes[newView]) {
      window.location.hash = hashes[newView];
    }

    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 dark:bg-[#050B14] text-slate-900 dark:text-slate-100 transition-colors duration-300">
      <Header currentView={view} onNavigate={navigateTo} />

      <main className="flex-grow">
        {view === 'home' ? (
          <>
            <NewYear2027 onContactClick={() => navigateTo('contact')} />
            <Hero onContactClick={() => navigateTo('contact')} />
            <ClientsSection />
            <About />
            <SREPhilosophy />

            <section id="what-we-do">
              <ServicePortfolio />
              <ServicesTable />
              <AIAdvantage />
            </section>

            <ProductsSection onContactClick={() => navigateTo('contact')} />
            <CaseStudy />
            <TechStack />
            <ContactSection
              onContactClick={() => navigateTo('contact')}
            />
          </>
        ) : view === 'contact' ? (
          <ContactPage />
        ) : view === 'blog' ? (
          <Blog />
        ) : view === 'services' ? (
          <ServicesPage />
        ) : view === 'service' ? (
          <ServiceDetailPage slug={serviceSlug} />
        ) : view === 'products' ? (
          <ProductsPage />
        ) : view === 'admin' ? (
          <AdminVisitors />
        ) : (
          <LegalPage
            type={view as 'privacy' | 'terms'}
            onBack={() => navigateTo('home')}
          />
        )}
      </main>

      <ConsentBanner onPrivacyClick={() => navigateTo('privacy')} />
      <ThemeToggle />
      <Chatbot />
      <Footer onNavigate={navigateTo} />
    </div>
  );
};

export default App;

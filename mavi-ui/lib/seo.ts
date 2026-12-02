// Per-page <title>, meta description and social tags for the hash-routed pages.
import { getService } from '../data/services';
import type { View } from './views';

const BRAND = 'MaVi Solution';

const DEFAULT_TITLE = `${BRAND} | SRE, Cybersecurity, Observability & Offshore Development Center, Chennai`;
const DEFAULT_DESCRIPTION =
  'MaVi Solution provides 24/7 Site Reliability Engineering, cybersecurity with Palo Alto Networks certified engineers, Splunk, SolarWinds and Prometheus/Grafana monitoring and alerting, DevOps and CloudOps from our Offshore Development Center in Chennai, India.';

const pages: Partial<Record<View, { title: string; description: string }>> = {
  services: {
    title: `Services: SRE, Cybersecurity, Observability, DevOps & ODC | ${BRAND}`,
    description:
      'Offshore Development Center, SRE as a Service, cybersecurity with Palo Alto Networks certified engineers, Splunk, SolarWinds and Prometheus/Grafana monitoring, DevOps, CloudOps and performance engineering.',
  },
  products: {
    title: `Products | ${BRAND}`,
    description: 'Products built and run by the MaVi Solution engineering team and Offshore Development Center.',
  },
  contact: {
    title: `Contact Us | ${BRAND}, Chennai`,
    description:
      'Talk to MaVi Solution about SRE, cybersecurity, monitoring and alerting, or an Offshore Development Center. Our ODC is at AGS Colony, 3rd Main Road, East Coast Road, Kottivakkam, Chennai, Tamil Nadu 600041, India.',
  },
  blog: {
    title: `Blog: SRE & Observability Insights | ${BRAND}`,
    description: 'Articles on site reliability engineering, observability, monitoring and outsourcing SRE.',
  },
  privacy: { title: `Privacy Policy | ${BRAND}`, description: DEFAULT_DESCRIPTION },
  terms: { title: `Terms and Conditions | ${BRAND}`, description: DEFAULT_DESCRIPTION },
  admin: { title: `Admin | ${BRAND}`, description: DEFAULT_DESCRIPTION },
};

const setMeta = (attr: 'name' | 'property', key: string, content: string) => {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
};

export const updatePageMeta = (view: View, serviceSlug = '') => {
  let title = DEFAULT_TITLE;
  let description = DEFAULT_DESCRIPTION;

  if (view === 'service') {
    const service = getService(serviceSlug);
    if (service) {
      title = `${service.title}: ${service.tagline} | ${BRAND}`;
      description = service.short;
    }
  } else if (pages[view]) {
    ({ title, description } = pages[view]!);
  }

  document.title = title;
  setMeta('name', 'description', description);
  setMeta('property', 'og:title', title);
  setMeta('property', 'og:description', description);
  setMeta('property', 'og:url', window.location.href);
  setMeta('name', 'twitter:title', title);
  setMeta('name', 'twitter:description', description);
  // Keep the admin page out of search results.
  setMeta('name', 'robots', view === 'admin' ? 'noindex, nofollow' : 'index, follow, max-image-preview:large');
};

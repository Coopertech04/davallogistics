import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const SITE_URL = 'https://davallogistics.com';
const SOCIAL_IMAGE = `${SITE_URL}/optimized/hero/hero-1440.webp`;

const PAGE_METADATA = {
  home: {
    title: 'Executive Transport & Car Hire in Benin City | Daval Logistics',
    description:
      'Daval Logistics provides executive car hire, chauffeur services, airport pickup and drop-off, and private transportation in Benin City, Edo State, Nigeria.',
  },
  about: {
    title: 'About Daval Logistics | Chauffeur Services in Benin City',
    description:
      'Learn about Daval Logistics, providing dependable executive car hire, chauffeur services, and private transportation from Benin Airport in Benin City.',
  },
  services: {
    title: 'Airport Pickup & Private Transportation in Benin City | Daval Logistics',
    description:
      'Explore airport pickup and drop-off, executive car hire, chauffeur services, and private transportation in Benin City, Edo State.',
  },
  fleet: {
    title: 'Premium Car Rental & Executive SUVs in Benin City | Daval Logistics',
    description:
      'Explore premium car rental and executive SUV hire in Benin City for Benin Airport transfers, corporate travel, and private journeys.',
  },
  enquiry: {
    title: 'Book Airport Transfers & Car Hire in Benin City | Daval Logistics',
    description:
      'Plan executive car hire, airport pickup and drop-off, or private transportation in Benin City. Send your trip details directly to Daval Logistics on WhatsApp.',
  },
  contact: {
    title: 'Contact Daval Logistics | Benin Airport & Benin City Transport',
    description:
      'Contact Daval Logistics at Benin Airport, Benin City, Edo State via phone, WhatsApp, email, or our direct message form.',
  },
} as const;

function updateMeta(selector: string, value: string) {
  const element = document.head.querySelector<HTMLMetaElement>(selector);
  if (element) element.content = value;
}

export default function RouteMetadata() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const normalizedPath = pathname.replace(/\/+$/, '') || '/';
    const section = hash.slice(1);
    const page =
      normalizedPath === '/fleet'
        ? PAGE_METADATA.fleet
        : normalizedPath === '/enquiry'
          ? PAGE_METADATA.enquiry
          : normalizedPath === '/contact'
            ? PAGE_METADATA.contact
            : section === 'about'
              ? PAGE_METADATA.about
              : section === 'services'
                ? PAGE_METADATA.services
                : PAGE_METADATA.home;
    const canonicalPath = normalizedPath === '/' ? '/' : normalizedPath;
    const canonicalUrl = `${SITE_URL}${canonicalPath}`;

    document.title = page.title;
    updateMeta('meta[name="description"]', page.description);
    updateMeta('meta[property="og:title"]', page.title);
    updateMeta('meta[property="og:description"]', page.description);
    updateMeta('meta[property="og:url"]', canonicalUrl);
    updateMeta('meta[property="og:image"]', SOCIAL_IMAGE);
    updateMeta('meta[name="twitter:title"]', page.title);
    updateMeta('meta[name="twitter:description"]', page.description);
    updateMeta('meta[name="twitter:image"]', SOCIAL_IMAGE);

    const canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonical) canonical.href = canonicalUrl;
  }, [pathname, hash]);

  return null;
}

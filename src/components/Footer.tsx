import { Link } from 'react-router-dom';
import { Phone, MessageCircle, MapPin, Mail } from 'lucide-react';
import Logo from './Logo';
import { CONTACT, whatsappLink, WHATSAPP_MESSAGES } from '@/lib/constants';
import { NAV_LINKS } from '@/lib/nav';

const SERVICES = [
  'Airport Transfers',
  'Executive Transportation',
  'Private Transportation',
  'Corporate Travel',
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy text-silver-blue">
      <div className="container-page py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Logo variant="light" />
            <p className="mt-4 text-sm leading-relaxed text-silver-blue/85">
              Executive transportation and personalized travel solutions, based at Benin Airport,
              Benin City. Comfortable, dependable and designed around your journey.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h2 className="font-heading text-white text-sm font-semibold uppercase tracking-wider mb-4">
              Navigation
            </h2>
            <ul className="space-y-2.5 text-sm">
              {NAV_LINKS.map((link) =>
                link.to ? (
                  <li key={link.label}>
                    <Link to={link.to} className="hover:text-white transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ) : (
                  <li key={link.label}>
                    <Link to={`/#${link.sectionId}`} className="hover:text-white transition-colors">
                      {link.label}
                    </Link>
                  </li>
                )
              )}
              <li>
                <Link to="/enquiry" className="hover:text-white transition-colors">
                  Trip Enquiry Form
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h2 className="font-heading text-white text-sm font-semibold uppercase tracking-wider mb-4">
              Services
            </h2>
            <ul className="space-y-2.5 text-sm">
              {SERVICES.map((s) => (
                <li key={s}>
                  <Link
                    to="/enquiry"
                    state={{ service: s }}
                    className="hover:text-white transition-colors"
                  >
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h2 className="font-heading text-white text-sm font-semibold uppercase tracking-wider mb-4">
              Contact
            </h2>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 mt-0.5 text-brand-hover shrink-0" />
                <span>{CONTACT.locationShort}</span>
              </li>
              <li>
                <a
                  href={`tel:${CONTACT.phoneTel}`}
                  className="flex items-center gap-3 hover:text-white transition-colors"
                >
                  <Phone className="h-4 w-4 text-brand-hover shrink-0" />
                  {CONTACT.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={whatsappLink(WHATSAPP_MESSAGES.general)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 hover:text-white transition-colors"
                >
                  <MessageCircle className="h-4 w-4 text-brand-hover shrink-0" />
                  WhatsApp Us
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="flex items-center gap-3 hover:text-white transition-colors"
                >
                  <Mail className="h-4 w-4 text-brand-hover shrink-0" />
                  <span>{CONTACT.email}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-silver-blue/80 text-center sm:text-left">
          <p>&copy; {year} Daval Logistics. All rights reserved.</p>
          <p>Benin Airport, Benin City, Edo State, Nigeria</p>
        </div>
      </div>
    </footer>
  );
}

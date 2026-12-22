import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import { CONTACT, whatsappLink, WHATSAPP_MESSAGES } from '@/lib/constants';

const MAPS_EMBED_SRC =
  'https://www.google.com/maps?q=Benin+Airport,+Benin+City,+Edo+State,+Nigeria&output=embed';
const MAPS_DIRECTIONS_URL =
  'https://www.google.com/maps/dir/?api=1&destination=Benin+Airport,+Benin+City,+Edo+State,+Nigeria';

export default function LocateUs() {
  return (
    <section id="locate-us" className="bg-cool-grey py-20 md:py-28">
      <div className="container-page">
        <SectionHeading
          eyebrow="Locate Us"
          title="Find Us at Benin Airport"
          description="Daval Logistics operates from Benin Airport, Benin City, Edo State. Visit our base or reach out directly to arrange your next trip."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-5">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5 }}
            className="overflow-hidden rounded-2xl border border-silver-blue/40 bg-white shadow-card lg:col-span-3"
          >
            <iframe
              title="Daval Logistics location map — Benin Airport, Benin City"
              src={MAPS_EMBED_SRC}
              width="100%"
              height="100%"
              className="min-h-[300px] w-full border-0 sm:min-h-[400px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </motion.div>

          {/* Contact & Location Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="flex flex-col justify-between rounded-2xl border border-silver-blue/25 bg-white p-7 shadow-card sm:p-8 lg:col-span-2"
          >
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand/10 text-brand">
                <MapPin className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="mt-5 font-heading text-xl font-extrabold text-navy">
                Our Operations Base
              </h3>
              <p className="mt-2 leading-relaxed text-charcoal/80">
                {CONTACT.locationFull}
              </p>

              <ul className="mt-6 space-y-3 border-t border-cool-grey pt-5 text-sm text-charcoal/80">
                <li className="flex items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                  <a
                    href={`tel:${CONTACT.phoneTel}`}
                    className="font-medium text-navy hover:text-brand"
                  >
                    {CONTACT.phoneDisplay}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                  <a
                    href={`mailto:${CONTACT.email}`}
                    className="font-medium text-navy hover:text-brand"
                  >
                    {CONTACT.email}
                  </a>
                </li>
              </ul>
            </div>

            <div className="mt-7 flex flex-col gap-3">
              <a
                href={MAPS_DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary !bg-[#0D4A91] hover:!bg-[#0B56AA]"
              >
                <Navigation className="h-4 w-4" aria-hidden="true" />
                Get Directions
              </a>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Link to="/contact" className="btn btn-secondary flex-1">
                  Contact Page
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={whatsappLink(WHATSAPP_MESSAGES.general)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp flex-1"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  WhatsApp
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

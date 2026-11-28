import { motion } from 'framer-motion';
import { MapPin, Navigation, Phone, MessageCircle } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import { CONTACT, whatsappLink, WHATSAPP_MESSAGES } from '@/lib/constants';

// Uses a Google Maps embed search for "Benin Airport, Benin City" as an
// initial location reference. Easy to replace with the verified business
// pin once supplied by the owner.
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
          description="Daval Logistics is based at Benin Airport, Benin City, Edo State, Nigeria. Visit us or get in touch to arrange your next trip."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-5">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-3 overflow-hidden rounded-2xl border border-silver-blue/40 bg-white shadow-card"
          >
            <iframe
              title="Daval Logistics location map — Benin Airport, Benin City"
              src={MAPS_EMBED_SRC}
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '380px' }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </motion.div>

          {/* Details */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-2 flex flex-col justify-center rounded-2xl bg-white p-8 shadow-card border border-cool-grey"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand/10 text-brand">
              <MapPin className="h-6 w-6" />
            </div>
            <h3 className="mt-5 font-heading text-xl font-bold text-navy">Our Location</h3>
            <p className="mt-2 text-charcoal/75 leading-relaxed">
              {CONTACT.locationFull}
            </p>
            <p className="mt-2 text-sm text-charcoal/55">
              Map shown is a reference for Benin Airport. The verified business pin will be added
              once available.
            </p>

            <div className="mt-6 flex flex-col gap-3">
              <a
                href={MAPS_DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <Navigation className="h-4 w-4" />
                Get Directions
              </a>
              <div className="flex flex-col sm:flex-row gap-3">
                <a href={`tel:${CONTACT.phoneTel}`} className="btn btn-secondary flex-1">
                  <Phone className="h-4 w-4" />
                  Call Us
                </a>
                <a
                  href={whatsappLink(WHATSAPP_MESSAGES.general)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp flex-1"
                >
                  <MessageCircle className="h-4 w-4" />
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

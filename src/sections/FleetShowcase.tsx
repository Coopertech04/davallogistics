import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Car, MessageCircle } from 'lucide-react';
import { whatsappLink, WHATSAPP_MESSAGES } from '@/lib/constants';

export default function FleetShowcase() {
  return (
    <section id="fleet-showcase" className="bg-white py-16 md:py-20">
      <div className="container-page">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.45 }}
          className="mx-auto max-w-4xl rounded-3xl border border-silver-blue/40 bg-cool-grey/50 px-6 py-9 text-center shadow-card sm:px-10 sm:py-11"
        >
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-brand/10 text-brand">
            <Car className="h-7 w-7" aria-hidden="true" />
          </div>
          <h2 className="mt-5 font-heading text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">
            Looking for the Right Vehicle?
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-charcoal/75 sm:text-base">
            Our selected vehicle collection is available on our dedicated Fleet page. Explore our
            available vehicles, view exterior and interior photographs, compare passenger
            capacity, and find the right option for your journey.
          </p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              to="/fleet"
              className="btn btn-primary min-h-11 !bg-[#0D4A91] hover:!bg-[#0B3F7A]"
            >
              Explore Our Fleet
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={whatsappLink(WHATSAPP_MESSAGES.vehicle)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp min-h-11"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Request a Vehicle
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

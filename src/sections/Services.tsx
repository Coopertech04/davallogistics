import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Plane, Briefcase, Lock, Building2, ArrowRight } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import { whatsappLink, WHATSAPP_MESSAGES } from '@/lib/constants';

const SERVICES = [
  {
    icon: Plane,
    title: 'Airport Transfers',
    text: 'Reliable pickups and drop-offs at Benin Airport and beyond, timed to your flight schedule so your journey begins and ends smoothly.',
  },
  {
    icon: Briefcase,
    title: 'Executive Transportation',
    text: 'Professional travel for executives and dignitaries who expect discretion, comfort and punctuality on every trip.',
  },
  {
    icon: Lock,
    title: 'Private Transportation',
    text: 'Personalized private travel tailored to your itinerary, with the privacy and comfort you deserve.',
  },
  {
    icon: Building2,
    title: 'Corporate Travel',
    text: 'Dependable transportation solutions for organisations, teams and recurring corporate travel needs.',
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-cool-grey py-20 md:py-28">
      <div className="container-page">
        <SectionHeading
          eyebrow="What We Offer"
          title="Transportation Services Built Around You"
          description="From airport transfers to executive and corporate travel, our services are designed to meet the everyday and special travel needs of our clients."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s, i) => (
            <motion.article
              key={s.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              whileHover={{ y: -6 }}
              className="group flex flex-col rounded-2xl bg-white p-6 shadow-card hover:shadow-card-hover transition-shadow border border-cool-grey"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand text-white transition-transform group-hover:scale-105">
                <s.icon className="h-6 w-6" strokeWidth={2} />
              </div>
              <h3 className="mt-5 font-heading text-xl font-bold text-navy">{s.title}</h3>
              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-charcoal/70">{s.text}</p>
              <div className="mt-5 flex flex-col gap-2">
                <Link
                  to="/enquiry"
                  state={{ service: s.title }}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:text-brand-hover transition-colors"
                >
                  Enquire about this service
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
                <a
                  href={whatsappLink(WHATSAPP_MESSAGES.service(s.title))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-charcoal/60 hover:text-emerald-600 transition-colors"
                >
                  Ask on WhatsApp
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

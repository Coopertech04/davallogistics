import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, MessageCircle, Phone } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import { CONTACT, whatsappLink, WHATSAPP_MESSAGES } from '@/lib/constants';
import { optimizedImageSrcSet, optimizedVehicleImageUrl } from '@/lib/images';

const STEPS = [
  {
    number: '01',
    title: 'Choose Your Vehicle or Route',
    description:
      'Pick from our executive SUVs and luxury fleet, or tell us your flight time and destination.',
  },
  {
    number: '02',
    title: 'Confirm Directly With Our Team',
    description:
      'Reach us on WhatsApp, phone, or our contact form for quick availability and transparent arrangements.',
  },
  {
    number: '03',
    title: 'Meet Your Driver On Time',
    description:
      'Your chauffeur meets you at Benin Airport or your pickup point — ready for a smooth, comfortable ride.',
  },
];

export default function EnquiryCTA() {
  return (
    <section className="relative overflow-hidden bg-[#061D3A] py-20 text-white md:py-28">
      {/* Subtle real fleet photography backdrop */}
      <img
        src={optimizedVehicleImageUrl('/Toyota-prado/Exterior-full.jpg', 1440)}
        srcSet={optimizedImageSrcSet('/Toyota-prado/Exterior-full.jpg', [960, 1440])}
        sizes="100vw"
        width="4000"
        height="3000"
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(6,29,58,0.92)_0%,rgba(6,29,58,0.85)_50%,rgba(6,29,58,0.96)_100%)]"
      />

      <div className="container-page relative z-10">
        <SectionHeading
          light
          eyebrow="Seamless Booking"
          title="Three Simple Steps to Your Next Ride."
          description="No complicated portals. Tell us where you need to go and our team will arrange everything promptly."
        />

        {/* 3-Step Booking Process */}
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {STEPS.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="rounded-2xl border border-white/15 bg-white/[0.06] p-6 backdrop-blur-sm"
            >
              <span className="font-heading text-xs font-extrabold tracking-[0.2em] text-[#79A9E3]">
                STEP {step.number}
              </span>
              <h3 className="mt-3 font-heading text-lg font-bold text-white">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-silver-blue">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.45, delay: 0.15 }}
          className="mt-10 flex flex-wrap justify-center gap-3"
        >
          <Link
            to="/enquiry"
            className="btn btn-primary min-h-12 !bg-[#0D4A91] px-6 text-base hover:!bg-[#0B56AA]"
          >
            Make an Enquiry
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <a
            href={whatsappLink(WHATSAPP_MESSAGES.booking)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp min-h-12 px-6 text-base"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            WhatsApp Us
          </a>
          <a
            href={`tel:${CONTACT.phoneTel}`}
            className="btn btn-outline-light min-h-12 px-6 text-base"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            {CONTACT.phoneDisplay}
          </a>
        </motion.div>
      </div>
    </section>
  );
}

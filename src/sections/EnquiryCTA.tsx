import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, MessageCircle, Phone } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import { CONTACT, whatsappLink, WHATSAPP_MESSAGES } from '@/lib/constants';

export default function EnquiryCTA() {
  return (
    <section className="relative overflow-hidden bg-navy py-20 md:py-28 text-white">
      <div className="absolute inset-0">
        <div className="absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-brand/30 blur-3xl" />
        <div className="absolute -bottom-32 right-1/4 h-72 w-72 rounded-full bg-brand-hover/20 blur-3xl" />
      </div>

      <div className="container-page relative">
        <SectionHeading
          light
          eyebrow="Plan Your Trip"
          title="Let's Plan Your Next Journey."
          description="Tell us where you need to go and what kind of transportation you require. Our team will be happy to assist."
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5 }}
          className="mt-10 flex flex-wrap justify-center gap-3"
        >
          <Link to="/enquiry" className="btn btn-primary">
            Make an Enquiry
            <ArrowRight className="h-4 w-4" />
          </Link>
          <a
            href={whatsappLink(WHATSAPP_MESSAGES.booking)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp Us
          </a>
          <a href={`tel:${CONTACT.phoneTel}`} className="btn btn-outline-light">
            <Phone className="h-4 w-4" />
            Call Now
          </a>
        </motion.div>
      </div>
    </section>
  );
}

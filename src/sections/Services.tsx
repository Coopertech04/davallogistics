import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Briefcase,
  Building2,
  Lock,
  MessageCircle,
  Plane,
} from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import { whatsappLink, WHATSAPP_MESSAGES } from '@/lib/constants';
import { optimizedImageSrcSet, optimizedVehicleImageUrl } from '@/lib/images';

const SERVICES = [
  {
    icon: Plane,
    title: 'Airport Transfers',
    text: 'Reliable airport pickup and drop-off at Benin Airport in Benin City, timed to your flight schedule so every arrival and departure runs smoothly.',
    image: '/images/Chevrolet-suburban/Main%20exterior.png',
    imageAlt: 'Chevrolet Suburban ready for Benin Airport transfers',
    width: 1277,
    height: 1232,
  },
  {
    icon: Briefcase,
    title: 'Executive Transportation',
    text: 'Discreet, punctual chauffeur service and executive car hire for leaders, visiting guests and dignitaries who expect refined comfort.',
    image: '/Lexus/Front%20interiors.jpg',
    imageAlt: 'Lexus executive leather cabin interior',
    width: 4000,
    height: 3000,
  },
  {
    icon: Lock,
    title: 'Private Transportation',
    text: 'Chauffeur-driven private transportation in Benin City tailored to your personal itinerary, family trips, and special occasions across Edo State.',
    image: '/Toyota-prado/Exterior%20rear%20view.jpg',
    imageAlt: 'Toyota Prado SUV for private journeys',
    width: 4000,
    height: 3000,
  },
  {
    icon: Building2,
    title: 'Corporate Travel',
    text: 'Dependable, recurring transport arrangements for organisations, visiting delegations and corporate teams across Benin City and Edo State.',
    image: '/images/Chevrolet-suburban/Back%20interior%201.png',
    imageAlt: 'Spacious Chevrolet Suburban rear seating for corporate travel',
    width: 1448,
    height: 1086,
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-cool-grey py-20 md:py-28">
      <div className="container-page">
        <SectionHeading
          eyebrow="What We Offer"
          title="Transportation Built Around Your Schedule"
          description="From Benin Airport arrivals to executive and corporate itineraries, every trip is planned with professionalism and attention to detail."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {SERVICES.map((service, index) => (
            <motion.article
              key={service.title}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: index * 0.07 }}
              className="group grid overflow-hidden rounded-2xl border border-silver-blue/25 bg-white shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:shadow-card-hover sm:grid-cols-5"
            >
              {/* Service Photograph */}
              <div className="relative h-52 overflow-hidden bg-navy sm:col-span-2 sm:h-auto">
                <img
                  src={optimizedVehicleImageUrl(service.image, 960)}
                  srcSet={optimizedImageSrcSet(service.image)}
                  sizes="(min-width: 1280px) 224px, (min-width: 768px) 19vw, (min-width: 640px) 38vw, calc(100vw - 2rem)"
                  alt={service.imageAlt}
                  width={service.width}
                  height={service.height}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#061D3A]/45 via-transparent to-transparent sm:bg-gradient-to-r sm:from-transparent sm:to-[#061D3A]/10"
                />
                <span className="absolute left-3.5 top-3.5 flex h-10 w-10 items-center justify-center rounded-xl bg-white/95 text-brand shadow-sm">
                  <service.icon className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
                </span>
              </div>

              {/* Service Content */}
              <div className="flex flex-col p-6 sm:col-span-3">
                <h3 className="font-heading text-xl font-extrabold text-navy">
                  {service.title}
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-charcoal/75">
                  {service.text}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-cool-grey pt-4">
                  <Link
                    to="/enquiry"
                    state={{ service: service.title }}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand transition-colors hover:text-brand-hover"
                  >
                    Enquire now
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                  <a
                    href={whatsappLink(WHATSAPP_MESSAGES.service(service.title))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-charcoal/65 transition-colors hover:text-[#087A3D]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    WhatsApp
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

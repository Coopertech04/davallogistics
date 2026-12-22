import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  MessageCircle,
  Sparkles,
  UserRound,
} from 'lucide-react';
import { whatsappLink, WHATSAPP_MESSAGES } from '@/lib/constants';
import {
  VEHICLES,
  getVehicleEnquiryState,
  type FleetVehicle,
} from '@/lib/fleet';
import { optimizedVehicleImageUrl, vehicleImageSrcSet } from '@/lib/images';

export default function FleetShowcase() {
  return (
    <section id="fleet-showcase" className="bg-white py-20 md:py-28">
      <div className="container-page">
        {/* Section Header */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-brand">
              Our Executive Fleet
            </span>
            <h2 className="mt-2.5 font-heading text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
              Travel in Comfort, Arrive in Style.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-charcoal/75 md:text-lg">
              Inspect our actual vehicles — switch between exterior and cabin views right here, or
              open the full fleet page to explore every angle.
            </p>
          </div>
          <Link
            to="/fleet"
            className="btn btn-secondary self-start md:self-auto shrink-0"
          >
            View Full Fleet
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Interactive Vehicle Cards */}
        <div className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {VEHICLES.map((vehicle, index) => (
            <FleetPreviewCard key={vehicle.id} vehicle={vehicle} index={index} />
          ))}
        </div>

        {/* Dedicated CTA Band to /fleet */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.45 }}
          className="mt-12 flex flex-col items-start justify-between gap-6 rounded-2xl border border-silver-blue/35 bg-navy px-6 py-7 text-white shadow-card sm:px-8 md:flex-row md:items-center"
        >
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#79A9E3]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Full Photo Galleries &amp; Custom Requests</span>
            </div>
            <h3 className="mt-2 font-heading text-xl font-extrabold sm:text-2xl">
              Want to explore all exterior &amp; interior photos, or request another vehicle?
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-silver-blue">
              Visit our Fleet page for full-screen galleries of every vehicle — or let us source a
              specific car tailored to your trip.
            </p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row shrink-0">
            <Link
              to="/fleet"
              className="btn btn-primary min-h-11 !bg-[#0D4A91] px-6 hover:!bg-[#0B56AA]"
            >
              Explore All Vehicles
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={whatsappLink(WHATSAPP_MESSAGES.customVehicle)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-light min-h-11 px-5"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Custom Request
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function FleetPreviewCard({
  vehicle,
  index,
}: {
  vehicle: FleetVehicle;
  index: number;
}) {
  const [view, setView] = useState<'exterior' | 'interior'>('exterior');
  const activeImage =
    view === 'exterior' ? vehicle.exteriorImages[0] : vehicle.interiorImages[0];

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-silver-blue/30 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover"
    >
      {/* Photo container with interactive exterior/interior switcher */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy">
        <img
          key={activeImage.src}
          src={optimizedVehicleImageUrl(activeImage.src, 960)}
          srcSet={vehicleImageSrcSet(activeImage, 960)}
          sizes="(min-width: 1280px) 376px, (min-width: 1024px) 31vw, (min-width: 768px) 46vw, calc(100vw - 3rem)"
          alt={activeImage.alt}
          width={activeImage.width}
          height={activeImage.height}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#061D3A]/80 via-[#061D3A]/25 to-transparent"
        />

        {/* Category pill */}
        <span className="absolute left-3.5 top-3.5 rounded-full bg-[#061D3A]/80 px-3 py-1 text-[11px] font-semibold tracking-wide text-white backdrop-blur-sm">
          {vehicle.category}
        </span>

        {/* Exterior / Interior toggle */}
        <div
          role="group"
          aria-label={`Switch ${vehicle.name} photo view`}
          className="absolute bottom-3 left-3.5 inline-flex rounded-full border border-white/20 bg-[#061D3A]/75 p-0.5 backdrop-blur-md"
        >
          <button
            type="button"
            onClick={() => setView('exterior')}
            aria-pressed={view === 'exterior'}
            className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
              view === 'exterior'
                ? 'bg-white text-navy'
                : 'text-white/85 hover:text-white'
            }`}
          >
            Exterior
          </button>
          <button
            type="button"
            onClick={() => setView('interior')}
            aria-pressed={view === 'interior'}
            className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
              view === 'interior'
                ? 'bg-white text-navy'
                : 'text-white/85 hover:text-white'
            }`}
          >
            Interior
          </button>
        </div>

        {/* Capacity badge */}
        <span className="absolute bottom-3 right-3.5 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-1 text-xs font-bold text-navy shadow-sm">
          <UserRound className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
          {vehicle.passengerCapacity} seats
        </span>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-heading text-xl font-extrabold text-navy">
            {vehicle.name}
          </h3>
        </div>

        <p className="mt-2 text-sm leading-relaxed text-charcoal/75">
          {vehicle.tagline}
        </p>

        <ul
          aria-label={`${vehicle.name} ideal uses`}
          className="mt-4 flex flex-wrap gap-1.5"
        >
          {vehicle.services.map((service) => (
            <li
              key={service}
              className="rounded-full bg-cool-grey px-2.5 py-1 text-[11px] font-semibold text-navy/85"
            >
              {service}
            </li>
          ))}
        </ul>

        <div className="mt-auto grid grid-cols-1 gap-2.5 pt-6 min-[360px]:grid-cols-2">
          <Link
            to="/enquiry"
            state={getVehicleEnquiryState(vehicle.name)}
            className="btn btn-primary min-h-10 !bg-[#0D4A91] px-3 py-2.5 text-xs sm:text-sm hover:!bg-[#0B56AA]"
          >
            Book Vehicle
            <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </Link>
          <a
            href={whatsappLink(WHATSAPP_MESSAGES.vehicleInterest(vehicle.name))}
            target="_blank"
            rel="noopener noreferrer"
            className="btn min-h-10 border border-[#20C968]/35 bg-[#20C968]/[0.09] px-3 py-2.5 text-xs font-semibold text-[#087A3D] hover:bg-[#20C968]/[0.18] sm:text-sm"
          >
            <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            WhatsApp
          </a>
        </div>
      </div>
    </motion.article>
  );
}

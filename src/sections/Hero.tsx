import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  CalendarCheck,
  MapPin,
  Plane,
  ShieldCheck,
} from 'lucide-react';

export default function Hero() {
  const trustIndicators = [
    { label: 'Professional Executive Transport', Icon: ShieldCheck },
    { label: 'Airport Transfers & Long-Distance Travel', Icon: Plane },
    { label: 'Flexible Travel Arrangements', Icon: CalendarCheck },
  ];

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-[#061D3A] text-white">
      <picture>
        <source
          media="(max-width: 640px)"
          srcSet="/optimized/hero/hero-mobile.webp"
          type="image/webp"
        />
        <img
          src="/optimized/hero/hero-1440.webp"
          srcSet="/optimized/hero/hero-640.webp 640w, /optimized/hero/hero-960.webp 960w, /optimized/hero/hero-1440.webp 1440w, /optimized/hero/hero-1774.webp 1774w"
          sizes="100vw"
          alt=""
          aria-hidden="true"
          width="1774"
          height="887"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-[58%_center] md:object-center"
          loading="eager"
          decoding="async"
        />
      </picture>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-black/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(3,14,30,0.94)_0%,rgba(6,29,58,0.84)_33%,rgba(6,29,58,0.52)_61%,rgba(3,14,30,0.18)_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(3,14,30,0.28)_0%,transparent_32%,rgba(3,14,30,0.12)_64%,rgba(3,14,30,0.58)_100%)]"
      />

      <div className="container-page relative z-10 w-full py-32 md:py-40">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.25, 0.1, 0.25, 1.0] }}
          className="max-w-3xl"
        >
          <div className="inline-flex max-w-full items-center rounded-full border border-white/25 bg-[#061D3A]/45 px-4 py-2 text-[0.65rem] font-bold uppercase tracking-[0.16em] text-white/90 shadow-sm backdrop-blur-sm sm:text-xs sm:tracking-[0.18em]">
            Executive Transport &amp; Premium Vehicle Hire
          </div>

          <h1 className="mt-6 font-heading text-4xl font-extrabold leading-[1.06] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
            Executive Transport,
            <br />
            <span className="text-[#4A96F0]">Redefined.</span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg md:text-xl">
            Experience dependable executive transport in Benin City, airport transfers from Benin
            Airport and comfortable private journeys with Daval Logistics.
          </p>

          <p className="mt-4 flex items-center gap-2 text-sm font-medium text-white/75">
            <MapPin className="h-4 w-4 shrink-0 text-[#4A96F0]" aria-hidden="true" />
            Benin Airport, Benin City, Edo State
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/fleet"
              className="btn btn-primary min-h-12 !bg-[#0D4A91] px-6 text-base shadow-lg shadow-black/20 hover:!bg-[#0B56AA]"
            >
              Explore Our Fleet
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/enquiry"
              className="btn btn-outline-light min-h-12 border-white/50 bg-white/[0.08] px-6 text-base backdrop-blur-sm hover:bg-white/[0.16]"
            >
              Make an Enquiry
            </Link>
          </div>

          <div className="mt-10 flex flex-col gap-4 border-t border-white/20 pt-6 md:flex-row md:flex-wrap md:gap-x-7">
            {trustIndicators.map(({ label, Icon }) => (
              <div key={label} className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-[#78B2F7] backdrop-blur-sm">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="max-w-52 text-sm font-medium leading-5 text-white/90">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

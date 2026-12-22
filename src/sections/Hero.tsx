import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { whatsappLink, WHATSAPP_MESSAGES } from '@/lib/constants';

export default function Hero() {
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

      {/* Directional contrast overlays */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(95deg,rgba(4,16,34,0.94)_0%,rgba(6,29,58,0.82)_38%,rgba(6,29,58,0.45)_66%,rgba(4,16,34,0.22)_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(4,16,34,0.38)_0%,transparent_28%,rgba(4,16,34,0.18)_62%,rgba(4,16,34,0.84)_100%)]"
      />

      {/* Main hero content */}
      <div className="container-page relative z-10 w-full pt-28 pb-16 sm:pt-32 sm:pb-20 md:pt-36 md:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <h1 className="font-heading text-[2rem] font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl sm:leading-[1.05] md:text-6xl lg:text-[4.25rem]">
            Executive Transport,
            <br />
            <span className="text-[#5EA4F5]">Driven With Care.</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg md:text-xl">
            Chauffeur-driven SUVs and executive vehicles for Benin Airport transfers, corporate
            travel, and private journeys across Edo State and beyond.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link
              to="/fleet"
              className="btn btn-primary min-h-12 !bg-[#0D4A91] px-6 text-base shadow-lg shadow-black/25 hover:!bg-[#0B56AA]"
            >
              Explore Our Fleet
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/contact"
              className="btn btn-outline-light min-h-12 border-white/45 bg-white/[0.08] px-6 text-base backdrop-blur-sm hover:bg-white/[0.16]"
            >
              Contact &amp; Book
            </Link>
            <a
              href={whatsappLink(WHATSAPP_MESSAGES.booking)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp min-h-12 px-6 text-base shadow-lg shadow-black/20"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp Us
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

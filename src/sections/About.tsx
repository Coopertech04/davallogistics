import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  HeartHandshake,
  MapPinned,
  ShieldCheck,
} from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import { optimizedImageSrcSet, optimizedVehicleImageUrl } from '@/lib/images';

const PILLARS = [
  {
    icon: ShieldCheck,
    title: 'Punctual & Well-Maintained',
    text: 'Every vehicle is inspected, clean, and ready ahead of schedule — zero last-minute surprises.',
  },
  {
    icon: HeartHandshake,
    title: 'Personalized Chauffeur Service',
    text: 'Courteous, discreet drivers who adapt to your timing, stops, and comfort preferences.',
  },
  {
    icon: MapPinned,
    title: 'Benin Airport & Edo State Experts',
    text: 'Based directly at Benin Airport, we know local routes, hotels, and interstate corridors inside out.',
  },
];

export default function About() {
  return (
    <section id="about" className="bg-white py-20 md:py-28">
      <div className="container-page">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Editorial Copy & Pillars */}
          <div className="lg:col-span-6">
            <SectionHeading
              align="left"
              eyebrow="About Daval Logistics"
              title="Your Journey Matters to Us."
              description="Based at Benin Airport, Daval Logistics delivers dependable executive transportation, airport transfers, and private travel across Benin City and Edo State."
            />

            <p className="mt-4 text-sm leading-relaxed text-charcoal/75 sm:text-base">
              Transportation should feel effortless. Whether you are landing in Benin City for a
              board meeting, hosting visiting family, or planning an interstate trip, our team
              handles every detail on the road so you arrive refreshed and on time.
            </p>

            <div className="mt-8 space-y-4">
              {PILLARS.map((pillar, index) => (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                  className="flex gap-4 rounded-2xl border border-cool-grey bg-cool-grey/45 p-4 transition-colors hover:border-silver-blue/40"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand">
                    <pillar.icon className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-heading text-base font-bold text-navy">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-charcoal/70">
                      {pillar.text}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/contact" className="btn btn-primary !bg-[#0D4A91] hover:!bg-[#0B56AA]">
                Get in Touch
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link to="/fleet" className="btn btn-secondary">
                Explore Our Fleet
              </Link>
            </div>
          </div>

          {/* Right: Real Fleet Visual Collage */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6"
          >
            <div className="grid grid-cols-12 gap-4">
              {/* Primary tall exterior shot */}
              <div className="col-span-12 overflow-hidden rounded-2xl border border-silver-blue/25 bg-navy shadow-card sm:col-span-7">
                <div className="relative aspect-[4/3] sm:aspect-[4/5]">
                  <img
                    src={optimizedVehicleImageUrl('/Lexus/Exterior%20views%203.png', 960)}
                    srcSet={optimizedImageSrcSet('/Lexus/Exterior%20views%203.png')}
                    sizes="(min-width: 1280px) 316px, (min-width: 1024px) 28vw, (min-width: 640px) 56vw, calc(100vw - 2rem)"
                    alt="Daval Logistics Lexus executive vehicle exterior"
                    width="1448"
                    height="1086"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-[1.03]"
                  />
                </div>
              </div>

              {/* Right stacked interior + exterior detail shots */}
              <div className="col-span-12 grid grid-cols-2 gap-4 sm:col-span-5 sm:grid-cols-1">
                <div className="overflow-hidden rounded-2xl border border-silver-blue/25 bg-navy shadow-card">
                  <div className="relative aspect-[4/3]">
                    <img
                      src={optimizedVehicleImageUrl(
                        '/Toyota-prado/Interior%20Dashboard.jpg',
                        960,
                      )}
                      srcSet={optimizedImageSrcSet('/Toyota-prado/Interior%20Dashboard.jpg')}
                      sizes="(min-width: 1280px) 220px, (min-width: 1024px) 20vw, (min-width: 640px) 40vw, 45vw"
                      alt="Toyota Prado executive dashboard and cabin"
                      width="4000"
                      height="3000"
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-[1.03]"
                    />
                  </div>
                </div>
                <div className="overflow-hidden rounded-2xl border border-silver-blue/25 bg-navy shadow-card">
                  <div className="relative aspect-[4/3]">
                    <img
                      src={optimizedVehicleImageUrl(
                        '/images/Chevrolet-suburban/Front%20Interior%201.jpg',
                        960,
                      )}
                      srcSet={optimizedImageSrcSet('/images/Chevrolet-suburban/Front%20Interior%201.jpg')}
                      sizes="(min-width: 1280px) 220px, (min-width: 1024px) 20vw, (min-width: 640px) 40vw, 45vw"
                      alt="Chevrolet Suburban spacious leather front cabin"
                      width="4000"
                      height="3000"
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-[1.03]"
                    />
                  </div>
                </div>
              </div>

              {/* Benin Airport location strip */}
              <div className="col-span-12 flex flex-col justify-between gap-3 rounded-2xl bg-navy px-6 py-5 text-white sm:flex-row sm:items-center">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#79A9E3]">
                    Airport-Ready Operations
                  </p>
                  <p className="mt-1 font-heading text-base font-bold text-white">
                    Benin Airport, Benin City, Edo State
                  </p>
                </div>
                <Link
                  to="/enquiry"
                  className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#A8CCF8] transition-colors hover:text-white"
                >
                  Plan a pickup
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

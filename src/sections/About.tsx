import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShieldCheck, MapPinned, HeartHandshake, ArrowRight } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';

const PILLARS = [
  {
    icon: ShieldCheck,
    title: 'Reliability',
    text: 'Punctual, well-maintained vehicles and a commitment to being there when you need us.',
  },
  {
    icon: HeartHandshake,
    title: 'Personalized Service',
    text: 'Every journey is planned around your needs, schedule and comfort preferences.',
  },
  {
    icon: MapPinned,
    title: 'Local Expertise',
    text: 'Based at Benin Airport, we know Benin City and Edo State routes and conditions.',
  },
];

export default function About() {
  return (
    <section id="about" className="bg-white py-20 md:py-28">
      <div className="container-page">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20 items-start">
          {/* Left: copy */}
          <div>
            <SectionHeading
              align="left"
              eyebrow="About Daval Logistics"
              title="Your Journey Matters to Us."
              description="Daval Logistics provides executive transportation solutions designed around customer needs, comfort and reliability. Based at Benin Airport in Benin City, we serve travellers who value a smooth, dependable and professional journey — whether it's an airport pickup, a corporate engagement or private travel."
            />
            <p className="mt-5 text-charcoal/70 leading-relaxed">
              We believe transportation is more than moving from one place to another. It's about
              arriving refreshed, on time and confident. That's why every trip is handled with
              attention to detail and a personal touch, so you can focus on what matters while we
              take care of the road.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/enquiry" className="btn btn-primary">
                Make an Enquiry
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a href="#services" className="btn btn-secondary">
                Explore Services
              </a>
            </div>
          </div>

          {/* Right: pillars */}
          <div className="grid gap-4 sm:grid-cols-2">
            {PILLARS.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className={`rounded-2xl border border-cool-grey bg-cool-grey/40 p-6 ${
                  i === 2 ? 'sm:col-span-2' : ''
                }`}
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand/10 text-brand">
                  <p.icon className="h-5 w-5" strokeWidth={2} />
                </div>
                <h3 className="mt-4 font-heading text-lg font-bold text-navy">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal/70">{p.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

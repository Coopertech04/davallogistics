import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Plane,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { CONTACT, whatsappLink, WHATSAPP_MESSAGES } from '@/lib/constants';
import { optimizedImageSrcSet, optimizedVehicleImageUrl } from '@/lib/images';

const MAPS_EMBED_SRC =
  'https://www.google.com/maps?q=Benin+Airport,+Benin+City,+Edo+State,+Nigeria&output=embed';
const MAPS_DIRECTIONS_URL =
  'https://www.google.com/maps/dir/?api=1&destination=Benin+Airport,+Benin+City,+Edo+State,+Nigeria';

const TOPICS = [
  'Airport Transfer',
  'Executive Vehicle Hire',
  'Corporate Travel',
  'General Enquiry',
] as const;

type Topic = (typeof TOPICS)[number];

interface ContactFormData {
  fullName: string;
  phone: string;
  email: string;
  topic: Topic;
  message: string;
}

interface ContactFormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  message?: string;
}

const CONTACT_CHANNELS = [
  {
    title: 'Call Us Directly',
    value: CONTACT.phoneDisplay,
    helper: 'Speak with our dispatch team right away',
    href: `tel:${CONTACT.phoneTel}`,
    external: false,
    actionLabel: 'Call now',
    Icon: Phone,
    accent: 'bg-brand/10 text-brand',
  },
  {
    title: 'WhatsApp Concierge',
    value: 'Instant Chat',
    helper: 'Fastest way to confirm availability & pricing',
    href: whatsappLink(WHATSAPP_MESSAGES.general),
    external: true,
    actionLabel: 'Open WhatsApp',
    Icon: MessageCircle,
    accent: 'bg-[#20C968]/15 text-[#087A3D]',
  },
  {
    title: 'Email Us',
    value: CONTACT.email,
    helper: 'For corporate accounts & formal itineraries',
    href: `mailto:${CONTACT.email}`,
    external: false,
    actionLabel: 'Send email',
    Icon: Mail,
    accent: 'bg-brand/10 text-brand',
  },
  {
    title: 'Visit Our Base',
    value: 'Benin Airport',
    helper: 'Benin City, Edo State, Nigeria',
    href: MAPS_DIRECTIONS_URL,
    external: true,
    actionLabel: 'Get directions',
    Icon: MapPin,
    accent: 'bg-brand/10 text-brand',
  },
];

function buildContactWhatsAppMessage(data: ContactFormData): string {
  return [
    'Hello Daval Logistics,',
    '',
    `Topic: ${data.topic}`,
    `Full Name: ${data.fullName.trim()}`,
    `Phone Number: ${data.phone.trim()}`,
    `Email: ${data.email.trim() || 'Not provided'}`,
    '',
    'Message:',
    data.message.trim(),
  ].join('\n');
}

export default function ContactPage() {
  const [form, setForm] = useState<ContactFormData>({
    fullName: '',
    phone: '',
    email: '',
    topic: 'Airport Transfer',
    message: '',
  });
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);

  const update = <K extends keyof ContactFormData>(
    field: K,
    value: ContactFormData[K],
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (field in errors) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    setWhatsappUrl(null);
  };

  const validate = (): ContactFormErrors => {
    const found: ContactFormErrors = {};
    if (!form.fullName.trim()) {
      found.fullName = 'Please enter your name.';
    }
    if (!form.phone.trim()) {
      found.phone = 'Please enter your phone number.';
    } else if (!/^[+\d][\d\s-]{6,}$/.test(form.phone.trim())) {
      found.phone = 'Please enter a valid phone number.';
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      found.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 8) {
      found.message = 'Please share a few details about your request.';
    }
    return found;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    const url = whatsappLink(buildContactWhatsAppMessage(form));
    setWhatsappUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const inputBase =
    'w-full rounded-xl border bg-white px-4 py-3 text-sm text-charcoal placeholder:text-charcoal/50 transition-colors focus:outline-none focus:ring-2 focus:ring-brand/25';

  const fieldClass = (error?: string) =>
    `${inputBase} ${
      error
        ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
        : 'border-silver-blue/50 focus:border-brand'
    }`;

  return (
    <>
      {/* Editorial Contact Hero */}
      <section className="relative overflow-hidden bg-[#061D3A] pt-32 pb-20 text-white md:pt-40 md:pb-24">
        <img
          src={optimizedVehicleImageUrl('/Lexus/Full%20view.png', 1440)}
          srcSet={optimizedImageSrcSet('/Lexus/Full%20view.png', [960, 1440])}
          sizes="100vw"
          width="1448"
          height="1086"
          alt=""
          aria-hidden="true"
          loading="eager"
          decoding="async"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-25"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(100deg,rgba(4,16,34,0.95)_0%,rgba(6,29,58,0.88)_55%,rgba(6,29,58,0.75)_100%)]"
        />

        <div className="container-page relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="max-w-2xl"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.08] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#A8CCF8] backdrop-blur-sm">
              <MapPin className="h-3.5 w-3.5 text-[#5EA4F5]" aria-hidden="true" />
              Contact Daval Logistics
            </span>

            <h1 className="mt-5 font-heading text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              Let's Arrange Your Next Journey.
            </h1>

            <p className="mt-4 text-base leading-relaxed text-silver-blue sm:text-lg">
              Have a flight arriving at Benin Airport, need an executive SUV, or want to set up
              corporate travel? Reach our team directly by phone, WhatsApp, or message below.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={whatsappLink(WHATSAPP_MESSAGES.general)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp min-h-11 px-5"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Chat on WhatsApp
              </a>
              <a
                href={`tel:${CONTACT.phoneTel}`}
                className="btn btn-outline-light min-h-11 px-5"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                {CONTACT.phoneDisplay}
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Direct Contact Channels Grid */}
      <section className="bg-cool-grey py-12 md:py-16">
        <div className="container-page">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CONTACT_CHANNELS.map((channel, index) => (
              <motion.a
                key={channel.title}
                href={channel.href}
                target={channel.external ? '_blank' : undefined}
                rel={channel.external ? 'noopener noreferrer' : undefined}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                className="group flex flex-col rounded-2xl border border-silver-blue/25 bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-card-hover"
              >
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-xl ${channel.accent}`}
                >
                  <channel.Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <p className="mt-4 text-xs font-bold uppercase tracking-[0.14em] text-charcoal/55">
                  {channel.title}
                </p>
                <p className="mt-1 [overflow-wrap:anywhere] font-heading text-lg font-extrabold text-navy">
                  {channel.value}
                </p>
                <p className="mt-1.5 flex-1 text-sm leading-relaxed text-charcoal/70">
                  {channel.helper}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand transition-colors group-hover:text-brand-hover">
                  {channel.actionLabel}
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Main Split: Contact Form + Location & Coverage */}
      <section className="bg-white py-16 md:py-24">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left: Quick Message Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-7"
            >
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-2xl border border-silver-blue/30 bg-white p-6 shadow-card sm:p-8"
              >
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                  <div>
                    <h2 className="font-heading text-2xl font-extrabold text-navy">
                      Send Us a Message
                    </h2>
                    <p className="mt-1 text-sm text-charcoal/65">
                      Share your question or travel plan — we respond quickly on WhatsApp and phone.
                    </p>
                  </div>
                </div>

                {/* Topic Selector */}
                <fieldset className="mt-6">
                  <legend className="mb-2.5 block text-sm font-semibold text-navy">
                    What can we help you with?
                  </legend>
                  <div className="flex flex-wrap gap-2">
                    {TOPICS.map((topic) => {
                      const active = form.topic === topic;
                      return (
                        <button
                          key={topic}
                          type="button"
                          onClick={() => update('topic', topic)}
                          aria-pressed={active}
                          className={`rounded-full px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                            active
                              ? 'bg-navy text-white shadow-sm'
                              : 'border border-silver-blue/40 bg-cool-grey/60 text-charcoal hover:border-brand/40 hover:text-navy'
                          }`}
                        >
                          {topic}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  {/* Name */}
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-sm font-semibold text-navy"
                    >
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      autoComplete="name"
                      value={form.fullName}
                      onChange={(e) => update('fullName', e.target.value)}
                      className={fieldClass(errors.fullName)}
                      placeholder="e.g. Osaro Edegbe"
                      aria-invalid={!!errors.fullName}
                      aria-describedby={errors.fullName ? 'contact-name-error' : undefined}
                    />
                    {errors.fullName && <FieldError id="contact-name-error" msg={errors.fullName} />}
                  </div>

                  {/* Phone */}
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="mb-1.5 block text-sm font-semibold text-navy"
                    >
                      Phone Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      autoComplete="tel"
                      value={form.phone}
                      onChange={(e) => update('phone', e.target.value)}
                      className={fieldClass(errors.phone)}
                      placeholder="+234 803 000 0000"
                      aria-invalid={!!errors.phone}
                      aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
                    />
                    {errors.phone && <FieldError id="contact-phone-error" msg={errors.phone} />}
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block text-sm font-semibold text-navy"
                    >
                      Email Address{' '}
                      <span className="text-xs font-normal text-charcoal/65">(optional)</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      autoComplete="email"
                      value={form.email}
                      onChange={(e) => update('email', e.target.value)}
                      className={fieldClass(errors.email)}
                      placeholder="you@example.com"
                      aria-invalid={!!errors.email}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    />
                    {errors.email && <FieldError id="contact-email-error" msg={errors.email} />}
                  </div>

                  {/* Message */}
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="contact-message"
                      className="mb-1.5 block text-sm font-semibold text-navy"
                    >
                      Message or Trip Details <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={form.message}
                      onChange={(e) => update('message', e.target.value)}
                      className={fieldClass(errors.message)}
                      placeholder="Tell us your pickup point, destination, travel date, preferred vehicle, or any questions you have..."
                      aria-invalid={!!errors.message}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    />
                    {errors.message && <FieldError id="contact-message-error" msg={errors.message} />}
                  </div>
                </div>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <button
                    type="submit"
                    className="btn btn-primary min-h-12 !bg-[#0D4A91] px-6 text-base hover:!bg-[#0B56AA]"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    Send via WhatsApp
                  </button>
                  <Link
                    to="/enquiry"
                    className="btn btn-secondary min-h-12 px-5 text-sm"
                  >
                    Need full trip booking form?
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>

                {whatsappUrl && (
                  <div
                    role="status"
                    className="mt-5 flex flex-col gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3.5 text-sm text-emerald-950 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <span className="flex items-center gap-2 font-medium">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                      Your message is prepared for WhatsApp.
                    </span>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-emerald-800 underline underline-offset-2"
                    >
                      Open WhatsApp again
                    </a>
                  </div>
                )}
              </form>
            </motion.div>

            {/* Right: Benin Airport Map & Service Coverage */}
            <motion.aside
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="space-y-6 lg:col-span-5"
            >
              {/* Map Card */}
              <div className="overflow-hidden rounded-2xl border border-silver-blue/35 bg-white shadow-card">
                <iframe
                  title="Daval Logistics at Benin Airport, Benin City"
                  src={MAPS_EMBED_SRC}
                  width="100%"
                  height="260"
                  style={{ border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
                <div className="p-6">
                  <h2 className="font-heading text-lg font-extrabold text-navy">
                    Benin Airport Operations Base
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-charcoal/75">
                    {CONTACT.locationFull}
                  </p>
                  <a
                    href={MAPS_DIRECTIONS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand hover:text-brand-hover"
                  >
                    <Navigation className="h-4 w-4" aria-hidden="true" />
                    Open in Google Maps
                  </a>
                </div>
              </div>

              {/* Service Coverage & Fleet Card */}
              <div className="overflow-hidden rounded-2xl bg-navy text-white shadow-card">
                <div className="relative h-36 overflow-hidden">
                  <img
                    src={optimizedVehicleImageUrl(
                      '/images/Chevrolet-suburban/Side%20profile%20-%20Copy.png',
                      960,
                    )}
                    srcSet={optimizedImageSrcSet('/images/Chevrolet-suburban/Side%20profile%20-%20Copy.png')}
                    sizes="(min-width: 1280px) 460px, (min-width: 1024px) 40vw, calc(100vw - 2rem)"
                    alt="Daval Logistics Chevrolet Suburban executive SUV"
                    width="1595"
                    height="986"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-center opacity-80"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-navy via-navy/45 to-transparent"
                  />
                </div>
                <div className="p-6 pt-3">
                  <h2 className="font-heading text-lg font-bold text-white">
                    Where We Operate
                  </h2>
                  <ul className="mt-4 space-y-3 text-sm text-silver-blue">
                    <li className="flex items-start gap-3">
                      <Plane className="mt-0.5 h-4 w-4 shrink-0 text-[#5EA4F5]" aria-hidden="true" />
                      <span>Benin Airport meet-and-greet pickups &amp; timely drop-offs</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#5EA4F5]" aria-hidden="true" />
                      <span>Executive, private &amp; corporate transport across Benin City &amp; Edo State</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#5EA4F5]" aria-hidden="true" />
                      <span>Pre-booked early morning, evening &amp; interstate journeys</span>
                    </li>
                  </ul>
                  <Link
                    to="/fleet"
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#A8CCF8] transition-colors hover:text-white"
                  >
                    Browse our vehicle fleet
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </motion.aside>
          </div>
        </div>
      </section>
    </>
  );
}

function FieldError({ id, msg }: { id: string; msg: string }) {
  return (
    <p id={id} role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600">
      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      {msg}
    </p>
  );
}

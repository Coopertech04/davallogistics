import { useEffect, useRef, useState, type FormEvent } from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  MessageCircle,
  Phone,
  Send,
  AlertCircle,
} from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import { CONTACT, whatsappLink, WHATSAPP_MESSAGES } from '@/lib/constants';
import {
  buildEnquiryWhatsAppMessage,
  type EnquiryFormData,
  type ServiceOption,
} from '@/lib/enquiry';

const SERVICES: ServiceOption[] = [
  'Airport Transfers',
  'Executive Transportation',
  'Private Transportation',
  'Corporate Travel',
];

interface FormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  serviceRequired?: string;
  vehiclePreference?: string;
  pickupLocation?: string;
  destination?: string;
  travelDate?: string;
}

const EMPTY: EnquiryFormData = {
  fullName: '',
  phone: '',
  email: '',
  serviceRequired: '',
  vehiclePreference: '',
  pickupLocation: '',
  destination: '',
  travelDate: '',
  additionalInfo: '',
};

interface LocationState {
  service?: ServiceOption;
  vehiclePreference?: string;
  additionalInfo?: string;
}

export default function EnquiryPage() {
  const location = useLocation();
  const preset = location.state as LocationState | null;

  const [form, setForm] = useState<EnquiryFormData>({
    ...EMPTY,
    serviceRequired: preset?.service ?? '',
    vehiclePreference: preset?.vehiclePreference ?? '',
    additionalInfo: preset?.additionalInfo ?? '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);
  const enquiryPrepared = useRef(false);

  useEffect(() => {
    if (!preset) return;
    setForm((prev) => ({
      ...prev,
      serviceRequired: preset.service ?? prev.serviceRequired,
      vehiclePreference: preset.vehiclePreference ?? prev.vehiclePreference,
      additionalInfo: preset.additionalInfo ?? prev.additionalInfo,
    }));
    setWhatsappUrl(null);
    enquiryPrepared.current = false;
  }, [preset]);

  const now = new Date();
  const todayLocal = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;

  const update = (field: keyof EnquiryFormData, value: string) => {
    setForm((f) => ({ ...f, [field]: value }));
    setErrors((e) => ({ ...e, [field]: undefined }));
    setWhatsappUrl(null);
    enquiryPrepared.current = false;
  };

  const validate = (): FormErrors => {
    const e: FormErrors = {};
    if (!form.fullName.trim()) e.fullName = 'Please enter your full name.';
    if (!form.phone.trim()) {
      e.phone = 'Please enter your phone number.';
    } else if (!/^[+\d][\d\s-]{6,}$/.test(form.phone.trim())) {
      e.phone = 'Please enter a valid phone number.';
    }
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      e.email = 'Please enter a valid email address.';
    }
    if (!form.serviceRequired) e.serviceRequired = 'Please select a service.';
    if (!form.vehiclePreference.trim())
      e.vehiclePreference = 'Please tell us your vehicle preference.';
    if (!form.pickupLocation.trim()) e.pickupLocation = 'Please enter a pickup location.';
    if (!form.destination.trim()) e.destination = 'Please enter a destination.';
    if (!form.travelDate) e.travelDate = 'Please choose a preferred travel date.';
    return e;
  };

  const handleSubmit = (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    if (enquiryPrepared.current || whatsappUrl) return;

    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    enquiryPrepared.current = true;
    setSubmitting(true);
    const url = whatsappLink(buildEnquiryWhatsAppMessage(form));
    setWhatsappUrl(url);
    try {
      window.open(url, '_blank', 'noopener,noreferrer');
    } finally {
      setSubmitting(false);
    }
  };

  const inputBase =
    'w-full rounded-lg border bg-white px-4 py-2.5 text-sm text-charcoal placeholder:text-charcoal/50 transition-colors focus:outline-none focus:ring-2 focus:ring-brand/30';

  const fieldClass = (hasError?: string) =>
    `${inputBase} ${hasError ? 'border-red-400 focus:ring-red-200' : 'border-silver-blue/50 focus:border-brand'}`;

  return (
    <>
      <PageHeader
        eyebrow="Enquiry"
        title="Make an Enquiry"
        description="Tell us where you need to go and what kind of transportation you require. Our team will be happy to assist."
      />

      <section className="bg-white py-16 md:py-24">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-3 lg:gap-12">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-2"
            >
              <form
                id="enquiry-form"
                onSubmit={handleSubmit}
                noValidate
                className="rounded-2xl border border-cool-grey bg-white p-6 md:p-8 shadow-card"
              >
                <h2 className="font-heading text-xl font-bold text-navy">Trip Details</h2>
                <p className="mt-1 text-sm text-charcoal/60">
                  Fields marked with <span className="text-red-500">*</span> are required.
                </p>

                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  {/* Full name */}
                  <div className="sm:col-span-2">
                    <label htmlFor="fullName" className="block text-sm font-medium text-navy mb-1.5">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      autoComplete="name"
                      value={form.fullName}
                      onChange={(e) => update('fullName', e.target.value)}
                      className={fieldClass(errors.fullName)}
                      placeholder="e.g. John Doe"
                      aria-invalid={!!errors.fullName}
                      aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                    />
                    {errors.fullName && <FieldError id="fullName-error" msg={errors.fullName} />}
                  </div>

                  {/* Phone */}
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-navy mb-1.5">
                      Phone Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      autoComplete="tel"
                      value={form.phone}
                      onChange={(e) => update('phone', e.target.value)}
                      className={fieldClass(errors.phone)}
                      placeholder="e.g. +234 803 000 0000"
                      aria-invalid={!!errors.phone}
                      aria-describedby={errors.phone ? 'phone-error' : undefined}
                    />
                    {errors.phone && <FieldError id="phone-error" msg={errors.phone} />}
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-navy mb-1.5">
                      Email Address <span className="text-charcoal/65 text-xs">(optional)</span>
                    </label>
                    <input
                      id="email"
                      type="email"
                      autoComplete="email"
                      value={form.email}
                      onChange={(e) => update('email', e.target.value)}
                      className={fieldClass(errors.email)}
                      placeholder="you@example.com"
                      aria-invalid={!!errors.email}
                      aria-describedby={errors.email ? 'email-error' : undefined}
                    />
                    {errors.email && <FieldError id="email-error" msg={errors.email} />}
                  </div>

                  {/* Service */}
                  <div>
                    <label
                      htmlFor="serviceRequired"
                      className="block text-sm font-medium text-navy mb-1.5"
                    >
                      Service Required <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="serviceRequired"
                      value={form.serviceRequired}
                      onChange={(e) => update('serviceRequired', e.target.value)}
                      className={fieldClass(errors.serviceRequired)}
                      aria-invalid={!!errors.serviceRequired}
                      aria-describedby={errors.serviceRequired ? 'serviceRequired-error' : undefined}
                    >
                      <option value="" disabled>
                        Select a service
                      </option>
                      {SERVICES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                    {errors.serviceRequired && <FieldError id="serviceRequired-error" msg={errors.serviceRequired} />}
                  </div>

                  {/* Travel date */}
                  <div>
                    <label
                      htmlFor="travelDate"
                      className="block text-sm font-medium text-navy mb-1.5"
                    >
                      Preferred Travel Date <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="travelDate"
                      type="date"
                      min={todayLocal}
                      value={form.travelDate}
                      onChange={(e) => update('travelDate', e.target.value)}
                      className={fieldClass(errors.travelDate)}
                      aria-invalid={!!errors.travelDate}
                      aria-describedby={errors.travelDate ? 'travelDate-error' : undefined}
                    />
                    {errors.travelDate && <FieldError id="travelDate-error" msg={errors.travelDate} />}
                  </div>

                  {/* Vehicle preference */}
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="vehiclePreference"
                      className="block text-sm font-medium text-navy mb-1.5"
                    >
                      Preferred Vehicle <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="vehiclePreference"
                      type="text"
                      value={form.vehiclePreference}
                      onChange={(e) => update('vehiclePreference', e.target.value)}
                      className={fieldClass(errors.vehiclePreference)}
                      placeholder="e.g. Executive SUV, sedan, or any specific vehicle you prefer"
                      aria-invalid={!!errors.vehiclePreference}
                      aria-describedby={errors.vehiclePreference ? 'vehiclePreference-error' : undefined}
                    />
                    <p className="mt-1 text-xs text-charcoal/65">
                      You're not limited to a fleet list — tell us the vehicle you'd like and we'll
                      do our best to provide it.
                    </p>
                    {errors.vehiclePreference && <FieldError id="vehiclePreference-error" msg={errors.vehiclePreference} />}
                  </div>

                  {/* Pickup */}
                  <div>
                    <label
                      htmlFor="pickupLocation"
                      className="block text-sm font-medium text-navy mb-1.5"
                    >
                      Pickup Location <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="pickupLocation"
                      type="text"
                      value={form.pickupLocation}
                      onChange={(e) => update('pickupLocation', e.target.value)}
                      className={fieldClass(errors.pickupLocation)}
                      placeholder="e.g. Benin Airport"
                      aria-invalid={!!errors.pickupLocation}
                      aria-describedby={errors.pickupLocation ? 'pickupLocation-error' : undefined}
                    />
                    {errors.pickupLocation && <FieldError id="pickupLocation-error" msg={errors.pickupLocation} />}
                  </div>

                  {/* Destination */}
                  <div>
                    <label
                      htmlFor="destination"
                      className="block text-sm font-medium text-navy mb-1.5"
                    >
                      Destination <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="destination"
                      type="text"
                      value={form.destination}
                      onChange={(e) => update('destination', e.target.value)}
                      className={fieldClass(errors.destination)}
                      placeholder="e.g. Hotel in Benin City"
                      aria-invalid={!!errors.destination}
                      aria-describedby={errors.destination ? 'destination-error' : undefined}
                    />
                    {errors.destination && <FieldError id="destination-error" msg={errors.destination} />}
                  </div>

                  {/* Additional info */}
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="additionalInfo"
                      className="block text-sm font-medium text-navy mb-1.5"
                    >
                      Additional Information{' '}
                      <span className="text-charcoal/65 text-xs">(optional)</span>
                    </label>
                    <textarea
                      id="additionalInfo"
                      rows={4}
                      value={form.additionalInfo}
                      onChange={(e) => update('additionalInfo', e.target.value)}
                      className={fieldClass(undefined)}
                      placeholder="Any special requests, number of passengers, luggage, etc."
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={submitting || !!whatsappUrl}
                  className="mt-6 btn btn-primary w-full sm:w-auto disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {submitting ? (
                    <>
                      <Send className="h-4 w-4" />
                      Opening WhatsApp…
                    </>
                  ) : whatsappUrl ? (
                    <>
                      <MessageCircle className="h-4 w-4" />
                      Enquiry Ready
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Continue to WhatsApp
                    </>
                  )}
                </button>
                <p className="mt-3 text-sm text-charcoal/65">
                  WhatsApp will open with your message. Review it and press Send in WhatsApp to
                  complete your enquiry.
                </p>
                {whatsappUrl && (
                  <div
                    role="status"
                    className="mt-4 flex flex-col gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <span>Your message is ready. If WhatsApp did not open, use this link:</span>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold underline underline-offset-2"
                    >
                      Open WhatsApp enquiry
                    </a>
                  </div>
                )}
              </form>
            </motion.div>

            {/* Contact sidebar */}
            <motion.aside
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:col-span-1 space-y-5"
            >
              <div className="rounded-2xl bg-navy p-6 text-white">
                <h2 className="font-heading text-lg font-bold">Prefer to talk directly?</h2>
                <p className="mt-2 text-sm text-silver-blue leading-relaxed">
                  Reach our team right away via WhatsApp or telephone — we're ready to help plan
                  your trip.
                </p>
                <div className="mt-5 flex flex-col gap-3">
                  <a
                    href={whatsappLink(WHATSAPP_MESSAGES.booking)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-whatsapp w-full"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Chat on WhatsApp
                  </a>
                  <a href={`tel:${CONTACT.phoneTel}`} className="btn btn-outline-light w-full">
                    <Phone className="h-4 w-4" />
                    {CONTACT.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="rounded-2xl border border-cool-grey bg-cool-grey/40 p-6">
                <h2 className="font-heading text-base font-bold text-navy">What happens next?</h2>
                <ol className="mt-4 space-y-3 text-sm text-charcoal/75">
                  {[
                    'Review and send your enquiry in WhatsApp.',
                    'Our team reviews your request and details.',
                    'We contact you to confirm your trip arrangements.',
                  ].map((step, i) => (
                    <li key={step} className="flex gap-3">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand text-white text-xs font-bold">
                        {i + 1}
                      </span>
                      <span className="leading-relaxed">{step}</span>
                    </li>
                  ))}
                </ol>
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

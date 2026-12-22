import { MessageCircle, Phone } from 'lucide-react';
import { CONTACT, whatsappLink, WHATSAPP_MESSAGES } from '@/lib/constants';

export default function FloatingWhatsApp() {
  return (
    <div
      className="pointer-events-none fixed z-40 flex flex-col gap-2 sm:gap-3"
      style={{
        bottom: 'calc(1rem + env(safe-area-inset-bottom))',
        right: 'calc(1rem + env(safe-area-inset-right))',
      }}
    >
      <a
        href={`tel:${CONTACT.phoneTel}`}
        aria-label={`Call Daval Logistics at ${CONTACT.phoneDisplay}`}
        className="pointer-events-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#0D4A91] text-white shadow-lg shadow-black/25 transition-transform hover:scale-105 active:scale-95 sm:h-14 sm:w-14"
      >
        <Phone className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
      </a>
      <a
        href={whatsappLink(WHATSAPP_MESSAGES.general)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Daval Logistics on WhatsApp"
        className="pointer-events-auto relative flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-[#25D366]/30 transition-transform hover:scale-105 active:scale-95 sm:h-14 sm:w-14"
      >
        <MessageCircle className="h-6 w-6 sm:h-7 sm:w-7" aria-hidden="true" />
        <span className="pointer-events-none absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-20 motion-reduce:hidden" />
      </a>
    </div>
  );
}

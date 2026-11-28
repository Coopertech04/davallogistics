export const CONTACT = {
  phoneDisplay: '+234 803 493 9814',
  phoneTel: '+2348034939814',
  whatsappNumber: '2348034939814',
  whatsappUrl: 'https://wa.me/2348034939814',
  locationShort: 'Benin Airport, Benin City, Edo State',
  locationFull:
    'Daval Logistics, Benin Airport, Benin City, Edo State, Nigeria',
  email: 'info@davallogistics.com',
} as const;

export function whatsappLink(message: string): string {
  return `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_MESSAGES = {
  general:
    "Hello Daval Logistics, I'd like to make an enquiry about your transportation services.",
  service: (service: string) =>
    `Hello Daval Logistics, I'm interested in your ${service} service. Could you please provide more information?`,
  vehicle:
    "Hello Daval Logistics, I'd like to request a specific vehicle for an upcoming trip. Could you assist me?",
  customVehicle:
    "Hello Daval Logistics, I'm interested in arranging a vehicle that isn't currently listed in your fleet. Could you please let me know if you can assist?",
  vehicleInterest: (vehicleName: string) =>
    `Hello Daval Logistics, I'm interested in hiring the ${vehicleName}. Please provide more information about availability and pricing.`,
  booking:
    "Hello Daval Logistics, I'd like to book a trip. Could you assist me with the arrangements?",
  fleet:
    "Hello Daval Logistics, I'd like to enquire about your available vehicle options for an upcoming trip.",
} as const;

export type ServiceOption =
  | 'Airport Transfers'
  | 'Executive Transportation'
  | 'Private Transportation'
  | 'Corporate Travel';

export interface EnquiryFormData {
  fullName: string;
  phone: string;
  email?: string;
  serviceRequired: ServiceOption | '';
  vehiclePreference: string;
  pickupLocation: string;
  destination: string;
  travelDate: string;
  additionalInfo?: string;
}

function optionalValue(value?: string): string {
  return value?.trim() || 'Not provided';
}

export function buildEnquiryWhatsAppMessage(data: EnquiryFormData): string {
  return [
    'Hello Daval Logistics,',
    '',
    'I would like to make a transportation enquiry.',
    '',
    `Full Name: ${data.fullName.trim()}`,
    `Phone Number: ${data.phone.trim()}`,
    `Email Address: ${optionalValue(data.email)}`,
    `Service Required: ${data.serviceRequired || 'Not provided'}`,
    `Vehicle Preference: ${data.vehiclePreference.trim()}`,
    `Pickup Location: ${data.pickupLocation.trim()}`,
    `Destination: ${data.destination.trim()}`,
    `Travel Date: ${data.travelDate}`,
    `Additional Information: ${optionalValue(data.additionalInfo)}`,
    '',
    'Thank you.',
  ].join('\n');
}

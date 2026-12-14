import type { VehicleImage } from '@/lib/images';

export interface FleetVehicle {
  id: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  passengerCapacity: number;
  services: string[];
  exteriorImages: VehicleImage[];
  interiorImages: VehicleImage[];
  specifications?: string[];
  availabilityStatus?: string;
}

export const VEHICLES: FleetVehicle[] = [
  {
    id: 'chevrolet-suburban',
    name: 'Chevrolet Suburban',
    category: 'Full-Size Executive SUV',
    tagline: 'Commanding space for airport arrivals, families and interstate travel.',
    description:
      'Spacious executive SUV suitable for airport transfers, family journeys and comfortable long-distance transportation.',
    passengerCapacity: 7,
    services: ['Airport Transfers', 'Family Travel', 'Long-Distance Travel'],
    exteriorImages: [
      {
        src: '/images/Chevrolet-suburban/Side%20profile%20-%20Copy.png',
        alt: 'Chevrolet Suburban side profile',
        width: 1595,
        height: 986,
      },
      {
        src: '/images/Chevrolet-suburban/Back%20exterior.png',
        alt: 'Chevrolet Suburban rear exterior',
        width: 1086,
        height: 1448,
      },
      {
        src: '/images/Chevrolet-suburban/Rear%20view.png',
        alt: 'Chevrolet Suburban rear view',
        width: 1086,
        height: 1448,
      },
      {
        src: '/images/Chevrolet-suburban/Main%20exterior.png',
        alt: 'Chevrolet Suburban main exterior view',
        width: 1277,
        height: 1232,
      },
      {
        src: '/images/Chevrolet-suburban/Main%20exterior%20%282%29.png',
        alt: 'Chevrolet Suburban additional exterior view',
        width: 1086,
        height: 1448,
      },
    ],
    interiorImages: [
      {
        src: '/images/Chevrolet-suburban/Front%20Interior%201.jpg',
        alt: 'Chevrolet Suburban front interior',
        width: 4000,
        height: 3000,
      },
      {
        src: '/images/Chevrolet-suburban/Fron%20interior%202.jpg',
        alt: 'Chevrolet Suburban front cabin interior',
        width: 4000,
        height: 3000,
      },
      {
        src: '/images/Chevrolet-suburban/Front%20interior%204.jpg',
        alt: 'Chevrolet Suburban front interior detail',
        width: 4000,
        height: 3000,
      },
      {
        src: '/images/Chevrolet-suburban/Back%20interior%201.png',
        alt: 'Chevrolet Suburban rear interior',
        width: 1448,
        height: 1086,
      },
      {
        src: '/images/Chevrolet-suburban/Dashboard.jpg',
        alt: 'Chevrolet Suburban dashboard',
        width: 4000,
        height: 3000,
      },
      {
        src: '/images/Chevrolet-suburban/Seats.png',
        alt: 'Chevrolet Suburban passenger seats',
        width: 1448,
        height: 1086,
      },
    ],
  },
  {
    id: 'lexus',
    name: 'Lexus',
    category: 'Executive Luxury',
    tagline: 'Refined, discreet cabin tailored for executives and private city trips.',
    description:
      'Premium luxury vehicle designed for executive transportation, private trips and comfortable city travel.',
    passengerCapacity: 4,
    services: ['Executive Travel', 'Private Trips', 'City Travel'],
    exteriorImages: [
      {
        src: '/Lexus/Full%20view.png',
        alt: 'Lexus full exterior view',
        width: 1448,
        height: 1086,
      },
      {
        src: '/Lexus/Exterior%20view.png',
        alt: 'Lexus exterior view',
        width: 1086,
        height: 1448,
      },
      {
        src: '/Lexus/Exterior%20view%202.png',
        alt: 'Lexus second exterior view',
        width: 1086,
        height: 1448,
      },
      {
        src: '/Lexus/Exterior%20views%203.png',
        alt: 'Lexus third exterior view',
        width: 1448,
        height: 1086,
      },
      {
        src: '/Lexus/Exterior%20views%204.png',
        alt: 'Lexus fourth exterior view',
        width: 1086,
        height: 1448,
      },
      {
        src: '/Lexus/Exterior%20views%205.png',
        alt: 'Lexus fifth exterior view',
        width: 1448,
        height: 1086,
      },
    ],
    interiorImages: [
      {
        src: '/Lexus/Front%20interiors.jpg',
        alt: 'Lexus front interior',
        width: 4000,
        height: 3000,
      },
      {
        src: '/Lexus/Front%20interior%202.jpg',
        alt: 'Lexus front cabin interior',
        width: 4000,
        height: 3000,
      },
      {
        src: '/Lexus/Back%20interiors.jpg',
        alt: 'Lexus rear interior',
        width: 4000,
        height: 3000,
      },
      {
        src: '/Lexus/Dashboard.png',
        alt: 'Lexus dashboard',
        width: 1448,
        height: 1086,
      },
    ],
  },
  {
    id: 'toyota-prado',
    name: 'Toyota Prado',
    category: 'Versatile Executive SUV',
    tagline: 'Composed comfort across Benin City streets and regional Edo State routes.',
    description:
      'An SUV option suited to executive travel, airport transfers and private transportation.',
    passengerCapacity: 7,
    services: ['Executive Travel', 'Airport Transfers', 'Private Travel'],
    exteriorImages: [
      {
        src: '/Toyota-prado/Exterior-full.jpg',
        alt: 'Toyota Prado full exterior view',
        width: 4000,
        height: 3000,
      },
      {
        src: '/Toyota-prado/Exterior%20sides.png',
        alt: 'Toyota Prado side exterior',
        width: 1086,
        height: 1448,
      },
      {
        src: '/Toyota-prado/Exterior%20rear%20view.jpg',
        alt: 'Toyota Prado rear exterior',
        width: 4000,
        height: 3000,
      },
    ],
    interiorImages: [
      {
        src: '/Toyota-prado/Interior%20Dashboard.jpg',
        alt: 'Toyota Prado dashboard',
        width: 4000,
        height: 3000,
      },
      {
        src: '/Toyota-prado/Interior%20back.jpg',
        alt: 'Toyota Prado rear interior',
        width: 4000,
        height: 3000,
      },
      {
        src: '/Toyota-prado/Interior%20sides.jpg',
        alt: 'Toyota Prado side interior',
        width: 4000,
        height: 3000,
      },
    ],
  },
];

export function getVehicleEnquiryState(vehicleName: string) {
  return {
    service: 'Executive Transportation' as const,
    vehiclePreference: vehicleName,
    additionalInfo: `I'm interested in hiring the ${vehicleName}. Please provide more information about availability and pricing.`,
  };
}

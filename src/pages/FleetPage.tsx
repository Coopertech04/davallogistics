import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Eye,
  MapPin,
  MessageCircle,
  Plane,
  Search,
  UserRound,
  X,
} from 'lucide-react';
import { whatsappLink, WHATSAPP_MESSAGES } from '@/lib/constants';
import {
  optimizedVehicleImageUrl,
  vehicleImageSrcSet,
  type VehicleImage,
} from '@/lib/images';

interface FleetVehicle {
  id: string;
  name: string;
  description: string;
  passengerCapacity: number;
  services: string[];
  exteriorImages: VehicleImage[];
  interiorImages: VehicleImage[];
  specifications?: string[];
  availabilityStatus?: string;
}

const VEHICLE_MODAL_IMAGE_SIZES = '(max-width: 672px) calc(100vw - 2rem), 672px';

const VEHICLES: FleetVehicle[] = [
  {
    id: 'chevrolet-suburban',
    name: 'Chevrolet Suburban',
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

function getVehicleEnquiryState(vehicleName: string) {
  return {
    service: 'Executive Transportation' as const,
    vehiclePreference: vehicleName,
    additionalInfo: `I'm interested in hiring the ${vehicleName}. Please provide more information about availability and pricing.`,
  };
}

export default function FleetPage() {
  return (
    <>
      <FleetGallery />
      <CustomVehicleRequests />
    </>
  );
}

/* --------------------------- Fleet Gallery ------------------------------ */

function FleetGallery() {
  const [selectedVehicle, setSelectedVehicle] = useState<FleetVehicle | null>(null);

  return (
    <section className="bg-cool-grey pb-14 pt-28 md:pb-20 md:pt-32">
      <div className="container-page">
        <div className="mb-8">
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#0D4A91]">
            Our Fleet
          </span>
          <h1 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-[#071F3D] md:text-4xl">
            Our Vehicle Fleet
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-charcoal/70">
            A premium selection of executive vehicles for airport transfers, business and private
            travel.
          </p>
        </div>

        <div className="grid auto-rows-fr gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {VEHICLES.map((vehicle, index) => (
            <motion.article
              key={vehicle.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              whileHover={{ y: -4 }}
              className="flex h-full flex-col overflow-hidden rounded-2xl border border-cool-grey bg-white shadow-card"
            >
              <div className="relative h-48 w-full bg-cool-grey sm:h-[200px]">
                <img
                  src={optimizedVehicleImageUrl(vehicle.exteriorImages[0].src, 960)}
                  srcSet={vehicleImageSrcSet(vehicle.exteriorImages[0])}
                  sizes="(min-width: 1280px) 368px, (min-width: 1024px) 30vw, (min-width: 640px) 50vw, calc(100vw - 3rem)"
                  alt={vehicle.exteriorImages[0].alt}
                  width={vehicle.exteriorImages[0].width}
                  height={vehicle.exteriorImages[0].height}
                  className="absolute inset-0 h-full w-full object-cover object-center"
                  loading={index === 0 ? 'eager' : 'lazy'}
                  fetchPriority={index === 0 ? 'high' : 'auto'}
                  decoding="async"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h2 className="min-h-12 font-heading text-xl font-bold leading-6 text-[#071F3D]">
                  {vehicle.name}
                </h2>
                <p className="mt-2 min-h-[3.75rem] text-sm leading-5 text-charcoal/70">
                  {vehicle.description}
                </p>
                <div className="mt-3 inline-flex items-center gap-2 self-start rounded-lg bg-cool-grey px-3 py-2 text-sm text-[#071F3D]">
                  <UserRound className="h-4 w-4 text-[#0D4A91]" aria-hidden="true" />
                  <span className="font-semibold">
                    {vehicle.passengerCapacity} passengers
                    <span className="ml-1 font-normal text-charcoal/60">
                      {' '}(excluding driver)
                    </span>
                  </span>
                </div>
                <ul
                  aria-label={`${vehicle.name} suitable services`}
                  className="mt-3 flex min-h-12 flex-wrap content-start gap-1.5"
                >
                  {vehicle.services.map((service) => (
                    <li
                      key={service}
                      className="rounded-full bg-[#071F3D]/[0.06] px-2.5 py-1 text-[11px] font-medium text-[#071F3D]"
                    >
                      {service}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto grid grid-cols-1 gap-1.5 pt-4 xl:grid-cols-2">
                  <Link
                    to="/enquiry"
                    state={getVehicleEnquiryState(vehicle.name)}
                    className="btn btn-primary w-full px-3 text-sm !bg-[#0D4A91] hover:!bg-[#0B3F7A] xl:col-span-2"
                  >
                    <ArrowRight className="h-4 w-4 shrink-0" />
                    Enquire About This Vehicle
                  </Link>
                  <button
                    type="button"
                    onClick={() => setSelectedVehicle(vehicle)}
                    className="btn btn-secondary min-h-9 w-full border-[#0D4A91]/30 px-3 py-2 text-sm text-[#0D4A91] hover:!border-[#0D4A91] hover:!bg-[#0D4A91] hover:!text-white xl:gap-1 xl:px-2 xl:text-xs"
                  >
                    <Eye className="h-4 w-4 shrink-0" />
                    View More Details
                  </button>
                  <a
                    href={whatsappLink(WHATSAPP_MESSAGES.vehicleInterest(vehicle.name))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn min-h-9 w-full border border-[#20C968]/30 bg-[#20C968]/[0.08] px-3 py-2 text-sm text-[#087A3D] hover:bg-[#20C968]/[0.16] xl:gap-1 xl:px-2 xl:text-xs"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" />
                    Ask on WhatsApp
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
        {selectedVehicle && (
          <VehicleDetailsDialog
            vehicle={selectedVehicle}
            onClose={() => setSelectedVehicle(null)}
          />
        )}
      </div>
    </section>
  );
}

function CustomVehicleRequests() {
  const enquiryState = {
    service: 'Executive Transportation' as const,
    vehiclePreference: 'Custom vehicle request',
    additionalInfo:
      "I'm looking for a vehicle that isn't currently listed in the fleet. Please let me know what options may be available.",
  };
  const requestDetails = [
    {
      title: 'Tell us your preference',
      description: 'Share the vehicle type, features or style you have in mind for your trip.',
      Icon: Search,
    },
    {
      title: 'We arrange it',
      description: 'Our team works to source the vehicle that best matches your request.',
      Icon: MessageCircle,
    },
    {
      title: 'Airport & beyond',
      description: 'From Benin Airport pickups to long-distance travel, we cover your route.',
      Icon: Plane,
    },
    {
      title: 'Local & reliable',
      description: 'Based in Benin City, we know Edo State routes and conditions well.',
      Icon: MapPin,
    },
  ];

  return (
    <section className="bg-[#071F3D] py-16 text-white md:py-20">
      <div className="container-page grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#79A9E3]">
            Custom Vehicle Requests
          </span>
          <h2 className="mt-3 max-w-xl font-heading text-3xl font-extrabold leading-tight tracking-tight md:text-4xl">
            Looking for Something Specific?
          </h2>
          <p className="mt-5 max-w-xl text-base leading-7 text-[#C2D1E2]">
            You're not limited to the vehicles displayed in our gallery. If you have a particular
            vehicle in mind — whether for comfort, capacity or style — let us know. We'll do our
            best to arrange exactly what your journey requires.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link
              to="/enquiry#enquiry-form"
              state={enquiryState}
              className="btn btn-primary min-h-11 !bg-[#0D4A91] hover:!bg-[#0B3F7A]"
            >
              Request a Vehicle
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={whatsappLink(WHATSAPP_MESSAGES.customVehicle)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp min-h-11 !bg-[#20C968] hover:!bg-[#1bb45d]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Enquire on WhatsApp
            </a>
          </div>
          <Link
            to="/enquiry#enquiry-form"
            state={enquiryState}
            className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#DCE8F5] transition-colors hover:text-white focus-visible:rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#79A9E3]"
          >
            Go to the enquiry form
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {requestDetails.map(({ title, description, Icon }) => (
            <article
              key={title}
              className="h-full rounded-xl border border-[#7890AA]/25 bg-white/[0.045] p-5 transition duration-200 hover:-translate-y-0.5 hover:border-[#79A9E3]/50 hover:bg-white/[0.07]"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#0A315B] text-[#79A9E3]">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-heading text-base font-bold text-white">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-[#B8C9DC]">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function VehicleDetailsDialog({
  vehicle,
  onClose,
}: {
  vehicle: FleetVehicle;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const galleryImages = useMemo(
    () => [...vehicle.exteriorImages, ...vehicle.interiorImages],
    [vehicle],
  );
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [loadedImageSrc, setLoadedImageSrc] = useState<string | null>(null);
  const selectedImage = galleryImages[selectedImageIndex];
  const isSelectedImageLoaded = loadedImageSrc === selectedImage.src;

  useEffect(() => {
    setSelectedImageIndex(0);
  }, [vehicle.id]);

  useEffect(() => {
    if (!isSelectedImageLoaded || galleryImages.length < 2) return;

    const nextImage = galleryImages[(selectedImageIndex + 1) % galleryImages.length];
    const preloadImage = new Image();
    preloadImage.sizes = VEHICLE_MODAL_IMAGE_SIZES;
    preloadImage.srcset = vehicleImageSrcSet(nextImage, 960);
    preloadImage.src = optimizedVehicleImageUrl(nextImage.src, Math.min(960, nextImage.width));
    preloadImage.decoding = 'async';
  }, [galleryImages, isSelectedImageLoaded, selectedImageIndex]);

  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }

      if (event.key === 'ArrowLeft') {
        setSelectedImageIndex((index) => (index - 1 + galleryImages.length) % galleryImages.length);
        return;
      }

      if (event.key === 'ArrowRight') {
        setSelectedImageIndex((index) => (index + 1) % galleryImages.length);
        return;
      }

      if (event.key !== 'Tab') return;

      const focusableElements =
        dialogRef.current?.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
        );
      if (!focusableElements?.length) return;

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];
      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, [galleryImages.length, onClose]);

  const showPreviousImage = () => {
    setSelectedImageIndex((index) => (index - 1 + galleryImages.length) % galleryImages.length);
  };
  const showNextImage = () => {
    setSelectedImageIndex((index) => (index + 1) % galleryImages.length);
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto bg-navy/75 p-4 backdrop-blur-sm"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="vehicle-dialog-title"
        aria-describedby="vehicle-dialog-description"
        className="relative my-auto max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
      >
        <div className="relative aspect-video overflow-hidden bg-[#071F3D]">
          {!isSelectedImageLoaded && (
            <div
              className="absolute inset-0 animate-pulse bg-[#123B64]"
              role="status"
              aria-label="Loading vehicle photo"
            />
          )}
          <AnimatePresence mode="wait" initial={false}>
            <motion.img
              key={selectedImage.src}
              src={optimizedVehicleImageUrl(
                selectedImage.src,
                Math.min(960, selectedImage.width),
              )}
              srcSet={vehicleImageSrcSet(selectedImage, 960)}
              sizes={VEHICLE_MODAL_IMAGE_SIZES}
              alt={selectedImage.alt}
              width={selectedImage.width}
              height={selectedImage.height}
              className="absolute inset-0 h-full w-full object-cover object-center"
              loading="eager"
              fetchPriority={selectedImageIndex === 0 ? 'high' : 'auto'}
              decoding="async"
              onLoad={() => setLoadedImageSrc(selectedImage.src)}
              initial={{ opacity: 0 }}
              animate={{ opacity: isSelectedImageLoaded ? 1 : 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            />
          </AnimatePresence>
          <span className="absolute bottom-3 left-3 rounded-full bg-[#071F3D]/85 px-3 py-1 text-xs font-semibold text-white">
            {selectedImageIndex < vehicle.exteriorImages.length ? 'Exterior' : 'Interior'}
          </span>
          <span className="absolute bottom-3 right-3 rounded-full bg-[#071F3D]/85 px-3 py-1 text-xs font-medium text-white">
            {selectedImageIndex + 1} / {galleryImages.length}
          </span>
          <button
            type="button"
            onClick={showPreviousImage}
            aria-label="View previous vehicle photo"
            className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-[#071F3D] shadow transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={showNextImage}
            aria-label="View next vehicle photo"
            className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-[#071F3D] shadow transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <ArrowRight className="h-5 w-5" />
          </button>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close vehicle details"
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-navy shadow transition-colors hover:bg-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="space-y-5 p-6 sm:p-8">
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm font-semibold text-[#071F3D]">
              {selectedImageIndex < vehicle.exteriorImages.length ? 'Exterior photographs' : 'Interior photographs'}
            </p>
            <a
              href={selectedImage.src}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-[#0D4A91] hover:underline focus-visible:rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D4A91]"
            >
              Open full-size
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
          <div className="space-y-4" aria-label={`${vehicle.name} photo gallery`}>
            {[
              { label: 'Exterior', images: vehicle.exteriorImages, offset: 0 },
              {
                label: 'Interior',
                images: vehicle.interiorImages,
                offset: vehicle.exteriorImages.length,
              },
            ].map((group) => (
              <section key={group.label} aria-label={`${group.label} photos`}>
                <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-charcoal/60">
                  {group.label}
                </h3>
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {group.images.map((image, index) => {
                    const imageIndex = group.offset + index;
                    const isSelected = selectedImageIndex === imageIndex;
                    return (
                      <button
                        key={image.src}
                        type="button"
                        onClick={() => setSelectedImageIndex(imageIndex)}
                        aria-label={`Show ${group.label.toLowerCase()} photo: ${image.alt}`}
                        aria-pressed={isSelected}
                        className={`relative h-16 w-24 shrink-0 overflow-hidden rounded-md border-2 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D4A91] ${
                          isSelected ? 'border-[#0D4A91]' : 'border-transparent'
                        }`}
                      >
                        <img
                          src={optimizedVehicleImageUrl(image.src, 192)}
                          alt=""
                          width={image.width}
                          height={image.height}
                          className="h-full w-full object-cover"
                          loading="lazy"
                          decoding="async"
                        />
                      </button>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
          <h2 id="vehicle-dialog-title" className="font-heading text-2xl font-bold text-[#071F3D]">
            {vehicle.name}
          </h2>
          <p id="vehicle-dialog-description" className="mt-3 leading-relaxed text-charcoal/75">
            {vehicle.description}
          </p>
          <div className="mt-5 inline-flex items-center gap-2 rounded-lg bg-cool-grey px-3.5 py-2.5 text-sm text-[#071F3D]">
            <UserRound className="h-4 w-4 text-[#0D4A91]" aria-hidden="true" />
            <span className="font-semibold">
              {vehicle.passengerCapacity} passengers
              <span className="ml-1 font-normal text-charcoal/60">
                {' '}(excluding driver)
              </span>
            </span>
          </div>
          {vehicle.specifications && vehicle.specifications.length > 0 && (
            <ul className="mt-5 space-y-2 text-sm text-charcoal/75">
              {vehicle.specifications.map((specification) => (
                <li key={specification}>{specification}</li>
              ))}
            </ul>
          )}
          {vehicle.availabilityStatus && (
            <p className="mt-4 text-sm font-medium text-brand">
              Availability: {vehicle.availabilityStatus}
            </p>
          )}
          <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${vehicle.name} suitable services`}>
            {vehicle.services.map((service) => (
              <li
                key={service}
                className="rounded-full bg-[#071F3D]/[0.06] px-2.5 py-1 text-xs font-medium text-[#071F3D]"
              >
                {service}
              </li>
            ))}
          </ul>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/enquiry"
              state={getVehicleEnquiryState(vehicle.name)}
              className="btn btn-primary !bg-[#0D4A91] hover:!bg-[#0B3F7A]"
            >
              Enquire About This Vehicle
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={whatsappLink(WHATSAPP_MESSAGES.vehicleInterest(vehicle.name))}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp !bg-[#20C968] hover:!bg-[#1bb45d]"
            >
              <MessageCircle className="h-4 w-4" />
              Ask on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}


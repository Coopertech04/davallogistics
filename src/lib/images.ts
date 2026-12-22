const VEHICLE_IMAGE_WIDTHS = [480, 960, 1440];

export interface VehicleImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export function optimizedVehicleImageUrl(source: string, width: number): string {
  const imageName = decodeURIComponent(source)
    .replace(/^\/+/, '')
    .replace(/\.[^.]+$/, '')
    .replace(/[\\/]+/g, '-')
    .replace(/[^a-z0-9_-]+/gi, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');

  return `/optimized/gallery/${imageName}-w${width}.webp`;
}

export function vehicleImageSrcSet(image: VehicleImage, maxWidth = Infinity): string {
  return VEHICLE_IMAGE_WIDTHS.filter((width) => width <= image.width && width <= maxWidth)
    .map((width) => `${optimizedVehicleImageUrl(image.src, width)} ${width}w`)
    .join(', ');
}

export function optimizedImageSrcSet(
  source: string,
  widths: number[] = [480, 960],
): string {
  return widths
    .map((width) => `${optimizedVehicleImageUrl(source, width)} ${width}w`)
    .join(', ');
}

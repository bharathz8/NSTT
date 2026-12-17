import type { ServiceType, VehicleCategory } from "@ns-tours/shared";

// Representative images. Replace these files with approved company photos when available.
export const fleetPhotos: Record<VehicleCategory, string> = {
  SEDAN: "/images/fleet-sedan.webp",
  SUV: "/images/fleet-suv.webp",
  INNOVA_CRYSTA: "/images/fleet-innova.webp",
  TEMPO_TRAVELLER: "/images/fleet-tempo.webp",
  MINI_BUS: "/images/fleet-minibus.webp",
  BUS: "/images/fleet-bus.webp",
};
export const servicePhotos: Record<ServiceType, { src: string; alt: string }> = {
  LOCAL_TRAVEL: { src: fleetPhotos.SEDAN, alt: "A white sedan parked on a tree-lined city street" },
  OUTSTATION_TRAVEL: { src: fleetPhotos.SUV, alt: "An SUV at a scenic viewpoint in the hills" },
  AIRPORT_TRANSFER: {
    src: "/images/service-airport.webp",
    alt: "A car and luggage outside the airport terminal",
  },
  CORPORATE_TRANSPORTATION: {
    src: fleetPhotos.INNOVA_CRYSTA,
    alt: "An Innova Crysta waiting at a building entrance",
  },
  GROUP_TRAVEL: { src: fleetPhotos.BUS, alt: "A full-size coach on a mountain road" },
  SELF_DRIVE_RENTAL: {
    src: "/images/self-drive-car-rentals.webp",
    alt: "Car keys on the dashboard before a road trip",
  },
  INSTITUTIONAL_TENDERS: { src: fleetPhotos.MINI_BUS, alt: "A yellow minibus at a campus gate" },
  PACKAGE_TRIPS: {
    src: "/images/package-trips.webp",
    alt: "A houseboat on the backwaters at sunset",
  },
};

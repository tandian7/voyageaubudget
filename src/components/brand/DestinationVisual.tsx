import { DESTINATION_PHOTOS } from "@/data/photos";
import type { Destination } from "@/domain/types";
import { BASE_PATH } from "@/lib/site";
import { DestinationArt } from "./DestinationArt";

/** Photographie de la destination si elle est déclarée dans data/photos.ts, illustration sinon. */
export function DestinationVisual({
  destination,
  className = "",
  priority = false,
  flightPath = false,
}: {
  destination: Pick<Destination, "slug" | "name" | "tripTypes">;
  className?: string;
  priority?: boolean;
  flightPath?: boolean;
}) {
  const photo = DESTINATION_PHOTOS[destination.slug];
  if (photo) {
    return (
      <img
        src={`${BASE_PATH}${photo.src}`}
        alt={photo.alt}
        title={photo.credit}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        className={`object-cover ${className}`}
      />
    );
  }
  return <DestinationArt slug={destination.slug} tripTypes={destination.tripTypes} className={className} flightPath={flightPath} />;
}

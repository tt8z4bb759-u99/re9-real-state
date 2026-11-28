import { motion } from 'framer-motion';
import { Bath, BedDouble, Car, MapPin, Maximize2 } from 'lucide-react';
import type { Property } from '@/types/database';
import { formatArea, formatPrice } from '@/utils/formatters';
import { cn } from '@/lib/utils';

interface PropertyCardProps {
  property: Property;
  onSelect: (property: Property) => void;
}

const DEFAULT_PROPERTY_IMAGE =
  'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=80';

export const propertyCardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
    },
  },
};

export function PropertyCard({ property, onSelect }: PropertyCardProps) {
  const primaryImage = property.cover_image || property.images[0] || DEFAULT_PROPERTY_IMAGE;
  const primaryArea =
    property.construction_area > 0 ? property.construction_area : property.land_area;
  const formattedArea = formatArea(primaryArea);

  const bathroomsDisplay =
    property.bathrooms > 0
      ? property.half_bathrooms > 0
        ? `${property.bathrooms}.${property.half_bathrooms}`
        : String(property.bathrooms)
      : '';

  const hasAnySpec =
    Boolean(formattedArea) ||
    property.bedrooms > 0 ||
    property.bathrooms > 0 ||
    property.parking_spaces > 0;

  return (
    <motion.article
      variants={propertyCardVariants}
      onClick={() => onSelect(property)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(property);
        }
      }}
      className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#C68B2C]/50 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#C68B2C]/40"
    >
      {/* Sharp Cover Photo */}
      <div className="relative aspect-[16/11] w-full overflow-hidden bg-neutral-100">
        <img
          src={primaryImage}
          alt={`${property.title} en ${property.zone}, ${property.city}`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />

        {/* Operation Badge */}
        <div className="absolute left-3.5 top-3.5 flex items-center gap-2">
          <span
            className={cn(
              'rounded-md px-3 py-1 font-heading text-[11px] font-semibold uppercase tracking-wider text-white shadow-sm',
              property.operation === 'Venta' ? 'bg-[#C68B2C]' : 'bg-[#2B2B2B]'
            )}
          >
            {property.operation}
          </span>
          <span className="rounded-md bg-white/95 px-2.5 py-1 text-[11px] font-medium text-[#2B2B2B] shadow-sm">
            {property.property_type}
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          {/* Price */}
          <div className="flex items-baseline gap-1.5">
            <span className="font-heading text-xl font-bold tracking-tight text-[#2B2B2B] tabular-nums">
              {formatPrice(property.price, property.currency)}
            </span>
            {property.operation === 'Renta' && (
              <span className="text-xs font-medium text-[#666666]">/ mes</span>
            )}
          </div>

          {/* Title */}
          <h3 className="mt-2 line-clamp-2 font-heading text-base font-bold leading-snug text-[#2B2B2B] transition-colors duration-200 group-hover:text-[#C68B2C]">
            {property.title}
          </h3>

          {/* Location */}
          <div className="mt-2 flex items-center gap-1.5 text-xs text-[#666666]">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#C68B2C]" />
            <span className="truncate">
              {property.zone}, {property.city}, Sinaloa
            </span>
          </div>
        </div>

        {/* Bottom Spec Bar (Strictly hides 0 / empty values) */}
        {hasAnySpec && (
          <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-neutral-100 pt-4 text-xs font-medium text-[#666666] tabular-nums">
            {formattedArea && (
              <span
                className="inline-flex items-center gap-1.5"
                title={
                  property.construction_area > 0 ? 'Construcción' : 'Superficie de terreno'
                }
              >
                <Maximize2 className="h-3.5 w-3.5 text-[#C68B2C]" />
                <span>{formattedArea}</span>
              </span>
            )}

            {property.bedrooms > 0 && (
              <span className="inline-flex items-center gap-1.5" title="Recámaras">
                <BedDouble className="h-3.5 w-3.5 text-[#C68B2C]" />
                <span>{property.bedrooms} Rec.</span>
              </span>
            )}

            {bathroomsDisplay && (
              <span className="inline-flex items-center gap-1.5" title="Baños">
                <Bath className="h-3.5 w-3.5 text-[#C68B2C]" />
                <span>{bathroomsDisplay} Baños</span>
              </span>
            )}

            {property.parking_spaces > 0 && (
              <span className="inline-flex items-center gap-1.5" title="Estacionamientos">
                <Car className="h-3.5 w-3.5 text-[#C68B2C]" />
                <span>{property.parking_spaces} Est.</span>
              </span>
            )}
          </div>
        )}
      </div>
    </motion.article>
  );
}

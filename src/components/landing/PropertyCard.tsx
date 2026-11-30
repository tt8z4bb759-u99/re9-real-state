import { motion } from 'framer-motion';
import { ArrowRight, Bath, BedDouble, Car, MapPin, Maximize2 } from 'lucide-react';
import type { Property } from '@/types/database';
import { formatArea, formatPrice } from '@/utils/formatters';
import { cn } from '@/lib/utils';

interface PropertyCardProps {
  property: Property;
  index?: number;
  onSelect: (property: Property) => void;
}

const DEFAULT_PROPERTY_IMAGE =
  'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=80';

const EASE_OUT: [number, number, number, number] = [0.23, 1, 0.32, 1];

export function PropertyCard({ property, index = 0, onSelect }: PropertyCardProps) {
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
      layout="position"
      initial={{ opacity: 0, y: 14, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.16, ease: EASE_OUT } }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.34,
        delay: Math.min(index * 0.055, 0.22),
        ease: EASE_OUT,
        layout: { type: 'spring', stiffness: 420, damping: 36, mass: 0.8 },
      }}
      onClick={() => onSelect(property)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(property);
        }
      }}
      className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-card transition-[transform,box-shadow,border-color] duration-200 ease-re9-out hover:-translate-y-1 hover:border-[#C68B2C]/55 hover:shadow-card-hover active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C68B2C]"
    >
      {/* Sharp Cover Photo with subtle 1.03 zoom */}
      <div className="relative aspect-[16/11] w-full overflow-hidden bg-neutral-100">
        <img
          src={primaryImage}
          alt={`${property.title} en ${property.zone}, ${property.city}`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 ease-re9-out group-hover:scale-[1.03]"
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
          <span className="rounded-md bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-[#2B2B2B] shadow-sm backdrop-blur-sm">
            {property.property_type}
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          {/* Price */}
          <div className="flex items-baseline gap-1.5">
            <span className="font-heading text-xl font-bold tracking-tight text-[#2B2B2B] tabular-nums sm:text-[1.35rem]">
              {formatPrice(property.price, property.currency)}
            </span>
            {property.operation === 'Renta' && (
              <span className="text-xs font-medium text-[#666666]">/ mes</span>
            )}
          </div>

          {/* Title */}
          <h3 className="mt-2 line-clamp-2 font-heading text-base font-bold leading-snug text-[#2B2B2B] transition-colors duration-150 group-hover:text-[#C68B2C]">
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

        {/* Bottom Spec Bar & Subtle Action Cue */}
        <div className="mt-5 border-t border-neutral-100 pt-4">
          {hasAnySpec && (
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-[#666666] tabular-nums">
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

          <div
            className={cn(
              'flex items-center justify-between text-xs font-semibold text-[#2B2B2B] transition-colors duration-150 group-hover:text-[#C68B2C]',
              hasAnySpec && 'mt-3.5 pt-3 border-t border-neutral-100/80'
            )}
          >
            <span>Ver detalles</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 ease-re9-out group-hover:translate-x-1" />
          </div>
        </div>
      </div>
    </motion.article>
  );
}

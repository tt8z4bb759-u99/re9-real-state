import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Bath,
  BedDouble,
  Car,
  Check,
  ChevronLeft,
  ChevronRight,
  Droplets,
  Expand,
  MapPin,
  Maximize2,
  MessageCircle,
  Ruler,
  X,
} from 'lucide-react';
import type { Property } from '@/types/database';
import { RE9_CONTACT, formatArea, formatPrice } from '@/utils/formatters';
import { buildPropertyVisitWhatsAppUrl } from '@/utils/whatsappFormatter';
import { cn } from '@/lib/utils';

interface PropertyDetailModalProps {
  property: Property | null;
  onClose: () => void;
}

const DEFAULT_MODAL_IMAGE =
  'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=85';

const EASE_OUT: [number, number, number, number] = [0.23, 1, 0.32, 1];

export function PropertyDetailModal({ property, onClose }: PropertyDetailModalProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const gallery = useMemo(() => {
    if (!property) return [];
    const ordered: string[] = [];
    if (property.cover_image) ordered.push(property.cover_image);
    for (const url of property.images) {
      if (url && !ordered.includes(url)) {
        ordered.push(url);
      }
    }
    return ordered.length > 0 ? ordered : [DEFAULT_MODAL_IMAGE];
  }, [property]);

  useEffect(() => {
    setLightboxIndex(null);
  }, [property?.id]);

  useEffect(() => {
    if (!property) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [property]);

  useEffect(() => {
    if (!property) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (lightboxIndex !== null) {
          setLightboxIndex(null);
        } else {
          onClose();
        }
      } else if (lightboxIndex !== null && gallery.length > 1) {
        if (event.key === 'ArrowRight') {
          setLightboxIndex((prev) => (prev === null ? 0 : (prev + 1) % gallery.length));
        } else if (event.key === 'ArrowLeft') {
          setLightboxIndex((prev) =>
            prev === null ? 0 : (prev - 1 + gallery.length) % gallery.length
          );
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [property, lightboxIndex, gallery.length, onClose]);

  const specs = useMemo(() => {
    if (!property) return [];
    const items: Array<{ label: string; value: string; icon: typeof BedDouble }> = [];

    if (property.bedrooms > 0) {
      items.push({
        label: 'Recámaras',
        value: String(property.bedrooms),
        icon: BedDouble,
      });
    }
    if (property.bathrooms > 0) {
      items.push({
        label: 'Baños',
        value: String(property.bathrooms),
        icon: Bath,
      });
    }
    if (property.half_bathrooms > 0) {
      items.push({
        label: 'Medios baños',
        value: String(property.half_bathrooms),
        icon: Droplets,
      });
    }
    if (property.construction_area > 0) {
      items.push({
        label: 'Construcción',
        value: formatArea(property.construction_area),
        icon: Maximize2,
      });
    }
    if (property.land_area > 0) {
      items.push({
        label: 'Terreno',
        value: formatArea(property.land_area),
        icon: Ruler,
      });
    }
    if (property.parking_spaces > 0) {
      items.push({
        label: 'Estacionamientos',
        value: String(property.parking_spaces),
        icon: Car,
      });
    }

    return items;
  }, [property]);

  return (
    <AnimatePresence>
      {property && (
        <motion.div
          key="property-detail-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: EASE_OUT }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E1E1E]/75 p-2 backdrop-blur-sm sm:p-5 lg:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`Detalle de ${property.title}`}
        >
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
              transition: { type: 'spring', duration: 0.38, bounce: 0.08 },
            }}
            exit={{
              opacity: 0,
              y: 10,
              scale: 0.97,
              transition: { duration: 0.18, ease: EASE_OUT },
            }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92dvh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white text-[#2B2B2B] shadow-modal"
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between gap-4 border-b border-[#E5E7EB] bg-white px-5 py-4 sm:px-7">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={cn(
                    'rounded-md px-3 py-1 font-heading text-[11px] font-semibold uppercase tracking-wider text-white',
                    property.operation === 'Venta' ? 'bg-[#C68B2C]' : 'bg-[#2B2B2B]'
                  )}
                >
                  {property.operation}
                </span>
                <span className="rounded-md bg-[#F8F9FA] px-3 py-1 text-xs font-semibold text-[#2B2B2B]">
                  {property.property_type}
                </span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar detalle de propiedad"
                className="flex h-11 w-11 items-center justify-center rounded-lg border border-neutral-200 text-[#2B2B2B] transition-[background-color,border-color,color,transform] duration-150 hover:border-[#2B2B2B] hover:bg-[#2B2B2B] hover:text-white active:scale-[0.96]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="overflow-y-auto overscroll-contain px-5 py-6 pb-[calc(1.5rem+env(safe-area-inset-bottom,0px))] sm:px-7 sm:py-7">
              {/* Photo Gallery Mosaic */}
              <div className="grid grid-cols-1 gap-2.5 md:grid-cols-12">
                <button
                  type="button"
                  onClick={() => setLightboxIndex(0)}
                  className={cn(
                    'group relative overflow-hidden rounded-xl bg-neutral-100 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C68B2C]',
                    gallery.length === 1
                      ? 'aspect-[16/9] md:col-span-12'
                      : 'aspect-[4/3] md:col-span-7 md:aspect-auto md:min-h-[340px]'
                  )}
                >
                  <img
                    src={gallery[0]}
                    alt={`${property.title} — vista principal`}
                    className="h-full w-full object-cover transition-transform duration-300 ease-re9-out group-hover:scale-[1.03]"
                  />
                  <div className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-2 rounded-lg bg-[#1E1E1E]/80 px-3.5 py-2 text-xs font-medium text-white backdrop-blur-sm transition-colors duration-150 group-hover:bg-[#C68B2C]">
                    <Expand className="h-3.5 w-3.5" />
                    <span>Ver fotos ({gallery.length})</span>
                  </div>
                </button>

                {gallery.length > 1 && (
                  <div
                    className={cn(
                      'grid gap-2.5 md:col-span-5',
                      gallery.length === 2 ? 'grid-cols-1' : 'grid-cols-2'
                    )}
                  >
                    {gallery.slice(1, 5).map((imgUrl, idx) => {
                      const realIndex = idx + 1;
                      const isLastVisibleTile = idx === 3 && gallery.length > 5;
                      const remainingCount = gallery.length - 5;

                      return (
                        <button
                          key={`${imgUrl}-${realIndex}`}
                          type="button"
                          onClick={() => setLightboxIndex(realIndex)}
                          className={cn(
                            'group relative aspect-[4/3] overflow-hidden rounded-xl bg-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C68B2C]',
                            gallery.length === 2 && 'md:aspect-auto md:h-full',
                            gallery.length === 3 && idx === 0 && 'col-span-2'
                          )}
                        >
                          <img
                            src={imgUrl}
                            alt={`${property.title} — fotografía ${realIndex + 1}`}
                            className="h-full w-full object-cover transition-transform duration-300 ease-re9-out group-hover:scale-[1.03]"
                          />
                          {isLastVisibleTile && (
                            <div className="absolute inset-0 flex items-center justify-center bg-[#1E1E1E]/60 backdrop-blur-sm transition-colors duration-150 group-hover:bg-[#1E1E1E]/50">
                              <span className="font-heading text-xl font-bold text-white">
                                +{remainingCount} fotos
                              </span>
                            </div>
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* 2-Column Content + Direct WhatsApp Action Card */}
              <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
                {/* Left Details */}
                <div className="space-y-8 lg:col-span-7 xl:col-span-8">
                  <div className="border-b border-[#E5E7EB] pb-5">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-[#C68B2C]">
                      <MapPin className="h-4 w-4 shrink-0" />
                      <span>
                        {property.zone}, {property.city}, Sinaloa
                      </span>
                    </div>
                    <h2 className="mt-2 font-heading text-2xl font-bold leading-snug text-[#2B2B2B] sm:text-3xl">
                      {property.title}
                    </h2>
                  </div>

                  {/* Specs Grid (Only non-zero specs) */}
                  {specs.length > 0 && (
                    <div>
                      <h3 className="mb-3.5 font-heading text-xs font-bold uppercase tracking-[0.16em] text-[#666666]">
                        Características principales
                      </h3>
                      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                        {specs.map((spec) => {
                          const Icon = spec.icon;
                          return (
                            <div
                              key={spec.label}
                              className="rounded-xl border border-[#E5E7EB] bg-[#F8F9FA] p-4"
                            >
                              <div className="flex items-center gap-2 text-[#C68B2C]">
                                <Icon className="h-4 w-4" />
                                <span className="text-[11px] font-medium text-[#666666]">
                                  {spec.label}
                                </span>
                              </div>
                              <p className="mt-1.5 font-heading text-lg font-bold text-[#2B2B2B] tabular-nums">
                                {spec.value}
                              </p>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Description */}
                  {property.description && (
                    <div>
                      <h3 className="mb-3 font-heading text-xs font-bold uppercase tracking-[0.16em] text-[#666666]">
                        Descripción
                      </h3>
                      <p className="max-w-[68ch] whitespace-pre-line text-sm leading-relaxed text-[#666666] sm:text-[15px]">
                        {property.description}
                      </p>
                    </div>
                  )}

                  {/* Amenities */}
                  {property.amenities.length > 0 && (
                    <div>
                      <h3 className="mb-3 font-heading text-xs font-bold uppercase tracking-[0.16em] text-[#666666]">
                        Amenidades
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {property.amenities.map((amenity) => (
                          <span
                            key={amenity}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-[#F8F9FA] px-3 py-1.5 text-xs font-medium text-[#2B2B2B]"
                          >
                            <Check className="h-3.5 w-3.5 text-[#C68B2C]" />
                            {amenity}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Right Sticky Price & Single Direct WhatsApp CTA */}
                <aside className="lg:sticky lg:top-4 lg:col-span-5 xl:col-span-4">
                  <div className="rounded-2xl border border-[#E5E7EB] bg-[#F8F9FA] p-6 shadow-card">
                    <span className="font-heading text-xs font-semibold uppercase tracking-[0.14em] text-[#666666]">
                      Precio de {property.operation.toLowerCase()}
                    </span>
                    <div className="mt-1.5 flex items-baseline gap-1.5 border-b border-[#E5E7EB] pb-5">
                      <span className="font-heading text-2xl font-bold tracking-tight text-[#2B2B2B] tabular-nums sm:text-[1.65rem]">
                        {formatPrice(property.price, property.currency)}
                      </span>
                      {property.operation === 'Renta' && (
                        <span className="text-xs font-medium text-[#666666]">/ mes</span>
                      )}
                    </div>

                    <div className="my-5 space-y-1">
                      <p className="font-heading text-sm font-bold text-[#2B2B2B]">
                        {RE9_CONTACT.fullBrand}
                      </p>
                      <p className="text-xs text-[#666666]">
                        Atención directa · {RE9_CONTACT.phoneDisplay}
                      </p>
                    </div>

                    <a
                      href={buildPropertyVisitWhatsAppUrl(property)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-xl bg-[#C68B2C] px-5 py-3.5 font-heading text-sm font-semibold text-white shadow-sm transition-[background-color,transform,box-shadow] duration-150 ease-re9-out hover:bg-[#B07922] hover:shadow active:scale-[0.98]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>Agendar visita por WhatsApp</span>
                    </a>

                    <p className="mt-4 text-center text-[11px] leading-relaxed text-[#666666]">
                      Coordinamos recorridos presenciales en {property.zone}, {property.city}.
                    </p>
                  </div>
                </aside>
              </div>
            </div>
          </motion.div>

          {/* Fullscreen Lightbox with smooth photo transitions */}
          <AnimatePresence>
            {lightboxIndex !== null && (
              <motion.div
                key="fullscreen-lightbox"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18, ease: EASE_OUT }}
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex(null);
                }}
                className="fixed inset-0 z-[60] flex flex-col items-center justify-between bg-[#1E1E1E]/95 p-4 pb-[calc(1rem+env(safe-area-inset-bottom,0px))] text-white sm:p-8"
              >
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="flex w-full max-w-6xl items-center justify-between gap-4"
                >
                  <div className="min-w-0">
                    <p className="truncate font-heading text-base font-semibold text-white">
                      {property.title}
                    </p>
                    <p className="text-xs text-white/70 tabular-nums">
                      Fotografía {lightboxIndex + 1} de {gallery.length}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(null)}
                    aria-label="Cerrar galería en pantalla completa"
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/25 text-white transition-[background-color,border-color,color,transform] duration-150 hover:border-white hover:bg-white hover:text-[#1E1E1E] active:scale-[0.96]"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <div
                  onClick={(e) => e.stopPropagation()}
                  className="relative my-4 flex w-full max-w-6xl flex-1 items-center justify-center"
                >
                  {gallery.length > 1 && (
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex(
                          (lightboxIndex - 1 + gallery.length) % gallery.length
                        )
                      }
                      aria-label="Imagen anterior"
                      className="absolute left-0 z-10 flex h-11 w-11 items-center justify-center rounded-lg border border-white/25 bg-[#1E1E1E]/75 text-white transition-[background-color,border-color,transform] duration-150 hover:border-[#C68B2C] hover:bg-[#C68B2C] active:scale-[0.96]"
                    >
                      <ChevronLeft className="h-6 w-6" />
                    </button>
                  )}

                  <AnimatePresence mode="wait" initial={false}>
                    <motion.img
                      key={gallery[lightboxIndex]}
                      src={gallery[lightboxIndex]}
                      alt={`${property.title} — vista ${lightboxIndex + 1}`}
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.2, ease: EASE_OUT }}
                      className="max-h-[72dvh] max-w-full rounded-xl object-contain shadow-2xl"
                    />
                  </AnimatePresence>

                  {gallery.length > 1 && (
                    <button
                      type="button"
                      onClick={() => setLightboxIndex((lightboxIndex + 1) % gallery.length)}
                      aria-label="Imagen siguiente"
                      className="absolute right-0 z-10 flex h-11 w-11 items-center justify-center rounded-lg border border-white/25 bg-[#1E1E1E]/75 text-white transition-[background-color,border-color,transform] duration-150 hover:border-[#C68B2C] hover:bg-[#C68B2C] active:scale-[0.96]"
                    >
                      <ChevronRight className="h-6 w-6" />
                    </button>
                  )}
                </div>

                {gallery.length > 1 && (
                  <div
                    onClick={(e) => e.stopPropagation()}
                    className="flex max-w-full items-center gap-2 overflow-x-auto pb-1"
                  >
                    {gallery.map((thumb, idx) => (
                      <button
                        key={`lb-thumb-${idx}`}
                        type="button"
                        onClick={() => setLightboxIndex(idx)}
                        className={cn(
                          'h-14 w-20 shrink-0 overflow-hidden rounded-lg border-2 transition-[border-color,opacity,transform] duration-150 active:scale-[0.96]',
                          idx === lightboxIndex
                            ? 'border-[#C68B2C] opacity-100'
                            : 'border-white/20 opacity-50 hover:opacity-90'
                        )}
                      >
                        <img
                          src={thumb}
                          alt={`Miniatura ${idx + 1}`}
                          className="h-full w-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

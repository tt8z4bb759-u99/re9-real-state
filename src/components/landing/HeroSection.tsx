import type { FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Building2, ChevronDown, MapPin, Search } from 'lucide-react';
import type { PropertyOperation, PropertyType } from '@/types/database';
import { cn } from '@/lib/utils';

export interface HeroFilters {
  operation: 'Todas' | PropertyOperation;
  propertyType: 'Todos' | PropertyType;
  zone: string;
}

interface HeroSectionProps {
  filters: HeroFilters;
  availableZones: string[];
  matchingCount: number;
  onFilterChange: (patch: Partial<HeroFilters>) => void;
  onSearchSubmit: () => void;
}

const OPERATION_OPTIONS: Array<{ value: 'Todas' | PropertyOperation; label: string }> = [
  { value: 'Todas', label: 'Todas' },
  { value: 'Venta', label: 'Venta' },
  { value: 'Renta', label: 'Renta' },
];

const PROPERTY_TYPES: Array<'Todos' | PropertyType> = [
  'Todos',
  'Casa',
  'Departamento',
  'Terreno',
  'Local Comercial',
];

const HERO_ARCHITECTURE_IMAGE =
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2400&q=85';

export function HeroSection({
  filters,
  availableZones,
  matchingCount,
  onFilterChange,
  onSearchSubmit,
}: HeroSectionProps) {
  const handleFormSubmit = (event: FormEvent) => {
    event.preventDefault();
    onSearchSubmit();
  };

  return (
    <section
      id="inicio"
      className="relative flex min-h-[620px] w-full flex-col justify-center overflow-hidden bg-[#1E1E1E] py-20 text-white lg:min-h-[680px] lg:py-28"
    >
      {/* Luminous Architectural Background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.img
          src={HERO_ARCHITECTURE_IMAGE}
          alt="Residencia moderna en Culiacán, Sinaloa"
          initial={{ scale: 1.03 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="h-full w-full object-cover object-center brightness-105"
        />
        {/* Warm Charcoal & Subtle Amber Scrim (balanced brightness & contrast) */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#1E1E1E]/60 via-[#1E1E1E]/40 to-[#1E1E1E]/75" />
        <div className="absolute inset-0 bg-gradient-to-tr from-[#2B2B2B]/50 via-transparent to-[#C68B2C]/20" />
      </div>

      {/* Centered Editorial Content & Search Card */}
      <div className="container relative z-10 mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#1E1E1E]/40 px-4 py-1.5 font-heading text-[11px] font-semibold uppercase tracking-[0.2em] text-white backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-[#C68B2C]" />
            RE9 Tres Ríos Real Estate · Culiacán, Sinaloa
          </span>

          <h1 className="mt-6 font-heading text-3xl font-bold leading-[1.14] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]">
            Encuentra tu próximo hogar o inversión en{' '}
            <span className="text-[#E6B25E]">Culiacán</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-sm font-normal leading-relaxed text-white/90 sm:text-base">
            Respaldamos cada decisión patrimonial en Tres Ríos, Montebello, La Primavera, Alturas
            del Sur e Isla Musala con asesoría cercana y transparente.
          </p>
        </motion.div>

        {/* White Floating Search Card */}
        <motion.form
          onSubmit={handleFormSubmit}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-10 max-w-5xl rounded-2xl border border-black/10 bg-white p-4 text-[#2B2B2B] shadow-xl sm:p-5"
        >
          {/* Operation Toggle Strip */}
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-neutral-200 pb-4">
            <div
              className="inline-flex rounded-lg bg-[#F8F9FA] p-1"
              role="group"
              aria-label="Seleccionar operación"
            >
              {OPERATION_OPTIONS.map((option) => {
                const isActive = filters.operation === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => onFilterChange({ operation: option.value })}
                    className={cn(
                      'rounded-md px-4 py-2 font-heading text-xs font-semibold transition-all duration-200 sm:px-5',
                      isActive
                        ? 'bg-[#C68B2C] text-white shadow-sm'
                        : 'text-[#666666] hover:text-[#2B2B2B]'
                    )}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>

            <span className="text-xs font-medium text-[#666666] tabular-nums">
              {matchingCount}{' '}
              {matchingCount === 1 ? 'propiedad disponible' : 'propiedades disponibles'}
            </span>
          </div>

          {/* Filter Inputs + Search CTA */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-end">
            {/* Tipo de propiedad */}
            <div className="md:col-span-4">
              <label
                htmlFor="hero-property-type"
                className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#2B2B2B]"
              >
                <Building2 className="h-3.5 w-3.5 text-[#C68B2C]" />
                Tipo de propiedad
              </label>
              <div className="relative">
                <select
                  id="hero-property-type"
                  value={filters.propertyType}
                  onChange={(e) =>
                    onFilterChange({
                      propertyType: e.target.value as 'Todos' | PropertyType,
                    })
                  }
                  className="w-full cursor-pointer appearance-none rounded-lg border border-neutral-200 bg-[#F8F9FA] py-3 pl-3.5 pr-9 text-sm font-medium text-[#2B2B2B] transition-colors focus:border-[#C68B2C] focus:bg-white focus:outline-none"
                >
                  {PROPERTY_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type === 'Todos' ? 'Todos los tipos' : type}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#666666]" />
              </div>
            </div>

            {/* Zona / Colonia */}
            <div className="md:col-span-5">
              <label
                htmlFor="hero-zone"
                className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#2B2B2B]"
              >
                <MapPin className="h-3.5 w-3.5 text-[#C68B2C]" />
                Zona / Colonia
              </label>
              <div className="relative">
                <select
                  id="hero-zone"
                  value={filters.zone}
                  onChange={(e) => onFilterChange({ zone: e.target.value })}
                  className="w-full cursor-pointer appearance-none rounded-lg border border-neutral-200 bg-[#F8F9FA] py-3 pl-3.5 pr-9 text-sm font-medium text-[#2B2B2B] transition-colors focus:border-[#C68B2C] focus:bg-white focus:outline-none"
                >
                  <option value="Todas">Todas las zonas de Culiacán</option>
                  {availableZones.map((zone) => (
                    <option key={zone} value={zone}>
                      {zone}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#666666]" />
              </div>
            </div>

            {/* Search Button */}
            <div className="md:col-span-3">
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#C68B2C] px-5 py-3 font-heading text-sm font-semibold text-white shadow-sm transition-colors duration-200 hover:bg-[#B07922]"
              >
                <Search className="h-4 w-4" />
                <span>Buscar propiedades</span>
              </button>
            </div>
          </div>
        </motion.form>
      </div>
    </section>
  );
}

import { AnimatePresence, motion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import type { Property, PropertyType } from '@/types/database';
import { PropertyCard } from './PropertyCard';
import { cn } from '@/lib/utils';

export type CatalogTab = 'Todas' | 'Venta' | 'Renta';

interface PropertyCatalogProps {
  properties: Property[];
  totalActiveCount: number;
  loading: boolean;
  activeTab: CatalogTab;
  selectedType: 'Todos' | PropertyType;
  selectedZone: string;
  onTabChange: (tab: CatalogTab) => void;
  onResetFilters: () => void;
  onSelectProperty: (property: Property) => void;
}

const CATALOG_TABS: Array<{ id: CatalogTab; label: string }> = [
  { id: 'Todas', label: 'Todas' },
  { id: 'Venta', label: 'Venta' },
  { id: 'Renta', label: 'Renta' },
];

export function PropertyCatalog({
  properties,
  totalActiveCount,
  loading,
  activeTab,
  selectedType,
  selectedZone,
  onTabChange,
  onResetFilters,
  onSelectProperty,
}: PropertyCatalogProps) {
  const hasSecondaryFilters = selectedType !== 'Todos' || selectedZone !== 'Todas';
  const hasAnyFilter = activeTab !== 'Todas' || hasSecondaryFilters;

  return (
    <section
      id="inmuebles"
      className="scroll-mt-20 border-y border-neutral-200/80 bg-[#F8F9FA] py-20 sm:py-28"
    >
      <div className="container mx-auto">
        {/* Section Heading & Sliding Tabs */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2 className="font-heading text-3xl font-bold tracking-tight text-[#2B2B2B] sm:text-4xl">
              Propiedades disponibles en Culiacán
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#666666] sm:text-base">
              Explora residencias, departamentos, terrenos y espacios comerciales seleccionados en
              las zonas más demandadas de la ciudad.
            </p>
          </div>

          {/* Clean Amber Active-Indicator Tabs */}
          <div
            role="tablist"
            aria-label="Filtrar propiedades por operación"
            className="inline-flex w-fit items-center gap-1 rounded-xl border border-neutral-200 bg-white p-1.5 shadow-card"
          >
            {CATALOG_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onTabChange(tab.id)}
                  className={cn(
                    'relative min-h-[40px] rounded-lg px-5 py-2 font-heading text-xs font-semibold transition-colors duration-150',
                    isActive ? 'text-white' : 'text-[#666666] hover:text-[#2B2B2B]'
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="catalogActiveTab"
                      transition={{
                        type: 'spring',
                        stiffness: 460,
                        damping: 36,
                        mass: 0.8,
                      }}
                      className="absolute inset-0 rounded-lg bg-[#C68B2C] shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Filter Summary Bar */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-b border-neutral-200 pb-4 text-xs text-[#666666]">
          <span className="font-medium tabular-nums">
            Mostrando <strong className="text-[#2B2B2B]">{properties.length}</strong> de{' '}
            {totalActiveCount}{' '}
            {totalActiveCount === 1 ? 'propiedad' : 'propiedades'}
          </span>

          <div className="flex flex-wrap items-center gap-2">
            {selectedType !== 'Todos' && (
              <span className="rounded-md border border-[#C68B2C]/25 bg-[#C68B2C]/10 px-2.5 py-1 font-medium text-[#2B2B2B]">
                Tipo: {selectedType}
              </span>
            )}

            {selectedZone !== 'Todas' && (
              <span className="rounded-md border border-[#C68B2C]/25 bg-[#C68B2C]/10 px-2.5 py-1 font-medium text-[#2B2B2B]">
                Zona: {selectedZone}
              </span>
            )}

            {hasAnyFilter && (
              <button
                type="button"
                onClick={onResetFilters}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-neutral-300 bg-white px-3 py-1.5 font-medium text-[#2B2B2B] transition-[border-color,color,transform] duration-150 hover:border-[#C68B2C] hover:text-[#C68B2C] active:scale-[0.98]"
              >
                <RotateCcw className="h-3 w-3" />
                Limpiar filtros
              </button>
            )}
          </div>
        </div>

        {/* Catalog Grid */}
        <div className="mt-9">
          {loading ? (
            <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
              {[0, 1, 2].map((skeleton) => (
                <div
                  key={skeleton}
                  className="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-card"
                >
                  <div className="aspect-[16/11] animate-pulse bg-neutral-200" />
                  <div className="space-y-3 p-5">
                    <div className="h-6 w-1/2 animate-pulse rounded bg-neutral-200" />
                    <div className="h-5 w-4/5 animate-pulse rounded bg-neutral-200" />
                    <div className="h-4 w-2/3 animate-pulse rounded bg-neutral-200" />
                    <div className="h-px w-full bg-neutral-100" />
                    <div className="flex gap-3">
                      <div className="h-4 w-16 animate-pulse rounded bg-neutral-200" />
                      <div className="h-4 w-16 animate-pulse rounded bg-neutral-200" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : properties.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
              className="flex flex-col items-center justify-center rounded-2xl border border-neutral-200 bg-white px-6 py-16 text-center shadow-card"
            >
              <h3 className="font-heading text-xl font-bold text-[#2B2B2B]">
                No encontramos propiedades con estos filtros
              </h3>
              <p className="mt-2 max-w-md text-sm text-[#666666]">
                Prueba seleccionando otra zona o tipo de inmueble para ver todas las opciones
                disponibles en Culiacán.
              </p>
              <button
                type="button"
                onClick={onResetFilters}
                className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#C68B2C] px-5 py-2.5 font-heading text-xs font-semibold text-white shadow-sm transition-[background-color,transform] duration-150 hover:bg-[#B07922] active:scale-[0.98]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Ver todas las propiedades
              </button>
            </motion.div>
          ) : (
            <motion.div
              layout
              className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3"
            >
              <AnimatePresence mode="popLayout">
                {properties.map((property, index) => (
                  <PropertyCard
                    key={property.id}
                    property={property}
                    index={index}
                    onSelect={onSelectProperty}
                  />
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}

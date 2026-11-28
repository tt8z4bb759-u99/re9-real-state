import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import type { Property, PropertyOperation, PropertyType } from '@/types/database';
import { fetchProperties } from '@/integrations/supabase/client';
import { CULIACAN_ZONES } from '@/utils/formatters';
import { Navbar } from '@/components/landing/Navbar';
import { HeroSection, type HeroFilters } from '@/components/landing/HeroSection';
import { PropertyCatalog, type CatalogTab } from '@/components/landing/PropertyCatalog';
import { PropertyDetailModal } from '@/components/landing/PropertyDetailModal';
import { AboutSection } from '@/components/landing/AboutSection';
import { SellerSection } from '@/components/landing/SellerSection';
import { Footer } from '@/components/landing/Footer';

export default function Index() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);

  const [activeTab, setActiveTab] = useState<CatalogTab>('Todas');
  const [operation, setOperation] = useState<'Todas' | PropertyOperation>('Todas');
  const [propertyType, setPropertyType] = useState<'Todos' | PropertyType>('Todos');
  const [zone, setZone] = useState<string>('Todas');

  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);

  useEffect(() => {
    let active = true;
    const load = async () => {
      setLoading(true);
      try {
        const data = await fetchProperties({ includeAll: false });
        if (active) {
          setProperties(data);
        }
      } catch (error) {
        console.error('Error al cargar propiedades:', error);
      } finally {
        if (active) setLoading(false);
      }
    };
    void load();
    return () => {
      active = false;
    };
  }, []);

  // Support deep links: /?propiedad=<id>
  const deepLinkId = searchParams.get('propiedad');
  useEffect(() => {
    if (!deepLinkId || properties.length === 0) return;
    const match = properties.find((item) => item.id === deepLinkId);
    if (match) {
      setSelectedProperty(match);
    }
  }, [deepLinkId, properties]);

  // Populate zones dynamically from active properties + curated Culiacán zones
  const availableZones = useMemo(() => {
    const ordered: string[] = [];
    const seen = new Set<string>();

    const addZone = (value: string) => {
      const cleaned = value.trim();
      if (!cleaned) return;
      const key = cleaned.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        ordered.push(cleaned);
      }
    };

    for (const defaultZone of CULIACAN_ZONES) {
      addZone(defaultZone);
    }
    for (const property of properties) {
      addZone(property.zone);
    }
    return ordered;
  }, [properties]);

  // Unified live filtering across HeroSection & PropertyCatalog
  const filteredProperties = useMemo(() => {
    return properties.filter((property) => {
      if (operation !== 'Todas' && property.operation !== operation) {
        return false;
      }
      if (propertyType !== 'Todos' && property.property_type !== propertyType) {
        return false;
      }
      if (
        zone !== 'Todas' &&
        property.zone.trim().toLowerCase() !== zone.trim().toLowerCase()
      ) {
        return false;
      }
      return true;
    });
  }, [properties, operation, propertyType, zone]);

  const handleHeroFilterChange = (patch: Partial<HeroFilters>) => {
    if (patch.operation !== undefined) {
      setOperation(patch.operation);
      setActiveTab(patch.operation);
    }
    if (patch.propertyType !== undefined) {
      setPropertyType(patch.propertyType);
    }
    if (patch.zone !== undefined) {
      setZone(patch.zone);
    }
  };

  const handleCatalogTabChange = (tab: CatalogTab) => {
    setActiveTab(tab);
    setOperation(tab);
  };

  const handleResetFilters = () => {
    setActiveTab('Todas');
    setOperation('Todas');
    setPropertyType('Todos');
    setZone('Todas');
  };

  const scrollToCatalog = () => {
    const catalog = document.getElementById('inmuebles');
    if (catalog) {
      catalog.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleOpenProperty = (property: Property) => {
    setSelectedProperty(property);
    const nextParams = new URLSearchParams(searchParams);
    nextParams.set('propiedad', property.id);
    setSearchParams(nextParams, { replace: true });
  };

  const handleCloseProperty = () => {
    setSelectedProperty(null);
    if (searchParams.has('propiedad')) {
      const nextParams = new URLSearchParams(searchParams);
      nextParams.delete('propiedad');
      setSearchParams(nextParams, { replace: true });
    }
  };

  const handleFooterZoneSelect = (selectedZone: string) => {
    setZone(selectedZone);
    setActiveTab('Todas');
    setOperation('Todas');
  };

  return (
    <div className="min-h-screen bg-white text-[#2B2B2B]">
      <Navbar />

      <main>
        <HeroSection
          filters={{ operation, propertyType, zone }}
          availableZones={availableZones}
          matchingCount={filteredProperties.length}
          onFilterChange={handleHeroFilterChange}
          onSearchSubmit={scrollToCatalog}
        />

        <PropertyCatalog
          properties={filteredProperties}
          totalActiveCount={properties.length}
          loading={loading}
          activeTab={activeTab}
          selectedType={propertyType}
          selectedZone={zone}
          onTabChange={handleCatalogTabChange}
          onResetFilters={handleResetFilters}
          onSelectProperty={handleOpenProperty}
        />

        <AboutSection />

        <SellerSection />
      </main>

      <Footer onSelectZone={handleFooterZoneSelect} />

      <PropertyDetailModal property={selectedProperty} onClose={handleCloseProperty} />
    </div>
  );
}

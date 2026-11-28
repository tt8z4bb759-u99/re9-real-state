export type PropertyOperation = 'Venta' | 'Renta';

export type PropertyType =
  | 'Casa'
  | 'Departamento'
  | 'Terreno'
  | 'Local Comercial';

export type PropertyCurrency = 'MXN' | 'USD';

export type PropertyStatus = 'activa' | 'pausada' | 'vendida';

export interface Property {
  id: string;
  title: string;
  description: string;
  operation: PropertyOperation;
  property_type: PropertyType;
  price: number;
  currency: PropertyCurrency;
  city: string;
  zone: string;
  bedrooms: number;
  bathrooms: number;
  half_bathrooms: number;
  land_area: number;
  construction_area: number;
  parking_spaces: number;
  amenities: string[];
  images: string[];
  cover_image: string;
  status: PropertyStatus;
  is_featured: boolean;
  created_at: string;
}

export type PropertyInsert = Omit<Property, 'id' | 'created_at'>;

export type PropertyUpdate = Partial<PropertyInsert>;

export interface Lead {
  id: string;
  name: string;
  phone: string;
  property_type: string;
  zone: string;
  created_at: string;
}

export type LeadInsert = Omit<Lead, 'id' | 'created_at'>;

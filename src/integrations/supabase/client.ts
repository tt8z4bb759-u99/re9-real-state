import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import type {
  Lead,
  LeadInsert,
  Property,
  PropertyInsert,
  PropertyUpdate,
} from '@/types/database';

const SUPABASE_URL = (import.meta.env.VITE_SUPABASE_URL ?? '').trim();
const SUPABASE_PUBLISHABLE_KEY = (
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ?? ''
).trim();

const STORAGE_BUCKET = 'property-images';
const FALLBACK_PROPERTIES_KEY = 're9_fallback_properties_v1';
const FALLBACK_LEADS_KEY = 're9_fallback_leads_v1';

export const isSupabaseConfigured: boolean = Boolean(
  SUPABASE_URL &&
    SUPABASE_PUBLISHABLE_KEY &&
    !SUPABASE_URL.includes('your-project-ref') &&
    !SUPABASE_PUBLISHABLE_KEY.includes('your-supabase-'),
);

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    })
  : null;

export const FALLBACK_PROPERTIES: Property[] = [
  {
    id: 're9-tres-rios-001',
    title: 'Residencia Contemporánea Tres Ríos',
    description:
      'Obra arquitectónica de líneas puras en el corazón de Tres Ríos. Diseñada en doble altura con cancelería piso-techo que integra los salones sociales hacia una terraza techada y alberca revestida en piedra natural. Cocina de autor en cuarcita, recámara principal con vestidor boutique y sistema integral de paneles solares.',
    operation: 'Venta',
    property_type: 'Casa',
    price: 19800000,
    currency: 'MXN',
    city: 'Culiacán',
    zone: 'Tres Ríos',
    bedrooms: 4,
    bathrooms: 4,
    half_bathrooms: 2,
    land_area: 480,
    construction_area: 560,
    parking_spaces: 4,
    amenities: [
      'Alberca',
      'Terraza Panorámica',
      'Seguridad 24/7',
      'Cocina Integral',
      'Cuarto de Servicio',
      'Aire Acondicionado Central',
      'Paneles Solares',
    ],
    images: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=85',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=85',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1600&q=85',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=85',
    ],
    cover_image:
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=85',
    status: 'activa',
    is_featured: true,
    created_at: '2026-02-18T16:00:00.000Z',
  },
  {
    id: 're9-montebello-002',
    title: 'Villa Mirador Montebello',
    description:
      'Residencia de colección en las colinas exclusivas de Montebello, privilegiada con vistas abiertas hacia toda la ciudad de Culiacán. Sus acabados en mármol travertino, madera de nogal americano y roof garden con lounge al atardecer convierten cada espacio en un refugio patrimonial irrepetible.',
    operation: 'Venta',
    property_type: 'Casa',
    price: 1180000,
    currency: 'USD',
    city: 'Culiacán',
    zone: 'Montebello',
    bedrooms: 4,
    bathrooms: 4,
    half_bathrooms: 1,
    land_area: 620,
    construction_area: 690,
    parking_spaces: 4,
    amenities: [
      'Alberca',
      'Roof Garden',
      'Terraza Panorámica',
      'Jardín Privado',
      'Acceso Controlado',
      'Cocina Integral',
      'Bodega',
      'Cisterna',
    ],
    images: [
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1600&q=85',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85',
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1600&q=85',
      'https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1600&q=85',
    ],
    cover_image:
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1600&q=85',
    status: 'activa',
    is_featured: true,
    created_at: '2026-02-14T18:30:00.000Z',
  },
  {
    id: 're9-la-primavera-003',
    title: 'Penthouse Reserva La Primavera',
    description:
      'Departamento residencial de gran formato dentro del entorno privado de La Primavera. Con elevador directo, amplia terraza orientada al lago y una distribución serena de tres suites completas, ofrece privacidad absoluta, casa club y seguridad perimetral 24/7 para ejecutivos y familias exigentes.',
    operation: 'Renta',
    property_type: 'Departamento',
    price: 58000,
    currency: 'MXN',
    city: 'Culiacán',
    zone: 'La Primavera',
    bedrooms: 3,
    bathrooms: 3,
    half_bathrooms: 1,
    land_area: 0,
    construction_area: 285,
    parking_spaces: 3,
    amenities: [
      'Seguridad 24/7',
      'Acceso Controlado',
      'Casa Club',
      'Gimnasio',
      'Terraza Panorámica',
      'Aire Acondicionado Central',
      'Cocina Integral',
    ],
    images: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=85',
      'https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1600&q=85',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=85',
    ],
    cover_image:
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=85',
    status: 'activa',
    is_featured: true,
    created_at: '2026-02-10T12:15:00.000Z',
  },
  {
    id: 're9-alturas-del-sur-004',
    title: 'Terreno Residencial Esquina Alturas del Sur',
    description:
      'Lote residencial de superficie excepcional en privada consolidada de Alturas del Sur. Topografía regular con frente amplio ideal para proyectar una residencia de autor con jardín profundo y alberca. Alta proyección de plusvalía, infraestructura subterránea y acceso controlado.',
    operation: 'Venta',
    property_type: 'Terreno',
    price: 7450000,
    currency: 'MXN',
    city: 'Culiacán',
    zone: 'Alturas del Sur',
    bedrooms: 0,
    bathrooms: 0,
    half_bathrooms: 0,
    land_area: 650,
    construction_area: 0,
    parking_spaces: 0,
    amenities: [
      'Acceso Controlado',
      'Seguridad 24/7',
      'Casa Club',
      'Terraza Panorámica',
    ],
    images: [
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1600&q=85',
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1600&q=85',
    ],
    cover_image:
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1600&q=85',
    status: 'activa',
    is_featured: false,
    created_at: '2026-02-05T10:00:00.000Z',
  },
];

function generateLocalId(prefix: string): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

function normalizeProperty(raw: Record<string, unknown>): Property {
  const images = Array.isArray(raw.images)
    ? raw.images.filter((item): item is string => typeof item === 'string' && item.trim().length > 0)
    : [];
  const rawCover = typeof raw.cover_image === 'string' ? raw.cover_image.trim() : '';

  return {
    id: String(raw.id ?? ''),
    title: String(raw.title ?? ''),
    description: String(raw.description ?? ''),
    operation: raw.operation === 'Renta' ? 'Renta' : 'Venta',
    property_type:
      raw.property_type === 'Departamento' ||
      raw.property_type === 'Terreno' ||
      raw.property_type === 'Local Comercial'
        ? raw.property_type
        : 'Casa',
    price: Number(raw.price ?? 0),
    currency: raw.currency === 'USD' ? 'USD' : 'MXN',
    city: String(raw.city ?? 'Culiacán') || 'Culiacán',
    zone: String(raw.zone ?? ''),
    bedrooms: Number(raw.bedrooms ?? 0),
    bathrooms: Number(raw.bathrooms ?? 0),
    half_bathrooms: Number(raw.half_bathrooms ?? 0),
    land_area: Number(raw.land_area ?? 0),
    construction_area: Number(raw.construction_area ?? 0),
    parking_spaces: Number(raw.parking_spaces ?? 0),
    amenities: Array.isArray(raw.amenities)
      ? raw.amenities.filter((item): item is string => typeof item === 'string')
      : [],
    images,
    cover_image: rawCover || images[0] || '',
    status:
      raw.status === 'pausada' || raw.status === 'vendida'
        ? raw.status
        : 'activa',
    is_featured: Boolean(raw.is_featured),
    created_at: String(raw.created_at ?? new Date().toISOString()),
  };
}

function normalizeLead(raw: Record<string, unknown>): Lead {
  return {
    id: String(raw.id ?? ''),
    name: String(raw.name ?? ''),
    phone: String(raw.phone ?? ''),
    property_type: String(raw.property_type ?? ''),
    zone: String(raw.zone ?? ''),
    created_at: String(raw.created_at ?? new Date().toISOString()),
  };
}

function readFallbackProperties(): Property[] {
  if (typeof window === 'undefined') {
    return [...FALLBACK_PROPERTIES];
  }
  try {
    const stored = window.localStorage.getItem(FALLBACK_PROPERTIES_KEY);
    if (!stored) {
      window.localStorage.setItem(
        FALLBACK_PROPERTIES_KEY,
        JSON.stringify(FALLBACK_PROPERTIES),
      );
      return [...FALLBACK_PROPERTIES];
    }
    const parsed = JSON.parse(stored);
    if (!Array.isArray(parsed)) {
      return [...FALLBACK_PROPERTIES];
    }
    return parsed.map((item) => normalizeProperty(item as Record<string, unknown>));
  } catch {
    return [...FALLBACK_PROPERTIES];
  }
}

function writeFallbackProperties(properties: Property[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(
      FALLBACK_PROPERTIES_KEY,
      JSON.stringify(properties),
    );
  } catch {
    throw new Error(
      'Se alcanzó el límite de almacenamiento local. Intenta subir imágenes más ligeras o menos fotografías por propiedad.',
    );
  }
}

function readFallbackLeads(): Lead[] {
  if (typeof window === 'undefined') return [];
  try {
    const stored = window.localStorage.getItem(FALLBACK_LEADS_KEY);
    if (!stored) return [];
    const parsed = JSON.parse(stored);
    if (!Array.isArray(parsed)) return [];
    return parsed.map((item) => normalizeLead(item as Record<string, unknown>));
  } catch {
    return [];
  }
}

function writeFallbackLeads(leads: Lead[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(FALLBACK_LEADS_KEY, JSON.stringify(leads));
  } catch {
    // Ignore localStorage quota errors in fallback mode
  }
}

export async function fetchProperties(
  options: { includeAll?: boolean } = {},
): Promise<Property[]> {
  const { includeAll = false } = options;

  if (!supabase) {
    const all = readFallbackProperties().sort(
      (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
    );
    return includeAll ? all : all.filter((property) => property.status === 'activa');
  }

  let query = supabase
    .from('properties')
    .select('*')
    .order('created_at', { ascending: false });

  if (!includeAll) {
    query = query.eq('status', 'activa');
  }

  const { data, error } = await query;
  if (error) {
    throw new Error(`Error al obtener propiedades: ${error.message}`);
  }

  return (data ?? []).map((row) => normalizeProperty(row as Record<string, unknown>));
}

export async function createProperty(input: PropertyInsert): Promise<Property> {
  const sanitized: PropertyInsert = {
    ...input,
    city: input.city?.trim() || 'Culiacán',
    cover_image: input.cover_image || input.images[0] || '',
  };

  if (!supabase) {
    const newProperty: Property = {
      ...sanitized,
      id: generateLocalId('re9'),
      created_at: new Date().toISOString(),
    };
    const existing = readFallbackProperties();
    writeFallbackProperties([newProperty, ...existing]);
    return newProperty;
  }

  const { data, error } = await supabase
    .from('properties')
    .insert(sanitized)
    .select('*')
    .single();

  if (error) {
    throw new Error(`Error al crear propiedad: ${error.message}`);
  }

  return normalizeProperty(data as Record<string, unknown>);
}

export async function updateProperty(
  id: string,
  input: PropertyUpdate,
): Promise<Property> {
  const payload: PropertyUpdate = { ...input };
  if (payload.images && !payload.cover_image) {
    payload.cover_image = payload.images[0] ?? '';
  }

  if (!supabase) {
    const existing = readFallbackProperties();
    const index = existing.findIndex((item) => item.id === id);
    if (index === -1) {
      throw new Error('Propiedad no encontrada.');
    }
    const updated: Property = {
      ...existing[index],
      ...payload,
      cover_image:
        payload.cover_image !== undefined
          ? payload.cover_image
          : existing[index].cover_image || existing[index].images[0] || '',
    };
    const next = [...existing];
    next[index] = updated;
    writeFallbackProperties(next);
    return updated;
  }

  const { data, error } = await supabase
    .from('properties')
    .update(payload)
    .eq('id', id)
    .select('*')
    .single();

  if (error) {
    throw new Error(`Error al actualizar propiedad: ${error.message}`);
  }

  return normalizeProperty(data as Record<string, unknown>);
}

export async function deleteProperty(id: string): Promise<void> {
  if (!supabase) {
    const existing = readFallbackProperties();
    writeFallbackProperties(existing.filter((item) => item.id !== id));
    return;
  }

  const { error } = await supabase.from('properties').delete().eq('id', id);
  if (error) {
    throw new Error(`Error al eliminar propiedad: ${error.message}`);
  }
}

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== 'string') {
        reject(new Error('No se pudo leer la imagen seleccionada.'));
        return;
      }

      const rawDataUrl = reader.result;
      if (typeof document === 'undefined' || !file.type.startsWith('image/')) {
        resolve(rawDataUrl);
        return;
      }

      const img = new Image();
      img.onload = () => {
        try {
          const maxDim = 1280;
          let { width, height } = img;
          if (width > maxDim || height > maxDim) {
            if (width >= height) {
              height = Math.round((height * maxDim) / width);
              width = maxDim;
            } else {
              width = Math.round((width * maxDim) / height);
              height = maxDim;
            }
          }
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            resolve(rawDataUrl);
            return;
          }
          ctx.drawImage(img, 0, 0, width, height);
          resolve(canvas.toDataURL('image/jpeg', 0.78));
        } catch {
          resolve(rawDataUrl);
        }
      };
      img.onerror = () => resolve(rawDataUrl);
      img.src = rawDataUrl;
    };
    reader.onerror = () => reject(new Error('Error al procesar la imagen.'));
    reader.readAsDataURL(file);
  });
}

export async function uploadPropertyImage(file: File): Promise<string> {
  if (!supabase) {
    return readFileAsDataUrl(file);
  }

  const extension = (file.name.split('.').pop() || 'jpg')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');
  const filePath = `properties/${Date.now()}-${Math.random()
    .toString(36)
    .slice(2, 10)}.${extension || 'jpg'}`;

  const { error: uploadError } = await supabase.storage
    .from(STORAGE_BUCKET)
    .upload(filePath, file, {
      cacheControl: '3600',
      upsert: false,
    });

  if (uploadError) {
    throw new Error(`Error al subir imagen: ${uploadError.message}`);
  }

  const { data } = supabase.storage.from(STORAGE_BUCKET).getPublicUrl(filePath);
  return data.publicUrl;
}

export async function deletePropertyImage(publicUrl: string): Promise<void> {
  if (!supabase || !publicUrl) return;

  const marker = `/storage/v1/object/public/${STORAGE_BUCKET}/`;
  const markerIndex = publicUrl.indexOf(marker);
  if (markerIndex === -1) return;

  const filePath = decodeURIComponent(
    publicUrl.slice(markerIndex + marker.length).split('?')[0],
  );
  if (!filePath) return;

  const { error } = await supabase.storage
    .from(STORAGE_BUCKET)
    .remove([filePath]);

  if (error) {
    console.warn(`No se pudo eliminar la imagen almacenada: ${error.message}`);
  }
}

export async function fetchLeads(): Promise<Lead[]> {
  if (!supabase) {
    return readFallbackLeads().sort(
      (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
    );
  }

  const { data, error } = await supabase
    .from('leads')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    throw new Error(`Error al obtener solicitudes: ${error.message}`);
  }

  return (data ?? []).map((row) => normalizeLead(row as Record<string, unknown>));
}

export async function createLead(input: LeadInsert): Promise<Lead> {
  const sanitized: LeadInsert = {
    name: input.name.trim(),
    phone: input.phone.trim(),
    property_type: input.property_type.trim(),
    zone: input.zone.trim(),
  };

  if (!supabase) {
    const newLead: Lead = {
      ...sanitized,
      id: generateLocalId('lead'),
      created_at: new Date().toISOString(),
    };
    const existing = readFallbackLeads();
    writeFallbackLeads([newLead, ...existing]);
    return newLead;
  }

  // Do not chain .select() here: RLS allows public INSERT on leads,
  // while SELECT is restricted strictly to authenticated admins.
  const { error } = await supabase.from('leads').insert(sanitized);

  if (error) {
    throw new Error(`Error al registrar solicitud: ${error.message}`);
  }

  return {
    ...sanitized,
    id: generateLocalId('lead'),
    created_at: new Date().toISOString(),
  };
}

export async function deleteLead(id: string): Promise<void> {
  if (!supabase) {
    const existing = readFallbackLeads();
    writeFallbackLeads(existing.filter((item) => item.id !== id));
    return;
  }

  const { error } = await supabase.from('leads').delete().eq('id', id);
  if (error) {
    throw new Error(`Error al eliminar solicitud: ${error.message}`);
  }
}

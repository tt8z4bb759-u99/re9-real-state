import type { PropertyCurrency } from '@/types/database';

export const RE9_CONTACT = {
  brand: 'RE9 Real Estate',
  fullBrand: 'RE9 Tres Ríos Real Estate',
  phoneDisplay: '667 190 9488',
  phoneIntl: '+52 667 190 9488',
  whatsappNumber: '526671909488',
  whatsappBaseUrl: 'https://wa.me/526671909488',
  facebookUrl:
    'https://www.facebook.com/p/Kytcia-Garc%C3%ADa-Re9-Tres-R%C3%ADos-61552484846943/',
  address: 'Blvd. Virreyes, Col. Montebello, Culiacán, Sinaloa',
} as const;

export const CULIACAN_ZONES: string[] = [
  'Tres Ríos',
  'Montebello',
  'Alturas del Sur',
  'La Primavera',
  'Isla Musala',
  'Chapultepec',
  'Las Quintas',
  'Guadalupe',
];

export const COMMON_AMENITIES: string[] = [
  'Alberca',
  'Terraza Panorámica',
  'Seguridad 24/7',
  'Acceso Controlado',
  'Cocina Integral',
  'Cuarto de Servicio',
  'Roof Garden',
  'Aire Acondicionado Central',
  'Jardín Privado',
  'Casa Club',
  'Gimnasio',
  'Bodega',
  'Cisterna',
  'Paneles Solares',
];

const integerPriceFormatter = new Intl.NumberFormat('es-MX', {
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

const areaFormatter = new Intl.NumberFormat('es-MX', {
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

/**
 * Formats a property price cleanly with thousands separators and currency code.
 * Example: formatPrice(2205000, 'MXN') -> "$2,205,000 MXN"
 */
export function formatPrice(price: number, currency: PropertyCurrency): string {
  if (!Number.isFinite(price) || price <= 0) {
    return 'Consultar precio';
  }
  const formatted = integerPriceFormatter.format(Math.round(price));
  return `$${formatted} ${currency}`;
}

/**
 * Formats an area in square meters.
 * Returns an empty string when area is zero or invalid so empty metrics stay hidden.
 */
export function formatArea(area: number): string {
  if (!Number.isFinite(area) || area <= 0) {
    return '';
  }
  return `${areaFormatter.format(area)} m²`;
}

/**
 * Returns a direct shareable URL for a property, safe in browser and SSR contexts.
 */
export function getPropertyShareUrl(propertyId: string): string {
  const origin = typeof window !== 'undefined' ? window.location.origin : '';
  return `${origin}/?propiedad=${encodeURIComponent(propertyId)}`;
}

/**
 * Builds a WhatsApp click-to-chat URL with an encoded prefilled message.
 * Defaults to the official RE9 Real Estate WhatsApp number.
 */
export function buildWhatsAppUrl(
  message: string,
  phoneNumber: string = RE9_CONTACT.whatsappNumber,
): string {
  const sanitizedPhone =
    phoneNumber.replace(/\D/g, '') || RE9_CONTACT.whatsappNumber;
  return `https://wa.me/${sanitizedPhone}?text=${encodeURIComponent(message)}`;
}

import type { LeadInsert, Property } from '@/types/database';
import {
  RE9_CONTACT,
  buildWhatsAppUrl,
  formatPrice,
} from '@/utils/formatters';

/**
 * Builds a WhatsApp link prefilled with a polite visit inquiry for a specific
 * property listing in Culiacán, Sinaloa.
 */
export function buildPropertyVisitWhatsAppUrl(property: Property): string {
  const city = property.city?.trim() || 'Culiacán';
  const zone = property.zone?.trim() || 'Tres Ríos';
  const title = property.title?.trim() || 'Propiedad';
  const operationLower = property.operation.toLowerCase();
  const formattedPrice = formatPrice(property.price, property.currency);

  const lines = [
    `Hola, equipo de ${RE9_CONTACT.brand}.`,
    `Me gustaría agendar una visita y recibir más información sobre esta propiedad en ${operationLower}:`,
    '',
    `*${title}*`,
    `• Ubicación: ${zone}, ${city}, Sinaloa`,
  ];

  if (property.price > 0) {
    lines.push(`• Precio: ${formattedPrice}`);
  }

  return buildWhatsAppUrl(lines.join('\n'));
}

/**
 * Builds a WhatsApp link prefilled with a property owner's details for
 * selling or renting their property with RE9 Real Estate.
 */
export function buildSellerLeadWhatsAppUrl(
  lead: Pick<LeadInsert, 'name' | 'phone' | 'property_type' | 'zone'>,
): string {
  const message = [
    `Hola, equipo de ${RE9_CONTACT.brand}.`,
    'Deseo asesoría para comercializar mi propiedad en Culiacán, Sinaloa:',
    '',
    `• Propietario: ${lead.name.trim()}`,
    `• Teléfono: ${lead.phone.trim()}`,
    `• Tipo de inmueble: ${lead.property_type.trim()}`,
    `• Zona: ${lead.zone.trim()}, Culiacán`,
  ].join('\n');

  return buildWhatsAppUrl(message);
}

/**
 * Builds a general inquiry WhatsApp link directed to RE9 Real Estate.
 */
export function buildGeneralContactWhatsAppUrl(topic?: string): string {
  const cleanTopic = topic?.trim();
  const message = cleanTopic
    ? `Hola, equipo de ${RE9_CONTACT.brand}. Me gustaría recibir asesoría sobre: ${cleanTopic}.`
    : `Hola, equipo de ${RE9_CONTACT.brand}. Me gustaría recibir asesoría inmobiliaria en Culiacán, Sinaloa.`;

  return buildWhatsAppUrl(message);
}

import { useMemo, useState } from 'react';
import {
  MessageCircle,
  Search,
  MapPin,
  Home,
  Calendar,
  Phone,
  Inbox,
  Trash2,
} from 'lucide-react';
import type { Lead } from '@/types/database';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface LeadsTableProps {
  leads: Lead[];
  loading?: boolean;
  onDelete?: (lead: Lead) => void;
}

function buildOwnerReplyWhatsAppUrl(item: Lead): string {
  const digitsOnly = item.phone.replace(/\D/g, '');
  const normalizedPhone =
    digitsOnly.length === 10 ? `52${digitsOnly}` : digitsOnly;

  const message = `Hola ${item.name}, te saludamos de *RE9 Tres Ríos Real Estate* en Culiacán. Recibimos tu solicitud para comercializar tu *${item.property_type}* en *${item.zone}*. ¿En qué horario podemos platicar sobre la estrategia y valuación de tu propiedad?`;

  return `https://wa.me/${normalizedPhone}?text=${encodeURIComponent(message)}`;
}

function formatRequestDate(isoDate: string): string {
  try {
    const date = new Date(isoDate);
    return new Intl.DateTimeFormat('es-MX', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  } catch {
    return isoDate;
  }
}

export function LeadsTable({
  leads,
  loading = false,
  onDelete,
}: LeadsTableProps) {
  const [search, setSearch] = useState('');

  const filteredRequests = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return leads;
    return leads.filter(
      (item) =>
        item.name.toLowerCase().includes(query) ||
        item.phone.toLowerCase().includes(query) ||
        item.zone.toLowerCase().includes(query) ||
        item.property_type.toLowerCase().includes(query)
    );
  }, [leads, search]);

  return (
    <div className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-xl shadow-sm overflow-hidden">
      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 py-4 border-b border-[#E5E7EB] bg-[#F8F9FA]">
        <div>
          <h2 className="font-heading text-lg font-bold text-[#2B2B2B]">
            Solicitudes de Propietarios
          </h2>
          <p className="text-xs text-[#666666]">
            Contactos recibidos desde la sección «Vender mi propiedad».
          </p>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="h-4 w-4 text-[#666666]/60 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar propietario, zona o teléfono..."
            className="pl-9 h-9 text-xs bg-[#FFFFFF]"
          />
        </div>
      </div>

      {loading ? (
        <div className="py-16 text-center text-sm text-[#666666]">
          Cargando solicitudes...
        </div>
      ) : filteredRequests.length === 0 ? (
        <div className="py-16 px-6 text-center">
          <Inbox className="h-8 w-8 text-[#666666]/40 mx-auto mb-3" />
          <p className="font-heading text-base font-bold text-[#2B2B2B]">
            {leads.length === 0
              ? 'Aún no hay solicitudes registradas'
              : 'Sin resultados para tu búsqueda'}
          </p>
          <p className="text-xs text-[#666666] mt-1">
            {leads.length === 0
              ? 'Cuando un propietario registre su inmueble en el sitio web aparecerá aquí automáticamente.'
              : 'Intenta con otro nombre, zona o tipo de inmueble.'}
          </p>
        </div>
      ) : (
        <>
          {/* Desktop Table */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E5E7EB] bg-[#F8F9FA] text-[11px] font-semibold uppercase tracking-wider text-[#666666]">
                  <th className="py-3.5 px-5">Propietario</th>
                  <th className="py-3.5 px-4">Teléfono</th>
                  <th className="py-3.5 px-4">Tipo de Inmueble</th>
                  <th className="py-3.5 px-4">Zona</th>
                  <th className="py-3.5 px-4">Fecha</th>
                  <th className="py-3.5 px-5 text-right">Contacto</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E7EB] text-sm">
                {filteredRequests.map((item) => (
                  <tr
                    key={item.id}
                    className="hover:bg-[#F8F9FA] transition-colors"
                  >
                    <td className="py-4 px-5 font-semibold text-[#2B2B2B]">
                      {item.name}
                    </td>
                    <td className="py-4 px-4 text-[#2B2B2B]/80 tabular-nums">
                      {item.phone}
                    </td>
                    <td className="py-4 px-4">
                      <Badge variant="secondary">{item.property_type}</Badge>
                    </td>
                    <td className="py-4 px-4 text-[#2B2B2B]/80">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-[#C68B2C]" />
                        {item.zone}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-xs text-[#666666] tabular-nums whitespace-nowrap">
                      {formatRequestDate(item.created_at)}
                    </td>
                    <td className="py-4 px-5 text-right">
                      <div className="inline-flex items-center gap-2">
                        <Button asChild size="sm">
                          <a
                            href={buildOwnerReplyWhatsAppUrl(item)}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <MessageCircle className="h-3.5 w-3.5" />
                            WhatsApp
                          </a>
                        </Button>
                        {onDelete && (
                          <Button
                            type="button"
                            variant="outline"
                            size="icon"
                            title="Eliminar solicitud"
                            className="hover:border-red-300 hover:bg-red-50"
                            onClick={() => onDelete(item)}
                          >
                            <Trash2 className="h-4 w-4 text-red-600" />
                          </Button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="md:hidden divide-y divide-[#E5E7EB]">
            {filteredRequests.map((item) => (
              <div key={item.id} className="p-4 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-semibold text-[#2B2B2B]">{item.name}</p>
                    <p className="text-xs text-[#666666] inline-flex items-center gap-1 mt-0.5 tabular-nums">
                      <Phone className="h-3 w-3 text-[#C68B2C]" />
                      {item.phone}
                    </p>
                  </div>
                  <Badge variant="secondary">{item.property_type}</Badge>
                </div>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#666666]">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3 w-3 text-[#C68B2C]" />
                    {item.zone}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Home className="h-3 w-3 text-[#C68B2C]" />
                    {item.property_type}
                  </span>
                  <span className="inline-flex items-center gap-1 tabular-nums">
                    <Calendar className="h-3 w-3 text-[#C68B2C]" />
                    {formatRequestDate(item.created_at)}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <Button asChild size="sm" className="flex-1">
                    <a
                      href={buildOwnerReplyWhatsAppUrl(item)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      Responder por WhatsApp
                    </a>
                  </Button>
                  {onDelete && (
                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      title="Eliminar solicitud"
                      className="shrink-0 hover:border-red-300 hover:bg-red-50"
                      onClick={() => onDelete(item)}
                    >
                      <Trash2 className="h-4 w-4 text-red-600" />
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

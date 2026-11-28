import {
  Building2,
  Tag,
  KeyRound,
  CheckCircle2,
  Inbox,
} from 'lucide-react';
import type { Property, Lead } from '@/types/database';

interface AdminKpiCardsProps {
  properties: Property[];
  leads: Lead[];
}

export function AdminKpiCards({ properties, leads }: AdminKpiCardsProps) {
  const activeCount = properties.filter((p) => p.status === 'activa').length;
  const saleCount = properties.filter((p) => p.operation === 'Venta').length;
  const rentCount = properties.filter((p) => p.operation === 'Renta').length;
  const soldCount = properties.filter((p) => p.status === 'vendida').length;
  const requestsCount = leads.length;

  const kpis = [
    {
      label: 'Activas',
      value: activeCount,
      sublabel: `de ${properties.length} propiedades`,
      icon: Building2,
      accent: 'text-emerald-700 bg-emerald-50 border-emerald-200',
    },
    {
      label: 'En Venta',
      value: saleCount,
      sublabel: `${properties.filter((p) => p.operation === 'Venta' && p.status === 'activa').length} activas`,
      icon: Tag,
      accent: 'text-[#C68B2C] bg-[#C68B2C]/10 border-[#C68B2C]/25',
    },
    {
      label: 'En Renta',
      value: rentCount,
      sublabel: `${properties.filter((p) => p.operation === 'Renta' && p.status === 'activa').length} activas`,
      icon: KeyRound,
      accent: 'text-[#2B2B2B] bg-[#F8F9FA] border-[#E5E7EB]',
    },
    {
      label: 'Vendidas',
      value: soldCount,
      sublabel: 'Operaciones cerradas',
      icon: CheckCircle2,
      accent: 'text-[#2B2B2B] bg-[#F8F9FA] border-[#E5E7EB]',
    },
    {
      label: 'Solicitudes',
      value: requestsCount,
      sublabel: 'Propietarios interesados',
      icon: Inbox,
      accent: 'text-[#C68B2C] bg-[#C68B2C]/10 border-[#C68B2C]/25',
    },
  ];

  return (
    <section
      aria-label="Resumen del inventario"
      className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-4"
    >
      {kpis.map((item) => {
        const Icon = item.icon;
        return (
          <div
            key={item.label}
            className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-xl p-5 shadow-sm transition-all duration-200 hover:border-[#C68B2C]/50 flex flex-col justify-between"
          >
            <div className="flex items-start justify-between gap-2 mb-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#666666] leading-snug">
                {item.label}
              </span>
              <span
                className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${item.accent}`}
              >
                <Icon className="h-4 w-4" />
              </span>
            </div>
            <div>
              <p className="font-heading text-3xl font-bold tracking-tight text-[#2B2B2B] tabular-nums leading-none">
                {item.value}
              </p>
              <p className="text-xs text-[#666666] mt-2">{item.sublabel}</p>
            </div>
          </div>
        );
      })}
    </section>
  );
}

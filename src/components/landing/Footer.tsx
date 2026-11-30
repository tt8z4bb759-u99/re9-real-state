import { Link } from 'react-router-dom';
import { ArrowUpRight, Lock, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BrandLogo } from '@/components/BrandLogo';
import { CULIACAN_ZONES, RE9_CONTACT } from '@/utils/formatters';
import { buildGeneralContactWhatsAppUrl } from '@/utils/whatsappFormatter';

interface FooterProps {
  onSelectZone?: (zone: string) => void;
}

const KEY_FOOTER_ZONES = CULIACAN_ZONES.slice(0, 6);

export function Footer({ onSelectZone }: FooterProps) {
  const currentYear = new Date().getFullYear();
  const whatsappHref = buildGeneralContactWhatsAppUrl();

  const handleZoneClick = (zone: string) => {
    if (onSelectZone) {
      onSelectZone(zone);
    }
    const target = document.querySelector('#inmuebles');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer id="contacto" className="border-t border-white/10 bg-[#1E1E1E] text-white">
      <div className="container mx-auto py-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <BrandLogo variant="dark" className="h-14 w-auto" />

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/70">
              En RE9 Tres Ríos Real Estate te acompañamos con transparencia y compromiso para
              vender, rentar o encontrar tu propiedad ideal en Culiacán, Sinaloa.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#C68B2C] px-4 py-2.5 font-heading text-xs font-semibold text-white transition-[background-color,transform] duration-150 hover:bg-[#B07922] active:scale-[0.98]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp Directo</span>
              </a>
              <a
                href={RE9_CONTACT.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-white/20 bg-[#2B2B2B] px-4 py-2.5 font-heading text-xs font-semibold text-white transition-[border-color,color,transform] duration-150 hover:border-[#C68B2C] hover:text-[#C68B2C] active:scale-[0.98]"
              >
                <span>Facebook Oficial</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Culiacán Zones */}
          <div className="md:col-span-3">
            <h3 className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-[#C68B2C]">
              Zonas en Culiacán
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              {KEY_FOOTER_ZONES.map((zone) => (
                <li key={zone}>
                  <button
                    type="button"
                    onClick={() => handleZoneClick(zone)}
                    className="transition-colors hover:text-[#C68B2C]"
                  >
                    {zone}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="md:col-span-4">
            <h3 className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-[#C68B2C]">
              Contacto
            </h3>
            <div className="mt-4 space-y-4 text-sm text-white/80">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C68B2C]" />
                <p className="leading-relaxed">{RE9_CONTACT.address}</p>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-[#C68B2C]" />
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-white tabular-nums transition-colors hover:text-[#C68B2C]"
                >
                  {RE9_CONTACT.phoneIntl}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal & Discreet Admin Access */}
      <div className="border-t border-white/10 bg-[#1E1E1E]">
        <div className="container mx-auto flex flex-col items-center justify-between gap-4 py-5 text-xs text-white/50 sm:flex-row">
          <p>
            © {currentYear} {RE9_CONTACT.fullBrand}. Todos los derechos reservados.
          </p>

          <Link
            to="/admin"
            className="inline-flex items-center gap-1.5 text-xs text-white/50 transition-colors hover:text-[#C68B2C]"
          >
            <Lock className="h-3 w-3" />
            <span>Acceso Admin</span>
          </Link>
        </div>
      </div>
    </footer>
  );
}

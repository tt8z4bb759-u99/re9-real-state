import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Loader2, Send } from 'lucide-react';
import { toast } from 'sonner';
import type { PropertyType } from '@/types/database';
import { createLead } from '@/integrations/supabase/client';
import { CULIACAN_ZONES } from '@/utils/formatters';

const SELLER_PROPERTY_TYPES: PropertyType[] = [
  'Casa',
  'Departamento',
  'Terreno',
  'Local Comercial',
];

const QUICK_ZONES = CULIACAN_ZONES.slice(0, 5);

export function SellerSection() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [propertyType, setPropertyType] = useState<PropertyType>('Casa');
  const [zone, setZone] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();

    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const trimmedZone = zone.trim();

    if (trimmedName.length < 2) {
      toast.error('Por favor ingresa tu nombre completo.');
      return;
    }

    if (trimmedPhone.replace(/\D/g, '').length < 8) {
      toast.error('Por favor ingresa un número de teléfono o WhatsApp válido.');
      return;
    }

    if (trimmedZone.length < 2) {
      toast.error('Por favor indica la zona o colonia de tu propiedad en Culiacán.');
      return;
    }

    setSubmitting(true);
    try {
      await createLead({
        name: trimmedName,
        phone: trimmedPhone,
        property_type: propertyType,
        zone: trimmedZone,
      });

      setSubmitted(true);
      toast.success(
        '¡Gracias! Hemos recibido tus datos, un asesor de RE9 se comunicará contigo muy pronto.'
      );

      setName('');
      setPhone('');
      setZone('');
    } catch {
      toast.error('No pudimos enviar tu solicitud en este momento. Intenta nuevamente.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="vender" className="scroll-mt-20 bg-[#1E1E1E] py-20 text-white sm:py-24">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left Column Copy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <span className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-[#C68B2C]">
              Propietarios en Culiacán
            </span>
            <h2 className="mt-3 font-heading text-3xl font-bold leading-tight text-white sm:text-4xl">
              ¿Deseas vender o rentar tu propiedad?
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-white/80 sm:text-base">
              Registra los datos de tu inmueble para recibir una estrategia comercial a la medida.
              Nuestro equipo revisará tu solicitud y se pondrá en contacto contigo a la brevedad.
            </p>

            <div className="mt-8 space-y-3 border-t border-white/15 pt-6 text-sm text-white/80">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C68B2C]" />
                <span>Promoción efectiva orientada a compradores e inquilinos reales.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C68B2C]" />
                <span>Acompañamiento personalizado y transparente en todo el proceso.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C68B2C]" />
                <span>Conocimiento directo del mercado residencial y comercial en Culiacán.</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column Form Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="rounded-2xl border border-white/10 bg-[#2B2B2B] p-6 shadow-xl sm:p-8">
              {submitted ? (
                <div className="flex flex-col items-center py-8 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#C68B2C]/20 text-[#C68B2C]">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <h3 className="mt-4 font-heading text-xl font-bold text-white">
                    Solicitud enviada
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-white/80">
                    ¡Gracias! Hemos recibido tus datos, un asesor de RE9 se comunicará contigo muy
                    pronto.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-6 rounded-lg border border-white/20 px-5 py-2.5 font-heading text-xs font-semibold text-white transition-colors hover:border-[#C68B2C] hover:text-[#C68B2C]"
                  >
                    Registrar otra propiedad
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="seller-name"
                        className="mb-1.5 block text-xs font-semibold text-white/90"
                      >
                        Nombre completo *
                      </label>
                      <input
                        id="seller-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Tu nombre completo"
                        className="w-full rounded-lg border border-white/15 bg-[#1E1E1E] px-4 py-3 text-sm text-white placeholder:text-white/40 transition-colors focus:border-[#C68B2C] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="seller-phone"
                        className="mb-1.5 block text-xs font-semibold text-white/90"
                      >
                        Teléfono / WhatsApp *
                      </label>
                      <input
                        id="seller-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="667 000 0000"
                        className="w-full rounded-lg border border-white/15 bg-[#1E1E1E] px-4 py-3 text-sm text-white placeholder:text-white/40 tabular-nums transition-colors focus:border-[#C68B2C] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="seller-type"
                        className="mb-1.5 block text-xs font-semibold text-white/90"
                      >
                        Tipo de inmueble *
                      </label>
                      <select
                        id="seller-type"
                        value={propertyType}
                        onChange={(e) => setPropertyType(e.target.value as PropertyType)}
                        className="w-full rounded-lg border border-white/15 bg-[#1E1E1E] px-4 py-3 text-sm text-white transition-colors focus:border-[#C68B2C] focus:outline-none"
                      >
                        {SELLER_PROPERTY_TYPES.map((type) => (
                          <option key={type} value={type} className="bg-[#1E1E1E] text-white">
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="seller-zone"
                        className="mb-1.5 block text-xs font-semibold text-white/90"
                      >
                        Zona en Culiacán *
                      </label>
                      <input
                        id="seller-zone"
                        type="text"
                        required
                        list="re9-seller-zones"
                        value={zone}
                        onChange={(e) => setZone(e.target.value)}
                        placeholder="Ej. Tres Ríos, Montebello..."
                        className="w-full rounded-lg border border-white/15 bg-[#1E1E1E] px-4 py-3 text-sm text-white placeholder:text-white/40 transition-colors focus:border-[#C68B2C] focus:outline-none"
                      />
                      <datalist id="re9-seller-zones">
                        {CULIACAN_ZONES.map((z) => (
                          <option key={z} value={z} />
                        ))}
                      </datalist>
                    </div>
                  </div>

                  {/* Quick Zone Suggestions */}
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[11px] text-white/50">Zonas frecuentes:</span>
                    {QUICK_ZONES.map((suggestedZone) => (
                      <button
                        key={suggestedZone}
                        type="button"
                        onClick={() => setZone(suggestedZone)}
                        className="rounded-md border border-white/15 px-2.5 py-1 text-xs text-white/80 transition-colors hover:border-[#C68B2C] hover:text-[#C68B2C]"
                      >
                        {suggestedZone}
                      </button>
                    ))}
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#C68B2C] px-6 py-3.5 font-heading text-sm font-semibold text-white shadow-sm transition-colors duration-200 hover:bg-[#B07922] disabled:opacity-60"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Enviando solicitud...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        <span>Enviar solicitud</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

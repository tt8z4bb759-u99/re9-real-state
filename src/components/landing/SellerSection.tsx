import { useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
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
const EASE_OUT: [number, number, number, number] = [0.23, 1, 0.32, 1];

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
    <section id="vender" className="scroll-mt-20 bg-[#1E1E1E] py-20 text-white sm:py-28">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left Column Copy */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: EASE_OUT }}
            className="lg:col-span-5"
          >
            <h2 className="font-heading text-3xl font-bold leading-tight text-white sm:text-4xl">
              ¿Deseas vender o rentar tu propiedad?
            </h2>
            <p className="mt-4 max-w-[54ch] text-sm leading-relaxed text-white/80 sm:text-base">
              Registra los datos de tu inmueble para recibir una estrategia comercial a la medida.
              Nuestro equipo revisará tu solicitud y se pondrá en contacto contigo a la brevedad.
            </p>

            <div className="mt-8 space-y-3.5 border-t border-white/15 pt-6 text-sm text-white/80">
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
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.42, delay: 0.06, ease: EASE_OUT }}
            className="lg:col-span-7"
          >
            <div className="rounded-2xl border border-white/10 bg-[#2B2B2B] p-6 shadow-modal sm:p-8">
              <AnimatePresence mode="wait" initial={false}>
                {submitted ? (
                  <motion.div
                    key="seller-confirmation"
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.22, ease: EASE_OUT }}
                    className="flex flex-col items-center py-8 text-center"
                  >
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
                      className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-lg border border-white/20 px-5 py-2.5 font-heading text-xs font-semibold text-white transition-[border-color,color,transform] duration-150 hover:border-[#C68B2C] hover:text-[#C68B2C] active:scale-[0.98]"
                    >
                      Registrar otra propiedad
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="seller-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.18, ease: EASE_OUT }}
                    onSubmit={handleSubmit}
                    className="space-y-5"
                    noValidate
                  >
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
                          autoComplete="name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Tu nombre completo"
                          className="min-h-[46px] w-full rounded-lg border border-white/15 bg-[#1E1E1E] px-4 py-3 text-base text-white placeholder:text-white/40 transition-[border-color,box-shadow] duration-150 hover:border-white/30 focus-visible:border-[#C68B2C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C68B2C]/35 sm:text-sm"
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
                          inputMode="tel"
                          autoComplete="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="667 000 0000"
                          className="min-h-[46px] w-full rounded-lg border border-white/15 bg-[#1E1E1E] px-4 py-3 text-base text-white placeholder:text-white/40 tabular-nums transition-[border-color,box-shadow] duration-150 hover:border-white/30 focus-visible:border-[#C68B2C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C68B2C]/35 sm:text-sm"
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
                          className="min-h-[46px] w-full rounded-lg border border-white/15 bg-[#1E1E1E] px-4 py-3 text-base text-white transition-[border-color,box-shadow] duration-150 hover:border-white/30 focus-visible:border-[#C68B2C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C68B2C]/35 sm:text-sm"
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
                          enterKeyHint="send"
                          list="re9-seller-zones"
                          value={zone}
                          onChange={(e) => setZone(e.target.value)}
                          placeholder="Ej. Tres Ríos, Montebello..."
                          className="min-h-[46px] w-full rounded-lg border border-white/15 bg-[#1E1E1E] px-4 py-3 text-base text-white placeholder:text-white/40 transition-[border-color,box-shadow] duration-150 hover:border-white/30 focus-visible:border-[#C68B2C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C68B2C]/35 sm:text-sm"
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
                      <span className="text-[11px] text-white/55">Zonas frecuentes:</span>
                      {QUICK_ZONES.map((suggestedZone) => (
                        <button
                          key={suggestedZone}
                          type="button"
                          onClick={() => setZone(suggestedZone)}
                          className="min-h-[36px] rounded-lg border border-white/15 px-3 py-1.5 text-xs text-white/80 transition-[border-color,color,transform] duration-150 hover:border-[#C68B2C] hover:text-[#C68B2C] active:scale-[0.97]"
                        >
                          {suggestedZone}
                        </button>
                      ))}
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#C68B2C] px-6 py-3.5 font-heading text-sm font-semibold text-white shadow-sm transition-[background-color,transform,box-shadow] duration-150 ease-re9-out hover:bg-[#B07922] hover:shadow active:scale-[0.98] disabled:opacity-60"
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
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

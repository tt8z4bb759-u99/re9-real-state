import { motion } from 'framer-motion';
import { Building2, Home, TrendingUp } from 'lucide-react';

const VALUE_CARDS = [
  {
    title: 'Compra y Venta',
    description:
      'Acompañamiento integral en cada etapa: desde la valoración de mercado y promoción profesional hasta la firma de escritura con total certeza.',
    icon: Home,
  },
  {
    title: 'Rentas en Zonas Clave',
    description:
      'Conectamos propietarios e inquilinos confiables en sectores de alta demanda como Tres Ríos, Montebello, La Primavera, Alturas del Sur e Isla Musala.',
    icon: Building2,
  },
  {
    title: 'Inversión Patrimonial',
    description:
      'Identificamos oportunidades residenciales, comerciales y terrenos con proyección sólida de crecimiento y plusvalía en Culiacán.',
    icon: TrendingUp,
  },
];

const EASE_OUT: [number, number, number, number] = [0.23, 1, 0.32, 1];

export function AboutSection() {
  return (
    <section id="nosotros" className="scroll-mt-20 bg-white py-20 sm:py-28">
      <div className="container mx-auto">
        {/* Official RE9 Brand Narrative */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: EASE_OUT }}
          className="mx-auto max-w-3xl text-center"
        >
          <h2 className="font-heading text-3xl font-bold tracking-tight text-[#2B2B2B] sm:text-4xl">
            Asesoría inmobiliaria cercana y transparente en Culiacán
          </h2>
          <p className="mx-auto mt-5 max-w-[65ch] text-base leading-relaxed text-[#666666] sm:text-lg">
            En RE9 Real Estate creemos que cada propiedad cuenta una historia. Nos dedicamos a
            ayudarte a vender, rentar o encontrar el espacio ideal en Culiacán con transparencia,
            compromiso y estrategias efectivas.
          </p>
        </motion.div>

        {/* 3 Clean Value Cards */}
        <div className="mt-14 grid grid-cols-1 gap-7 md:grid-cols-3">
          {VALUE_CARDS.map((card, index) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.38,
                  delay: index * 0.06,
                  ease: EASE_OUT,
                }}
                className="flex flex-col rounded-2xl border border-[#E5E7EB] bg-[#F8F9FA] p-7 shadow-card transition-[transform,box-shadow,border-color] duration-200 ease-re9-out hover:-translate-y-1 hover:border-[#C68B2C]/50 hover:shadow-card-hover sm:p-8"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#C68B2C]/15 text-[#C68B2C]">
                  <Icon className="h-6 w-6" />
                </div>

                <h3 className="mt-6 font-heading text-xl font-bold text-[#2B2B2B]">
                  {card.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#666666]">
                  {card.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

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

export function AboutSection() {
  return (
    <section id="nosotros" className="scroll-mt-20 bg-white py-20 sm:py-24">
      <div className="container mx-auto">
        {/* Official RE9 Brand Narrative */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-[#C68B2C]">
            Nosotros · RE9 Real Estate
          </span>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-[#2B2B2B] sm:text-4xl">
            Asesoría inmobiliaria cercana y transparente en Culiacán
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[#666666] sm:text-lg">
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
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex flex-col rounded-2xl border border-neutral-200 bg-[#F8F9FA] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#C68B2C]/50 hover:shadow-md"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#C68B2C]/15 text-[#C68B2C]">
                  <Icon className="h-6 w-6" />
                </div>

                <h3 className="mt-5 font-heading text-xl font-bold text-[#2B2B2B]">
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

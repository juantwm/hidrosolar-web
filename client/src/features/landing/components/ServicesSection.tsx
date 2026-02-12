import { motion } from "framer-motion";
import { Droplets, Flame, ArrowRight, Zap, Waves, ClipboardCheck } from "lucide-react";
import bombeoImg from "@/assets/bombeo-solar.jpg";
import termotanqueImg from "@/assets/termotanque-solar.jpg";

const services = [
  {
    icon: Droplets,
    title: "Bombeo Solar",
    description:
      "Sistemas de bombeo de agua alimentados por energía solar. Ideales para riego, abrevadero de ganado y abastecimiento en zonas sin acceso a la red eléctrica.",
    image: bombeoImg,
    features: [
      "Sin costos de combustible",
      "Mantenimiento mínimo",
      "Funcionamiento autónomo",
      "Escalable según necesidad",
    ],
  },
  {
    icon: Flame,
    title: "Termotanques Solares",
    description:
      "Calentadores de agua solares de alta eficiencia para uso industrial, hotelero y agropecuario. Reducción drástica del consumo de gas.",
    image: termotanqueImg,
    features: [
      "Hasta 70% ahorro en gas",
      "Tubos de vacío de alta eficiencia",
      "Agua caliente todo el año",
      "Instalación profesional",
    ],
  },
  {
    icon: Zap,
    title: "Sistemas Off-Grid",
    description:
      "Energía continua para zonas sin acceso a la red eléctrica. Ideal para cascos de estancia, puestos rurales y operaciones remotas.",
    image: null,
    features: [
      "Autonomía energética total",
      "Baterías de litio de larga vida",
      "Monitoreo remoto",
      "Diseño a medida",
    ],
  },
  {
    icon: Waves,
    title: "Climatización de Piscinas",
    description:
      "Sistemas solares para extender la temporada de uso de piscinas en clubes, hoteles y estancias. Confort sin costos excesivos.",
    image: null,
    features: [
      "Temporada extendida",
      "Bajo mantenimiento",
      "Compatible con piscinas existentes",
      "Ahorro vs. gas/eléctrico",
    ],
  },
  {
    icon: ClipboardCheck,
    title: "Mantenimiento y Asesoramiento",
    description:
      "Servicio técnico especializado y auditorías energéticas para optimizar el rendimiento de instalaciones solares existentes.",
    image: null,
    features: [
      "Auditorías energéticas",
      "Mantenimiento preventivo",
      "Optimización de rendimiento",
      "Soporte técnico continuo",
    ],
  },
];

const ServicesSection = () => {
  return (
    <section id="servicios" className="section-padding section-alt">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <p className="text-sm font-semibold uppercase tracking-widest text-secondary mb-2">
            Nuestros Servicios
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Soluciones a medida para cada necesidad
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="group rounded-2xl bg-card border border-border overflow-hidden card-hover"
            >
              {/* Image or Icon Header */}
              <div className="relative h-48 overflow-hidden">
                {s.image ? (
                  <img
                    src={s.image}
                    alt={s.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-primary/10 to-secondary/20 flex items-center justify-center">
                    <s.icon className="h-16 w-16 text-secondary/60" />
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent" />
                <div className="absolute bottom-4 left-4 flex items-center gap-2">
                  <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-secondary text-secondary-foreground">
                    <s.icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground">{s.title}</h3>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  {s.description}
                </p>
                <ul className="grid grid-cols-2 gap-2 mb-6">
                  {s.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-center gap-2 text-sm text-foreground"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-secondary shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href="#contacto"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-secondary hover:gap-3 transition-all"
                >
                  Solicitar información <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;

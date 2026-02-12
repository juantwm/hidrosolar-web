import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Shield, Lightbulb, TrendingUp, User } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const stats = [
  { value: 150, suffix: "+", label: "Proyectos Realizados" },
  { value: 60, suffix: "%", label: "Ahorro Promedio en Costos" },
  { value: 10, suffix: "+", label: "Años de Experiencia" },
];

const values = [
  {
    icon: Shield,
    title: "Confianza",
    desc: "Respaldamos cada proyecto con garantía y soporte técnico continuo.",
  },
  {
    icon: Lightbulb,
    title: "Innovación",
    desc: "Tecnología de última generación adaptada al campo argentino.",
  },
  {
    icon: TrendingUp,
    title: "Resultados",
    desc: "Retorno de inversión comprobado en cada instalación.",
  },
];

const successCases = [
  {
    name: "Estancia El Porvenir",
    result: "Ahorro del 60% en costos de diésel con Bombeo Solar.",
    location: "Santa Fe, Argentina",
  },
  {
    name: "Agrícola Los Álamos",
    result: "Riego continuo sin cortes de energía en zona rural.",
    location: "Córdoba, Argentina",
  },
  {
    name: "Industria Termal Andina",
    result: "Reducción del 45% en consumo de gas para agua caliente.",
    location: "Mendoza, Argentina",
  },
];

function Counter({ target, suffix }: { target: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 2000;
    const step = target / (duration / 16);
    const interval = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(interval);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(interval);
  }, [inView, target]);

  return (
    <span ref={ref} className="text-4xl md:text-5xl font-extrabold text-secondary">
      {count}
      {suffix}
    </span>
  );
}

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.5 },
  }),
};

const AboutSection = () => {
  return (
    <section id="nosotros" className="section-padding bg-background">
      <div className="container mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <p className="text-sm font-semibold uppercase tracking-widest text-secondary mb-2">
            Sobre Nosotros
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Ingeniería solar con{" "}
            <span className="gradient-text">propósito</span>
          </h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            En Hidrosolar SAS diseñamos, instalamos y mantenemos sistemas de
            energía solar para el sector agropecuario e industrial. Nuestro
            compromiso es brindar soluciones que generen valor real y
            sustentable.
          </p>
        </motion.div>

        {/* Values */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {values.map((v, i) => (
            <motion.div
              key={v.title}
              custom={i}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="flex flex-col items-center text-center p-8 rounded-xl bg-card border border-border card-hover"
            >
              <div className="flex items-center justify-center h-14 w-14 rounded-xl bg-secondary/10 mb-5">
                <v.icon className="h-7 w-7 text-secondary" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">{v.title}</h3>
              <p className="text-sm text-muted-foreground">{v.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Team Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <p className="text-sm font-semibold uppercase tracking-widest text-secondary mb-2">
            Nuestro Equipo
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Conocé a nuestro equipo
          </h2>
        </motion.div>

        {/* CEO Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-2xl bg-card border border-border p-8 md:p-10 mb-8 card-hover flex flex-col md:flex-row items-center gap-8"
        >
          <Avatar className="h-32 w-32 shrink-0 border-4 border-secondary/30">
            <AvatarFallback className="text-3xl font-bold bg-secondary/10 text-secondary">
              <User className="h-14 w-14" />
            </AvatarFallback>
          </Avatar>
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-bold text-foreground mb-1">Nombre del Director</h3>
            <p className="text-secondary font-semibold text-sm mb-3">Director General / CEO</p>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-2xl">
              Ingeniero con más de 15 años de experiencia en el sector energético y agroindustrial.
              Lidera Hidrosolar SAS con una visión enfocada en la innovación tecnológica y el
              desarrollo sustentable, llevando soluciones de energía solar a comunidades rurales
              y empresas de toda Argentina.
            </p>
          </div>
        </motion.div>

        {/* Team Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-20">
          {[
            { initials: "IP", name: "Nombre Apellido", role: "Ingeniería y Proyectos", desc: "Diseño técnico y gestión de proyectos de instalaciones solares." },
            { initials: "AC", name: "Nombre Apellido", role: "Atención al Cliente", desc: "Asesoramiento personalizado y seguimiento post-venta." },
            { initials: "IN", name: "Nombre Apellido", role: "Instalaciones", desc: "Ejecución en campo y puesta en marcha de sistemas solares." },
          ].map((member, i) => (
            <motion.div
              key={member.role}
              custom={i}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="rounded-xl bg-card border border-border p-6 text-center card-hover"
            >
              <Avatar className="h-20 w-20 mx-auto mb-4 border-2 border-secondary/20">
                <AvatarFallback className="text-lg font-bold bg-secondary/10 text-secondary">
                  {member.initials}
                </AvatarFallback>
              </Avatar>
              <h4 className="text-lg font-bold text-foreground mb-1">{member.name}</h4>
              <p className="text-secondary font-semibold text-xs mb-2">{member.role}</p>
              <p className="text-muted-foreground text-sm">{member.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-8 mb-20">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <Counter target={s.value} suffix={s.suffix} />
              <p className="mt-2 text-sm text-muted-foreground font-medium">
                {s.label}
              </p>
            </div>
          ))}
        </div>

        {/* Success Cases */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <p className="text-sm font-semibold uppercase tracking-widest text-secondary mb-2">
            Casos de Éxito
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Resultados que hablan
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {successCases.map((c, i) => (
            <motion.div
              key={c.name}
              custom={i}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="rounded-xl bg-card border border-border p-6 card-hover"
            >
              <h4 className="text-lg font-bold text-foreground mb-2">{c.name}</h4>
              <p className="text-muted-foreground text-sm leading-relaxed mb-3">
                {c.result}
              </p>
              <p className="text-xs text-muted-foreground/70 font-medium">
                📍 {c.location}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

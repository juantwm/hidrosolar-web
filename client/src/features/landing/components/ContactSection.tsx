import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const ContactSection = () => {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    // Simulate submission
    setTimeout(() => {
      setLoading(false);
      toast({
        title: "¡Mensaje enviado!",
        description: "Nos pondremos en contacto a la brevedad.",
      });
      (e.target as HTMLFormElement).reset();
    }, 1000);
  };

  return (
    <section id="contacto" className="section-padding bg-background">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <p className="text-sm font-semibold uppercase tracking-widest text-secondary mb-2">
            Contacto
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Hablemos sobre su proyecto
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-xl font-bold text-foreground mb-4">
                Información de contacto
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Estamos listos para asesorarlo en su próximo proyecto de energía
                solar. Contáctenos y un especialista lo atenderá.
              </p>
            </div>

            <div className="space-y-4">
              {[
                { icon: Phone, text: "+54 11 1234-5678" },
                { icon: Mail, text: "contacto@hidrosolar.com.ar" },
                { icon: MapPin, text: "Buenos Aires, Argentina" },
              ].map((item) => (
                <div key={item.text} className="flex items-center gap-4">
                  <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-secondary/10">
                    <item.icon className="h-5 w-5 text-secondary" />
                  </div>
                  <span className="text-foreground">{item.text}</span>
                </div>
              ))}
            </div>

            {/* Map placeholder */}
            <div className="rounded-xl bg-muted h-48 flex items-center justify-center border border-border">
              <span className="text-muted-foreground text-sm">
                📍 Mapa de ubicación
              </span>
            </div>
          </motion.div>

          {/* Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-card rounded-2xl border border-border p-8 space-y-5"
          >
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">
                Nombre *
              </label>
              <input
                required
                name="name"
                className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-secondary/40 transition"
                placeholder="Su nombre completo"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">
                Empresa
              </label>
              <input
                name="company"
                className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-secondary/40 transition"
                placeholder="Nombre de su empresa (opcional)"
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">
                  Teléfono *
                </label>
                <input
                  required
                  name="phone"
                  type="tel"
                  className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-secondary/40 transition"
                  placeholder="+54 11..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">
                  Email *
                </label>
                <input
                  required
                  name="email"
                  type="email"
                  className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-secondary/40 transition"
                  placeholder="email@ejemplo.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">
                Mensaje *
              </label>
              <textarea
                required
                name="message"
                rows={4}
                className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-secondary/40 transition resize-none"
                placeholder="Cuéntenos sobre su proyecto..."
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-secondary px-6 py-3.5 text-sm font-semibold text-secondary-foreground hover:brightness-110 transition disabled:opacity-60"
            >
              <Send className="h-4 w-4" />
              {loading ? "Enviando..." : "Enviar Mensaje"}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;

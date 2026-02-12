import { Sun } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <Sun className="h-6 w-6 text-accent" />
            <span className="text-lg font-bold">
              Hidrosolar <span className="font-light">SAS</span>
            </span>
          </div>

          <nav className="flex gap-6 text-sm text-primary-foreground/75">
            <a href="#inicio" className="hover:text-primary-foreground transition-colors">Inicio</a>
            <a href="#nosotros" className="hover:text-primary-foreground transition-colors">Nosotros</a>
            <a href="#servicios" className="hover:text-primary-foreground transition-colors">Servicios</a>
            <a href="#contacto" className="hover:text-primary-foreground transition-colors">Contacto</a>
          </nav>
        </div>

        <div className="mt-8 pt-8 border-t border-primary-foreground/15 text-center text-sm text-primary-foreground/60">
          © {new Date().getFullYear()} Hidrosolar SAS. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
};

export default Footer;

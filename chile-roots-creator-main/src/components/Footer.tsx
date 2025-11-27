import { MapPin, Mail, Phone } from "lucide-react";
import logo from "@/assets/logo-kinicih.jpg";

export const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground py-12 px-4">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src={logo} alt="K'INICIH Habaneros" className="h-12 w-12 rounded-full" />
              <div>
                <h3 className="font-bold text-xl">K'INICIH Habaneros</h3>
                <p className="text-sm text-primary-foreground/80">Desde la Selva Lacandona</p>
              </div>
            </div>
            <p className="text-primary-foreground/80 text-sm leading-relaxed">
              Produciendo las mejores salsas artesanales de chile habanero con ingredientes frescos 
              de la región y respeto por nuestras tradiciones.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4">Contacto</h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-2">
                <MapPin className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                <span className="text-primary-foreground/80">
                  Región Lacandona, Chiapas, México
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-5 h-5 text-accent flex-shrink-0" />
                <span className="text-primary-foreground/80">
                  contacto@kinicihhabaneros.com
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-5 h-5 text-accent flex-shrink-0" />
                <span className="text-primary-foreground/80">
                  +52 (961) 123-4567
                </span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4">Sobre Este Proyecto</h4>
            <p className="text-primary-foreground/80 text-sm leading-relaxed mb-3">
              Proyecto académico desarrollado por estudiantes del Grupo 3°C como parte de un 
              programa de emprendimiento social y valoración cultural.
            </p>
            <p className="text-primary-foreground/80 text-sm italic">
              "El verdadero sabor del habanero, desde el corazón de la selva"
            </p>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-8 text-center">
          <p className="text-sm text-primary-foreground/70">
            © 2024 K'INICIH Habaneros. Proyecto Académico - Todos los derechos reservados.
          </p>
          <p className="text-xs text-primary-foreground/60 mt-2">
            Grupo 3°C | Región Lacandona, Chiapas
          </p>
        </div>
      </div>
    </footer>
  );
};

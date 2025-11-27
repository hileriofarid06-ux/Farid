import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo-kinicih.jpg";

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-primary/95 backdrop-blur-sm border-b border-border shadow-lg">
      <nav className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src={logo} alt="K'INICIH Habaneros" className="h-12 w-12 rounded-full shadow-md" />
            <div>
              <h1 className="text-xl font-bold text-primary-foreground">K'INICIH</h1>
              <p className="text-xs text-primary-foreground/80">Habaneros</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            <button onClick={() => scrollToSection("inicio")} className="text-primary-foreground hover:text-primary-foreground/80 transition-colors">
              Inicio
            </button>
            <button onClick={() => scrollToSection("empresa")} className="text-primary-foreground hover:text-primary-foreground/80 transition-colors">
              Empresa
            </button>
            <button onClick={() => scrollToSection("region")} className="text-primary-foreground hover:text-primary-foreground/80 transition-colors">
              Región
            </button>
            <button onClick={() => scrollToSection("productos")} className="text-primary-foreground hover:text-primary-foreground/80 transition-colors">
              Productos
            </button>
            <button onClick={() => scrollToSection("gastronomia")} className="text-primary-foreground hover:text-primary-foreground/80 transition-colors">
              Gastronomía
            </button>
            <button onClick={() => scrollToSection("equipo")} className="text-primary-foreground hover:text-primary-foreground/80 transition-colors">
              Equipo
            </button>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden text-primary-foreground"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-3 border-t border-primary-foreground/20 pt-4">
            <button onClick={() => scrollToSection("inicio")} className="block w-full text-left text-primary-foreground hover:text-primary-foreground/80 transition-colors py-2">
              Inicio
            </button>
            <button onClick={() => scrollToSection("empresa")} className="block w-full text-left text-primary-foreground hover:text-primary-foreground/80 transition-colors py-2">
              Empresa
            </button>
            <button onClick={() => scrollToSection("region")} className="block w-full text-left text-primary-foreground hover:text-primary-foreground/80 transition-colors py-2">
              Región
            </button>
            <button onClick={() => scrollToSection("productos")} className="block w-full text-left text-primary-foreground hover:text-primary-foreground/80 transition-colors py-2">
              Productos
            </button>
            <button onClick={() => scrollToSection("gastronomia")} className="block w-full text-left text-primary-foreground hover:text-primary-foreground/80 transition-colors py-2">
              Gastronomía
            </button>
            <button onClick={() => scrollToSection("equipo")} className="block w-full text-left text-primary-foreground hover:text-primary-foreground/80 transition-colors py-2">
              Equipo
            </button>
          </div>
        )}
      </nav>
    </header>
  );
};

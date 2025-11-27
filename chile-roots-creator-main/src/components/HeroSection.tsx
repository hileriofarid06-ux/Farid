import { ChevronDown } from "lucide-react";
import logo from "@/assets/logo-kinicih.jpg";

export const HeroSection = () => {
  const scrollToNext = () => {
    const element = document.getElementById("empresa");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="inicio" className="min-h-screen flex items-center justify-center relative pt-20 px-4" style={{ background: "var(--hero-gradient)" }}>
      <div className="container mx-auto text-center">
        <div className="mb-8 inline-block">
          <img src={logo} alt="K'INICIH Habaneros" className="w-48 h-48 mx-auto rounded-full shadow-2xl border-4 border-primary-foreground/30 hover:scale-105 transition-transform duration-300" />
        </div>
        <h1 className="text-5xl md:text-7xl font-bold text-primary-foreground mb-4 animate-fade-in">
          K'INICIH Habaneros
        </h1>
        <p className="text-xl md:text-2xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
          El sabor auténtico de la Selva Lacandona en cada gota
        </p>
        <div className="flex flex-wrap gap-4 justify-center mb-12">
          <div className="bg-primary-foreground/10 backdrop-blur-sm px-6 py-3 rounded-full border border-primary-foreground/20">
            <p className="text-primary-foreground font-semibold">🌶️ Chile Habanero Premium</p>
          </div>
          <div className="bg-primary-foreground/10 backdrop-blur-sm px-6 py-3 rounded-full border border-primary-foreground/20">
            <p className="text-primary-foreground font-semibold">🥭 Salsas Artesanales</p>
          </div>
          <div className="bg-primary-foreground/10 backdrop-blur-sm px-6 py-3 rounded-full border border-primary-foreground/20">
            <p className="text-primary-foreground font-semibold">🌿 100% Natural</p>
          </div>
        </div>
      </div>
      <button 
        onClick={scrollToNext}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-primary-foreground hover:scale-110 transition-transform"
        aria-label="Scroll to next section"
      >
        <ChevronDown className="w-10 h-10" />
      </button>
    </section>
  );
};

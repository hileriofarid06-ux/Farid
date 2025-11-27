import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { CompanySection } from "@/components/CompanySection";
import { RegionSection } from "@/components/RegionSection";
import { ProductsSection } from "@/components/ProductsSection";
import { GastronomySection } from "@/components/GastronomySection";
import { TeamSection } from "@/components/TeamSection";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <CompanySection />
        <RegionSection />
        <ProductsSection />
        <GastronomySection />
        <TeamSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;

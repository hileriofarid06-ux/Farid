import { Target, Eye, Award } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const CompanySection = () => {
  return (
    <section id="empresa" className="py-20 px-4 bg-background">
      <div className="container mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-foreground">
          Nuestra Empresa
        </h2>
        <p className="text-center text-xl text-muted-foreground mb-12 max-w-3xl mx-auto">
          Comprometidos con la excelencia y la tradición chiapaneca
        </p>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <Card className="hover:shadow-xl transition-all duration-300 hover:-translate-y-1" style={{ background: "var(--card-gradient)" }}>
            <CardHeader>
              <Target className="w-12 h-12 text-accent mb-4" />
              <CardTitle className="text-2xl">Misión</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-card-foreground/80 leading-relaxed">
                Producir salsas artesanales de chile habanero de la más alta calidad, preservando las tradiciones culinarias de la región Lacandona y promoviendo el desarrollo sustentable de nuestras comunidades.
              </p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-xl transition-all duration-300 hover:-translate-y-1" style={{ background: "var(--card-gradient)" }}>
            <CardHeader>
              <Eye className="w-12 h-12 text-accent mb-4" />
              <CardTitle className="text-2xl">Visión</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-card-foreground/80 leading-relaxed">
                Ser la marca líder en salsas artesanales de chile habanero en México, reconocida por nuestra autenticidad, calidad superior y compromiso con las comunidades indígenas de Chiapas.
              </p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-xl transition-all duration-300 hover:-translate-y-1" style={{ background: "var(--card-gradient)" }}>
            <CardHeader>
              <Award className="w-12 h-12 text-accent mb-4" />
              <CardTitle className="text-2xl">Valores</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="text-card-foreground/80 leading-relaxed space-y-2">
                <li>✓ Autenticidad cultural</li>
                <li>✓ Calidad premium</li>
                <li>✓ Sustentabilidad</li>
                <li>✓ Respeto a las tradiciones</li>
                <li>✓ Desarrollo comunitario</li>
              </ul>
            </CardContent>
          </Card>
        </div>

        <div className="text-center max-w-4xl mx-auto bg-card p-8 rounded-xl shadow-lg border border-border">
          <h3 className="text-2xl font-bold mb-4 text-card-foreground">Nuestro Eslogan</h3>
          <p className="text-3xl md:text-4xl font-bold text-accent italic">
            "El verdadero sabor del habanero, desde el corazón de la selva"
          </p>
        </div>
      </div>
    </section>
  );
};

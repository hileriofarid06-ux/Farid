import { GraduationCap, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const teamMembers = [
  "Barrios Morales Axel",
  "Peláez Fariz Iker Jamil",
  "Sánchez Marroquín Kevin Santiago",
  "Ortiz Arévalo Leonardo",
  "Reyes Domínguez Jorge Emiliano",
  "Farrera Solórzano Angel Sinecio",
  "Márquez Velasco Yara Haromi",
  "Gómez Pérez José Damián",
  "Gomez Clemente Jose Luis",
  "Hilero Alabat Farid",
  "Mendez Ceja Roxana Carolina",
];

export const TeamSection = () => {
  return (
    <section id="equipo" className="py-20 px-4" style={{ background: "var(--hero-gradient)" }}>
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <div className="bg-primary-foreground/20 p-4 rounded-full">
              <GraduationCap className="w-16 h-16 text-primary-foreground" />
            </div>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-primary-foreground">
            Nuestro Equipo
          </h2>
          <div className="flex items-center justify-center gap-3 mb-4">
            <Users className="w-6 h-6 text-primary-foreground/90" />
            <p className="text-2xl font-semibold text-primary-foreground/90">
              Grupo 3°C
            </p>
          </div>
          <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto">
            El equipo de estudiantes detrás de K'INICIH Habaneros
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {teamMembers.map((member, index) => (
            <Card 
              key={index} 
              className="bg-card/95 backdrop-blur-sm hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 hover:scale-105"
            >
              <CardContent className="pt-6">
                <div className="text-center">
                  <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-primary">
                    <span className="text-2xl font-bold text-primary">
                      {member.split(" ")[0].charAt(0)}{member.split(" ")[member.split(" ").length - 1].charAt(0)}
                    </span>
                  </div>
                  <h3 className="font-semibold text-lg text-card-foreground leading-tight">
                    {member}
                  </h3>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="bg-card/95 backdrop-blur-sm p-8 text-center max-w-3xl mx-auto">
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-card-foreground">Proyecto Académico</h3>
            <p className="text-card-foreground/80 leading-relaxed">
              Este proyecto fue desarrollado como parte de nuestro programa educativo, con el objetivo de 
              promover el emprendimiento social, la valoración de las culturas indígenas de Chiapas y el 
              desarrollo sustentable de productos regionales. 
            </p>
            <p className="text-card-foreground/80 leading-relaxed">
              A través de K'INICIH Habaneros, buscamos resaltar la riqueza cultural y gastronómica de la 
              región Lacandona, mientras aprendemos sobre administración de empresas, marketing y producción sustentable.
            </p>
          </div>
        </Card>
      </div>
    </section>
  );
};

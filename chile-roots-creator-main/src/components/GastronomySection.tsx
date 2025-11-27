import { UtensilsCrossed, Flame } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import quesoOcosingo from "@/assets/queso-ocosingo.jpg";
import tamalFrijol from "@/assets/tamal-frijol.jpg";

export const GastronomySection = () => {
  return (
    <section id="gastronomia" className="py-20 px-4 bg-background">
      <div className="container mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-foreground">
          Gastronomía Regional
        </h2>
        <p className="text-center text-xl text-muted-foreground mb-12 max-w-3xl mx-auto">
          Los sabores auténticos de cada municipio de la Selva Lacandona
        </p>

        {/* Comida por Municipio */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <Card className="hover:shadow-2xl transition-all duration-300">
            <CardHeader>
              <UtensilsCrossed className="w-10 h-10 text-accent mb-3" />
              <CardTitle className="text-xl">Ocosingo</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="mb-4">
                <img 
                  src={quesoOcosingo} 
                  alt="Queso Relleno de Ocosingo" 
                  className="rounded-lg w-full h-48 object-cover mb-3"
                />
              </div>
              <h4 className="font-bold text-card-foreground">Queso Relleno de Ocosingo</h4>
              <p className="text-sm text-card-foreground/80 leading-relaxed">
                Platillo emblemático elaborado con queso bola (Ocosingo) relleno de carne de cerdo con salsa de chile ancho, alcaparras y pasas. Acompañado de arroz.
              </p>
              <h4 className="font-bold text-card-foreground mt-3">Otros platillos:</h4>
              <ul className="text-sm text-card-foreground/70 space-y-1">
                <li>• Cochito horneado</li>
                <li>• Queso de bola (famoso a nivel nacional)</li>
                <li>• Sopa de pan con nanche</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="hover:shadow-2xl transition-all duration-300">
            <CardHeader>
              <UtensilsCrossed className="w-10 h-10 text-accent mb-3" />
              <CardTitle className="text-xl">Las Margaritas</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <h4 className="font-bold text-card-foreground">Platillos Típicos</h4>
              <ul className="text-sm text-card-foreground/80 space-y-2">
                <li>• <strong>Tamal de chipilín:</strong> Tamal verde con hierba aromática local</li>
                <li>• <strong>Chanfaina:</strong> Guiso de vísceras de res con especias</li>
                <li>• <strong>Atole agrio:</strong> Bebida fermentada de maíz</li>
                <li>• <strong>Sopa de pan:</strong> Con jitomate y hierbas de olor</li>
                <li>• <strong>Butifarra:</strong> Embutido de origen español adaptado localmente</li>
              </ul>
              <p className="text-xs text-muted-foreground italic mt-3">
                La gastronomía de Las Margaritas refleja la fusión entre las tradiciones tojolabal y la influencia colonial española.
              </p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-2xl transition-all duration-300">
            <CardHeader>
              <UtensilsCrossed className="w-10 h-10 text-accent mb-3" />
              <CardTitle className="text-xl">Marqués de Comillas</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <h4 className="font-bold text-card-foreground">Platillos Típicos</h4>
              <ul className="text-sm text-card-foreground/80 space-y-2">
                <li>• <strong>Pescado de río:</strong> Mojarra y róbalo asados o en caldo</li>
                <li>• <strong>Armadillo en mole:</strong> Tradicional de la selva</li>
                <li>• <strong>Tepescuintle asado:</strong> Roedor de monte muy apreciado</li>
                <li>• <strong>Caldo de chipilín:</strong> Sopa con hierba regional</li>
                <li>• <strong>Cacao tradicional:</strong> Bebida ceremonial maya</li>
              </ul>
              <p className="text-xs text-muted-foreground italic mt-3">
                Como municipio fronterizo y selvático, su gastronomía incluye productos del río Usumacinta y animales de monte.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Platillo para Degustación: Tamal de Frijol */}
        <div className="bg-gradient-to-br from-accent/10 to-primary/10 p-8 rounded-xl shadow-xl border-2 border-accent/20">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <img 
                src={tamalFrijol} 
                alt="Tamal de Frijol" 
                className="rounded-xl shadow-2xl w-full h-[400px] object-cover"
              />
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-3 mb-4">
                <Flame className="w-10 h-10 text-accent" />
                <h3 className="text-3xl font-bold text-foreground">Tamal de Frijol (Pitaul)</h3>
              </div>
              <p className="text-foreground/80 leading-relaxed">
                Platillo tradicional de Chiapas, especialmente popular en la región Lacandona. También conocido como "tamal de petagul" o "tamal toropinto", este delicioso tamal se elabora con frijol tierno y tiene un sabor único.
              </p>
              
              <div className="bg-card p-6 rounded-lg mt-6">
                <h4 className="font-bold text-lg mb-3 text-card-foreground">Receta Tradicional</h4>
                
                <div className="mb-4">
                  <p className="font-semibold text-card-foreground mb-2">Ingredientes:</p>
                  <ul className="text-sm text-card-foreground/80 space-y-1 ml-4">
                    <li>• 1 kg de masa de maíz nixtamalizado</li>
                    <li>• 400 g de frijol rojo tierno (pitaul)</li>
                    <li>• 500 g de manteca de cerdo</li>
                    <li>• 1 manojo de cilantro fresco</li>
                    <li>• 2 chiles de árbol</li>
                    <li>• Sal al gusto</li>
                    <li>• Hojas de plátano para envolver</li>
                  </ul>
                </div>

                <div>
                  <p className="font-semibold text-card-foreground mb-2">Preparación:</p>
                  <ol className="text-sm text-card-foreground/80 space-y-2 ml-4">
                    <li>1. Cocer ligeramente los frijoles tiernos sin que se deshagan</li>
                    <li>2. Batir la manteca hasta punto de cordón (esponjosa)</li>
                    <li>3. Mezclar la masa con la manteca batida y sal</li>
                    <li>4. Picar finamente el cilantro y el chile</li>
                    <li>5. Incorporar frijoles, cilantro y chile a la masa</li>
                    <li>6. Preparar las hojas de plátano (limpiar y pasar por fuego)</li>
                    <li>7. Colocar porciones de masa en las hojas y envolver</li>
                    <li>8. Cocer al vapor durante 1 hora aproximadamente</li>
                    <li>9. Servir calientes, idealmente con salsa de habanero</li>
                  </ol>
                </div>

                <div className="bg-accent/10 p-3 rounded-lg mt-4">
                  <p className="text-sm text-card-foreground/80">
                    <strong>Tiempo de preparación:</strong> 1 hora | <strong>Rendimiento:</strong> 15-20 tamales
                  </p>
                </div>
              </div>

              <div className="bg-primary/10 p-4 rounded-lg mt-4">
                <p className="text-sm text-foreground/80">
                  <strong>💡 Tip K'INICIH:</strong> Los tamales de frijol son el complemento perfecto para degustar nuestras salsas de habanero. El contraste entre el sabor suave del frijol y el picor intenso del habanero crea una experiencia gastronómica única.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

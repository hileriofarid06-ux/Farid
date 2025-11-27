import { Flame, Award, Leaf, Sprout, Clock, HeartPulse, DollarSign } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import salsaMango from "@/assets/salsa-mango.jpg";
import salsaVerde from "@/assets/salsa-verde.jpg";
import habaneroHero from "@/assets/habanero-hero.jpg";
import chileHabaneroPlanta from "@/assets/chile-habanero-planta.jpg";
import chilesRegion from "@/assets/chiles-region.jpg";

export const ProductsSection = () => {
  return (
    <section id="productos" className="py-20 px-4 bg-background">
      <div className="container mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-foreground">
          Nuestros Productos
        </h2>
        <p className="text-center text-xl text-muted-foreground mb-12 max-w-3xl mx-auto">
          Salsas artesanales elaboradas con chile habanero premium de la Selva Lacandona
        </p>

        {/* Chile Habanero Info */}
        <div className="mb-16 relative">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <img 
                src={habaneroHero} 
                alt="Chile Habanero" 
                className="rounded-xl shadow-2xl w-full h-[400px] object-cover"
              />
            </div>
            <div className="space-y-6">
              <div>
                <h3 className="text-3xl font-bold mb-4 text-foreground flex items-center gap-3">
                  <Flame className="w-8 h-8 text-accent" />
                  Chile Habanero
                </h3>
                <p className="text-foreground/80 leading-relaxed mb-4">
                  El chile habanero (<em>Capsicum chinense</em>) es uno de los chiles más picantes del mundo, 
                  con un nivel de 100,000 a 350,000 unidades Scoville.
                </p>
              </div>

              <Card className="bg-accent/10 border-accent/20">
                <CardHeader>
                  <CardTitle className="text-xl">Tipos de Chile en México</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-card-foreground/80">
                    <li><strong>• Habanero:</strong> Extremadamente picante, frutal (nuestro ingrediente)</li>
                    <li><strong>• Jalapeño:</strong> Medianamente picante, versátil</li>
                    <li><strong>• Serrano:</strong> Picante, ideal para salsas frescas</li>
                    <li><strong>• Poblano:</strong> Suave, perfecto para rellenos</li>
                    <li><strong>• Chile de Árbol:</strong> Muy picante, sabor intenso</li>
                    <li><strong>• Chipotle:</strong> Jalapeño ahumado, sabor profundo</li>
                  </ul>
                </CardContent>
              </Card>

              <div className="bg-primary/10 p-4 rounded-lg border-l-4 border-primary">
                <p className="text-foreground/80">
                  <strong>¿Por qué elegimos el habanero?</strong> Su intensidad única y sabor frutal lo hacen 
                  perfecto para crear salsas complejas y memorables. Cultivado en la región Lacandona, 
                  nuestro habanero tiene características especiales gracias al clima tropical.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Products */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <Card className="hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 overflow-hidden group">
            <div className="relative h-64 overflow-hidden">
              <img 
                src={salsaMango} 
                alt="Salsa de Mango con Habanero" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute bottom-4 left-4 right-4">
                <h3 className="text-2xl font-bold text-white mb-2">Salsa de Mango con Habanero</h3>
                <div className="flex gap-2">
                  <span className="bg-accent text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
                    <Flame className="w-4 h-4" />
                    Picante Medio-Alto
                  </span>
                </div>
              </div>
            </div>
            <CardContent className="pt-6">
              <div className="space-y-4">
                <p className="text-card-foreground/80 leading-relaxed">
                  Una fusión perfecta entre la dulzura tropical del mango maduro y el intenso picor del chile habanero. 
                  Ideal para mariscos, pollo asado, tacos y como dip.
                </p>
                <div>
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
                    <Leaf className="w-5 h-5 text-primary" />
                    Ingredientes Principales:
                  </h4>
                  <ul className="text-sm text-card-foreground/70 space-y-1 ml-7">
                    <li>• Mango Manila orgánico</li>
                    <li>• Chile habanero naranja</li>
                    <li>• Vinagre de manzana</li>
                    <li>• Cebolla blanca</li>
                    <li>• Especias secretas</li>
                  </ul>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Award className="w-5 h-5 text-accent" />
                  <span className="font-semibold text-card-foreground">100% Natural • Sin Conservadores</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 overflow-hidden group">
            <div className="relative h-64 overflow-hidden">
              <img 
                src={salsaVerde} 
                alt="Salsa Verde Cremosa con Habanero" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute bottom-4 left-4 right-4">
                <h3 className="text-2xl font-bold text-white mb-2">Salsa Verde Cremosa con Habanero</h3>
                <div className="flex gap-2">
                  <span className="bg-accent text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
                    <Flame className="w-4 h-4" />
                    Picante Alto
                  </span>
                </div>
              </div>
            </div>
            <CardContent className="pt-6">
              <div className="space-y-4">
                <p className="text-card-foreground/80 leading-relaxed">
                  Nuestra salsa verde cremosa combina el sabor ácido del tomatillo con el picor explosivo del habanero verde. 
                  Perfecta para enchiladas, chilaquiles, tacos y carnes a la parrilla.
                </p>
                <div>
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
                    <Leaf className="w-5 h-5 text-primary" />
                    Ingredientes Principales:
                  </h4>
                  <ul className="text-sm text-card-foreground/70 space-y-1 ml-7">
                    <li>• Tomatillo verde fresco</li>
                    <li>• Chile habanero verde</li>
                    <li>• Cilantro de la región</li>
                    <li>• Aguacate</li>
                    <li>• Ajo y especias</li>
                  </ul>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Award className="w-5 h-5 text-accent" />
                  <span className="font-semibold text-card-foreground">100% Natural • Sin Conservadores</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Costos del Producto */}
        <div className="mb-16 bg-gradient-to-br from-primary/10 to-accent/10 p-8 rounded-xl shadow-xl border-2 border-accent/20">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center justify-center gap-3 mb-6">
              <DollarSign className="w-10 h-10 text-accent" />
              <h3 className="text-3xl font-bold text-foreground">Precios Accesibles</h3>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="bg-card p-6 rounded-lg shadow-md">
                <h4 className="font-bold text-xl mb-3 text-card-foreground">Salsa de Mango con Habanero</h4>
                <div className="space-y-2 text-card-foreground/80">
                  <p className="flex justify-between"><span>Costo de elaboración:</span> <span className="font-semibold">$45 MXN</span></p>
                  <p className="flex justify-between"><span>Precio de venta:</span> <span className="font-bold text-accent text-lg">$85 MXN</span></p>
                  <p className="text-sm text-muted-foreground italic">Botella de 250ml</p>
                </div>
              </div>

              <div className="bg-card p-6 rounded-lg shadow-md">
                <h4 className="font-bold text-xl mb-3 text-card-foreground">Salsa Verde Cremosa con Habanero</h4>
                <div className="space-y-2 text-card-foreground/80">
                  <p className="flex justify-between"><span>Costo de elaboración:</span> <span className="font-semibold">$42 MXN</span></p>
                  <p className="flex justify-between"><span>Precio de venta:</span> <span className="font-bold text-accent text-lg">$80 MXN</span></p>
                  <p className="text-sm text-muted-foreground italic">Botella de 250ml</p>
                </div>
              </div>
            </div>

            <div className="bg-card/80 p-5 rounded-lg">
              <h4 className="font-semibold text-card-foreground mb-3">Desglose de Costos:</h4>
              <ul className="text-sm text-card-foreground/80 space-y-2 ml-4">
                <li>• <strong>Ingredientes frescos locales:</strong> Chiles, frutas, verduras y especias de productores regionales</li>
                <li>• <strong>Proceso artesanal:</strong> Lavado, cocción lenta, molido manual y envasado</li>
                <li>• <strong>Envase y etiquetado:</strong> Botellas de vidrio reutilizables y etiquetas impresas localmente</li>
                <li>• <strong>Control de calidad:</strong> Cada lote es probado y certificado</li>
              </ul>
              <p className="text-xs text-muted-foreground italic mt-3">
                * Elaboración 100% artesanal sin uso de maquinaria industrial, conservando métodos tradicionales de la región
              </p>
            </div>
          </div>
        </div>

        {/* Chiles de la Región */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-center mb-8 text-foreground">Chiles de la Región Lacandona</h3>
          
          <div className="mb-8">
            <img 
              src={chilesRegion} 
              alt="Variedades de chiles de Chiapas" 
              className="rounded-xl shadow-2xl w-full h-[400px] object-cover mb-6"
            />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="hover:shadow-xl transition-all duration-300">
              <CardHeader>
                <Flame className="w-10 h-10 text-orange-500 mb-3" />
                <CardTitle className="text-xl">Chile Habanero</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-card-foreground/80">
                  El protagonista de nuestras salsas. De origen yucateco, prospera en el clima tropical de la Selva Lacandona.
                </p>
                <div className="text-sm text-card-foreground/70 space-y-1">
                  <p><strong>Picor:</strong> 100,000-350,000 Scoville</p>
                  <p><strong>Colores:</strong> Naranja, rojo, verde</p>
                  <p><strong>Características:</strong> Sabor frutal intenso y picante extremo</p>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-xl transition-all duration-300">
              <CardHeader>
                <Flame className="w-10 h-10 text-red-600 mb-3" />
                <CardTitle className="text-xl">Chile de Simojovel</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-card-foreground/80">
                  Variedad endémica de la región de Simojovel, Chiapas. Chile pequeño pero muy picante y aromático.
                </p>
                <div className="text-sm text-card-foreground/70 space-y-1">
                  <p><strong>Picor:</strong> 30,000-50,000 Scoville</p>
                  <p><strong>Colores:</strong> Rojo brillante cuando madura</p>
                  <p><strong>Características:</strong> Picante concentrado, usado seco o fresco</p>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-xl transition-all duration-300">
              <CardHeader>
                <Flame className="w-10 h-10 text-red-500 mb-3" />
                <CardTitle className="text-xl">Chile Pico de Paloma</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-card-foreground/80">
                  Chile silvestre pequeño, llamado así por su forma similar al pico de un ave. Muy apreciado localmente.
                </p>
                <div className="text-sm text-card-foreground/70 space-y-1">
                  <p><strong>Picor:</strong> 50,000-100,000 Scoville</p>
                  <p><strong>Colores:</strong> Verde y rojo al madurar</p>
                  <p><strong>Características:</strong> Silvestre, sabor intenso y picante agudo</p>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-xl transition-all duration-300">
              <CardHeader>
                <Flame className="w-10 h-10 text-green-600 mb-3" />
                <CardTitle className="text-xl">Chile Bola</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-card-foreground/80">
                  Chile de forma redonda característico de Chiapas. Sabor único y versatilidad en cocina tradicional.
                </p>
                <div className="text-sm text-card-foreground/70 space-y-1">
                  <p><strong>Picor:</strong> 10,000-25,000 Scoville</p>
                  <p><strong>Colores:</strong> Verde oscuro y rojo</p>
                  <p><strong>Características:</strong> Carnoso, ideal para rellenos y salsas cocidas</p>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-xl transition-all duration-300">
              <CardHeader>
                <Flame className="w-10 h-10 text-yellow-600 mb-3" />
                <CardTitle className="text-xl">Chile Chiltepe</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-card-foreground/80">
                  Chile silvestre ancestral maya, considerado el padre de muchas variedades cultivadas actuales.
                </p>
                <div className="text-sm text-card-foreground/70 space-y-1">
                  <p><strong>Picor:</strong> 50,000-100,000 Scoville</p>
                  <p><strong>Colores:</strong> Verde, amarillo y rojo</p>
                  <p><strong>Características:</strong> Muy aromático, crece silvestre en la selva</p>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-xl transition-all duration-300">
              <CardHeader>
                <Flame className="w-10 h-10 text-amber-600 mb-3" />
                <CardTitle className="text-xl">Chile Costeño</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-card-foreground/80">
                  Chile alargado y delgado, muy usado en la región en salsas y adobos tradicionales.
                </p>
                <div className="text-sm text-card-foreground/70 space-y-1">
                  <p><strong>Picor:</strong> 15,000-30,000 Scoville</p>
                  <p><strong>Colores:</strong> Rojo intenso al secarse</p>
                  <p><strong>Características:</strong> Sabor ahumado natural, excelente para salsas</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Cultivo del Habanero */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-center mb-8 text-foreground">Cultivo del Chile Habanero</h3>
          
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <img 
              src={chileHabaneroPlanta} 
              alt="Planta de chile habanero" 
              className="rounded-xl shadow-2xl w-full h-[400px] object-cover"
            />
            
            <div className="space-y-6">
              <Card className="bg-accent/10">
                <CardHeader>
                  <Sprout className="w-10 h-10 text-accent mb-3" />
                  <CardTitle>Obtención de Semillas</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-card-foreground/80 text-sm leading-relaxed">
                    Las semillas se extraen de los chiles más sanos y maduros. Se lavan, se secan al sol durante 3-5 días y se almacenan en un lugar fresco y seco. Las semillas viables conservan su poder germinativo por 2-3 años.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-primary/10">
                <CardHeader>
                  <Clock className="w-10 h-10 text-primary mb-3" />
                  <CardTitle>Ciclo de Cultivo</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="text-sm text-card-foreground/80 space-y-2">
                    <li>• <strong>Germinación:</strong> 7-14 días en semillero</li>
                    <li>• <strong>Trasplante:</strong> A los 45-60 días</li>
                    <li>• <strong>Floración:</strong> 60-80 días después del trasplante</li>
                    <li>• <strong>Primera cosecha:</strong> 90-120 días post-trasplante</li>
                    <li>• <strong>Ciclo productivo:</strong> 6-8 meses de cosecha continua</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <Card className="hover:shadow-xl transition-all duration-300">
              <CardHeader>
                <Leaf className="w-10 h-10 text-green-600 mb-3" />
                <CardTitle>Condiciones de Cultivo</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-2 text-card-foreground">Clima Ideal:</h4>
                  <ul className="text-sm text-card-foreground/80 space-y-1 ml-4">
                    <li>• Temperatura: 20-30°C (óptimo 25°C)</li>
                    <li>• Humedad relativa: 60-80%</li>
                    <li>• Luz solar: 6-8 horas directas al día</li>
                    <li>• Precipitación: 600-1,200 mm anuales</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-2 text-card-foreground">Suelo:</h4>
                  <ul className="text-sm text-card-foreground/80 space-y-1 ml-4">
                    <li>• pH: 6.0-6.8 (ligeramente ácido)</li>
                    <li>• Textura: Franco-arenosa con buen drenaje</li>
                    <li>• Rico en materia orgánica</li>
                    <li>• Profundidad mínima: 30 cm</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-xl transition-all duration-300">
              <CardHeader>
                <Sprout className="w-10 h-10 text-green-700 mb-3" />
                <CardTitle>Cuidados del Cultivo</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-card-foreground/80 space-y-3">
                  <li>
                    <strong>Riego:</strong> Moderado y constante. Evitar encharcamientos. Sistema de goteo ideal. 2-3 veces por semana según clima.
                  </li>
                  <li>
                    <strong>Fertilización:</strong> Compost orgánico cada 20 días. NPK 5-10-10 en floración. Fertilizantes foliares con micronutrientes.
                  </li>
                  <li>
                    <strong>Control de plagas:</strong> Pulgones, ácaros y trips (control biológico preferente). Prevención con extractos de neem y ajo.
                  </li>
                  <li>
                    <strong>Poda:</strong> Eliminar hojas bajas y ramas enfermas. Despuntar para estimular ramificación.
                  </li>
                  <li>
                    <strong>Tutoreo:</strong> Necesario en plantas de más de 60 cm para soportar el peso de los frutos.
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Propiedades */}
          <div className="bg-gradient-to-r from-accent/10 to-primary/10 p-8 rounded-xl shadow-lg">
            <div className="flex items-center justify-center gap-3 mb-6">
              <HeartPulse className="w-10 h-10 text-accent" />
              <h3 className="text-2xl font-bold text-foreground">Propiedades del Chile Habanero</h3>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-card p-5 rounded-lg">
                <h4 className="font-bold mb-3 text-card-foreground">🥗 Propiedades Alimenticias</h4>
                <ul className="text-sm text-card-foreground/80 space-y-1">
                  <li>• Alto contenido de vitamina C (más que naranjas)</li>
                  <li>• Vitamina A y betacarotenos</li>
                  <li>• Vitaminas B6, K y E</li>
                  <li>• Minerales: potasio, magnesio, hierro</li>
                  <li>• Bajo en calorías (40 kcal/100g)</li>
                  <li>• Antioxidantes naturales</li>
                </ul>
              </div>

              <div className="bg-card p-5 rounded-lg">
                <h4 className="font-bold mb-3 text-card-foreground">⚗️ Propiedades Químicas</h4>
                <ul className="text-sm text-card-foreground/80 space-y-1">
                  <li>• <strong>Capsaicina:</strong> Compuesto activo principal (1-2%)</li>
                  <li>• Dihidrocapsaicina y nordihidrocapsaicina</li>
                  <li>• Flavonoides: quercetina y luteolina</li>
                  <li>• Carotenoides: β-caroteno, luteína</li>
                  <li>• Ácidos fenólicos</li>
                  <li>• Aceites esenciales volátiles</li>
                </ul>
              </div>

              <div className="bg-card p-5 rounded-lg">
                <h4 className="font-bold mb-3 text-card-foreground">💊 Propiedades Medicinales</h4>
                <ul className="text-sm text-card-foreground/80 space-y-1">
                  <li>• Analgésico natural (tópico)</li>
                  <li>• Acelera el metabolismo</li>
                  <li>• Propiedades antiinflamatorias</li>
                  <li>• Mejora la circulación sanguínea</li>
                  <li>• Antibacteriano y antifúngico</li>
                  <li>• Ayuda a la digestión</li>
                  <li>• Libera endorfinas (sensación de bienestar)</li>
                </ul>
              </div>
            </div>

            <div className="bg-card p-5 rounded-lg mt-6">
              <h4 className="font-bold mb-3 text-card-foreground">🌿 Importancia Ecológica</h4>
              <p className="text-sm text-card-foreground/80 leading-relaxed mb-3">
                El cultivo del chile habanero en la región Lacandona tiene gran importancia ecológica:
              </p>
              <ul className="text-sm text-card-foreground/80 space-y-2 ml-4">
                <li>• <strong>Biodiversidad agrícola:</strong> Preserva variedades nativas y criollas adaptadas al ecosistema local</li>
                <li>• <strong>Agricultura sostenible:</strong> Cultivo de bajo impacto que no requiere deforestación extensiva</li>
                <li>• <strong>Polinizadores:</strong> Las flores del habanero atraen abejas nativas y otros polinizadores esenciales</li>
                <li>• <strong>Control biológico:</strong> Atrae depredadores naturales de plagas agrícolas</li>
                <li>• <strong>Conservación de suelos:</strong> Sistema radicular previene erosión en terrenos inclinados</li>
                <li>• <strong>Economía local:</strong> Promueve la agricultura familiar y reduce la presión sobre recursos forestales</li>
                <li>• <strong>Herencia cultural:</strong> Mantiene vivas técnicas agrícolas tradicionales mayas</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="text-center bg-card p-8 rounded-xl shadow-lg border border-border">
          <Flame className="w-16 h-16 text-accent mx-auto mb-4" />
          <h3 className="text-2xl font-bold mb-3 text-card-foreground">Elaboración Artesanal</h3>
          <p className="text-card-foreground/80 leading-relaxed max-w-3xl mx-auto">
            Cada botella es elaborada a mano siguiendo recetas tradicionales, utilizando únicamente ingredientes 
            frescos de la región. Nuestro proceso artesanal garantiza la máxima calidad y autenticidad en cada gota. 
            Sin uso de maquinaria industrial, preservando los métodos ancestrales de preparación.
          </p>
        </div>
      </div>
    </section>
  );
};

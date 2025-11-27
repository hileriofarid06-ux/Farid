import { MapPin, Users, Languages, Star, Thermometer, Trees, PawPrint, Shirt } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import trajeLacandon from "@/assets/traje-lacandon.jpg";
import faunaLacandona from "@/assets/fauna-lacandona.jpg";

export const RegionSection = () => {
  return (
    <section id="region" className="py-20 px-4" style={{ background: "var(--hero-gradient)" }}>
      <div className="container mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-primary-foreground">
          La Región Lacandona
        </h2>
        <p className="text-center text-xl text-primary-foreground/90 mb-12 max-w-3xl mx-auto">
          Un territorio rico en biodiversidad, cultura e historia
        </p>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <Card className="bg-card/95 backdrop-blur-sm hover:shadow-2xl transition-all duration-300">
            <CardHeader>
              <MapPin className="w-12 h-12 text-accent mb-4" />
              <CardTitle className="text-2xl">Ubicación y Municipios</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-card-foreground/80 leading-relaxed">
                La Selva Lacandona se encuentra en el estado de Chiapas, en la frontera con Guatemala. La región XII Selva Lacandona tiene una superficie de 10,535.02 km².
              </p>
              <div>
                <p className="font-semibold text-card-foreground mb-2">Principales Municipios y Extensión:</p>
                <ul className="text-card-foreground/80 space-y-2 ml-4">
                  <li>• <strong>Ocosingo:</strong> 9,520 km² (el más grande de la región)</li>
                  <li>• <strong>Marqués de Comillas:</strong> 934.7 km²</li>
                  <li>• <strong>Las Margaritas:</strong> 3,577 km²</li>
                  <li>• <strong>Maravilla Tenejapa:</strong> 999 km²</li>
                  <li>• <strong>Benemérito de las Américas:</strong> 963 km²</li>
                </ul>
              </div>
              <div className="mt-4">
                <p className="font-semibold text-card-foreground mb-2">Origen de los Nombres:</p>
                <ul className="text-sm text-card-foreground/70 space-y-1 ml-4">
                  <li>• <strong>Ocosingo:</strong> Del náhuatl "lugar del señor negro". Fundado por Fray Pedro de Lorenzo</li>
                  <li>• <strong>Marqués de Comillas:</strong> Nombrado en honor a Antonio López y López, Marqués de Comillas español</li>
                  <li>• <strong>Las Margaritas:</strong> Fundado en 1871 con población tojolabal de la antigua ranchería</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card/95 backdrop-blur-sm hover:shadow-2xl transition-all duration-300">
            <CardHeader>
              <Users className="w-12 h-12 text-accent mb-4" />
              <CardTitle className="text-2xl">Etnias de la Región</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-card-foreground/80 leading-relaxed">
                La región es hogar de diversos grupos étnicos maya, cada uno con su propia identidad cultural.
              </p>
              <div>
                <p className="font-semibold text-card-foreground mb-2">Grupos Étnicos:</p>
                <ul className="text-card-foreground/80 space-y-1 ml-4">
                  <li>• <strong>Lacandones</strong> (Hach Winik - "Hombres Verdaderos")</li>
                  <li>• <strong>Tzotziles</strong> (Batsil Winik'otik)</li>
                  <li>• <strong>Tzeltales</strong> (Winik Atel - "Hombres Trabajadores")</li>
                  <li>• <strong>Tojolabales</strong></li>
                  <li>• <strong>Ch'oles</strong></li>
                </ul>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card/95 backdrop-blur-sm hover:shadow-2xl transition-all duration-300">
            <CardHeader>
              <Languages className="w-12 h-12 text-accent mb-4" />
              <CardTitle className="text-2xl">Lenguas Indígenas</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-card-foreground/80 leading-relaxed">
                La región preserva lenguas maya milenarias que forman parte del patrimonio cultural de México.
              </p>
              <div>
                <p className="font-semibold text-card-foreground mb-2">Lenguas Habladas:</p>
                <ul className="text-card-foreground/80 space-y-1 ml-4">
                  <li>• Maya Lacandón (Hach t'an)</li>
                  <li>• Tsotsil (Batsil K'op)</li>
                  <li>• Tseltal</li>
                  <li>• Tojolabal</li>
                  <li>• Ch'ol</li>
                  <li>• Español (lengua franca)</li>
                </ul>
              </div>
              <p className="text-sm text-muted-foreground italic">Chiapas es el estado con mayor diversidad lingüística en México, con 12 lenguas indígenas reconocidas</p>
            </CardContent>
          </Card>

          <Card className="bg-card/95 backdrop-blur-sm hover:shadow-2xl transition-all duration-300">
            <CardHeader>
              <Star className="w-12 h-12 text-accent mb-4" />
              <CardTitle className="text-2xl">Personaje Ilustre</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <h4 className="font-bold text-xl text-card-foreground mb-2">Chan K'in Viejo</h4>
                <p className="text-card-foreground/80 leading-relaxed mb-3">
                  Uno de los líderes espirituales más importantes de los lacandones, conocido como el último gran chamán maya de la Selva Lacandona. Fue guardián de las tradiciones ancestrales y defensor del territorio lacandón.
                </p>
                <p className="text-card-foreground/80 leading-relaxed">
                  Su nombre significa "Pequeño Guardián del Cielo" en maya lacandón. Fue una figura fundamental en la preservación de la cultura y las ceremonias religiosas mayas hasta su fallecimiento en 1996.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Clima */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <Card className="bg-card/95 backdrop-blur-sm hover:shadow-2xl transition-all duration-300">
            <CardHeader>
              <Thermometer className="w-12 h-12 text-accent mb-4" />
              <CardTitle className="text-2xl">Clima de la Región</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-card-foreground/80 leading-relaxed">
                La Selva Lacandona posee un clima cálido-húmedo tropical característico de las selvas altas perennifolias.
              </p>
              <div>
                <p className="font-semibold text-card-foreground mb-2">Características Climáticas:</p>
                <ul className="text-card-foreground/80 space-y-1 ml-4">
                  <li>• <strong>Temperatura promedio:</strong> 24°C a 26°C</li>
                  <li>• <strong>Precipitación anual:</strong> 2,500 a 3,000 mm</li>
                  <li>• <strong>Humedad relativa:</strong> 80% a 90%</li>
                  <li>• <strong>Temporada de lluvias:</strong> Mayo a octubre</li>
                  <li>• <strong>Tipo de clima:</strong> Tropical húmedo (Af)</li>
                </ul>
              </div>
              <p className="text-sm text-card-foreground/70 italic">
                Este clima cálido y húmedo es ideal para el cultivo del chile habanero, aportando las condiciones perfectas para su intenso sabor frutal.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card/95 backdrop-blur-sm hover:shadow-2xl transition-all duration-300">
            <CardHeader>
              <Trees className="w-12 h-12 text-accent mb-4" />
              <CardTitle className="text-2xl">Vegetación</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-card-foreground/80 leading-relaxed">
                La región alberga selva alta perennifolia, uno de los ecosistemas más ricos del planeta.
              </p>
              <div>
                <p className="font-semibold text-card-foreground mb-2">Especies Vegetales Principales:</p>
                <ul className="text-card-foreground/80 space-y-1 ml-4">
                  <li>• Caoba (Swietenia macrophylla)</li>
                  <li>• Ceiba (Ceiba pentandra)</li>
                  <li>• Chicozapote (Manilkara zapota)</li>
                  <li>• Ramón (Brosimum alicastrum)</li>
                  <li>• Guanacaste (Enterolobium cyclocarpum)</li>
                  <li>• Más de 3,400 especies de plantas</li>
                </ul>
              </div>
              <p className="text-sm text-muted-foreground italic">160 especies de plantas pueden encontrarse en una sola hectárea</p>
            </CardContent>
          </Card>
        </div>

        {/* Fauna */}
        <div className="mb-12 relative">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <img 
                src={faunaLacandona} 
                alt="Fauna de la Selva Lacandona" 
                className="rounded-xl shadow-2xl w-full h-[400px] object-cover"
              />
            </div>
            <Card className="bg-card/95 backdrop-blur-sm">
              <CardHeader>
                <PawPrint className="w-12 h-12 text-accent mb-4" />
                <CardTitle className="text-2xl">Fauna Silvestre</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-card-foreground/80 leading-relaxed mb-4">
                  La Selva Lacandona alberga una extraordinaria diversidad de fauna que representa el 20% de todas las especies mexicanas.
                </p>
                <div>
                  <p className="font-semibold text-card-foreground mb-2">Especies Emblemáticas:</p>
                  <ul className="text-card-foreground/80 space-y-1 ml-4">
                    <li>• <strong>Mamíferos:</strong> Jaguar, mono aullador, tapir, ocelote (114 especies)</li>
                    <li>• <strong>Aves:</strong> Guacamaya roja, tucán real, águila arpía (345 especies)</li>
                    <li>• <strong>Reptiles:</strong> Cocodrilo de río, serpiente mazacuata (84 especies)</li>
                    <li>• <strong>Mariposas:</strong> 625 especies diferentes</li>
                  </ul>
                </div>
                <div className="bg-accent/10 p-3 rounded-lg mt-4">
                  <p className="text-sm text-card-foreground/80">
                    <strong>Importancia Ecológica:</strong> Este ecosistema es crucial para la conservación de especies en peligro de extinción y mantiene el equilibrio ecológico de Mesoamérica.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Trajes Regionales */}
        <div className="mb-12">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <Card className="bg-card/95 backdrop-blur-sm">
              <CardHeader>
                <Shirt className="w-12 h-12 text-accent mb-4" />
                <CardTitle className="text-2xl">Trajes Regionales</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <h4 className="font-bold text-lg text-card-foreground">Vestimenta Tradicional Lacandona</h4>
                <p className="text-card-foreground/80 leading-relaxed mb-3">
                  Los lacandones conservan una de las vestimentas tradicionales más antiguas y auténticas de Mesoamérica.
                </p>
                <div>
                  <p className="font-semibold text-card-foreground mb-2">Hombres:</p>
                  <ul className="text-card-foreground/80 space-y-1 ml-4 mb-3">
                    <li>• <strong>Xikul:</strong> Túnica larga blanca de manta de algodón hasta los tobillos</li>
                    <li>• Cabello largo negro sin cortar (símbolo de identidad)</li>
                    <li>• Descalzos o con sandalias de cuero</li>
                  </ul>
                  <p className="font-semibold text-card-foreground mb-2">Mujeres:</p>
                  <ul className="text-card-foreground/80 space-y-1 ml-4">
                    <li>• Huipil blanco largo de manta</li>
                    <li>• Falda larga del mismo material</li>
                    <li>• Cabello largo trenzado</li>
                    <li>• Collares de semillas y cuentas</li>
                  </ul>
                </div>
                <p className="text-sm text-card-foreground/70 italic">
                  El color blanco simboliza pureza y conexión con sus dioses ancestrales. Esta vestimenta ha permanecido prácticamente sin cambios durante siglos.
                </p>
              </CardContent>
            </Card>
            <div>
              <img 
                src={trajeLacandon} 
                alt="Traje Tradicional Lacandón" 
                className="rounded-xl shadow-2xl w-full h-[450px] object-cover"
              />
              <p className="text-sm text-muted-foreground text-center mt-2">Vestimenta tradicional lacandona</p>
            </div>
          </div>
        </div>

        <div className="bg-card/95 backdrop-blur-sm p-8 rounded-xl shadow-lg">
          <h3 className="text-2xl font-bold mb-4 text-card-foreground text-center">Biodiversidad y Conservación</h3>
          <p className="text-card-foreground/80 leading-relaxed text-center max-w-4xl mx-auto">
            La Selva Lacandona representa el 0.25% del territorio nacional pero alberga el 20% de las especies mexicanas. 
            Es considerada una de las áreas naturales protegidas más importantes de América, siendo hogar de jaguares, 
            guacamayas rojas, monos aulladores y miles de especies de plantas, incluyendo variedades únicas de chiles que son la base de nuestras salsas artesanales.
          </p>
        </div>
      </div>
    </section>
  );
};

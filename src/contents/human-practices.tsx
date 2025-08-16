import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { BookOpen, Users, Trophy } from "lucide-react"

export function HumanPractices() {
  return (
    <div className="min-h-screen" style={{
      background: 'radial-gradient(circle at center, rgba(29, 47, 87, 0.05) 10%, rgba(122, 141, 184, 0.1) 50%, white 100%)'
    }}>
      {/* Main Content Container */}
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-[#292B60] mb-6">Human Practices</h1>
          <p className="text-xl md:text-2xl text-[#292B60]/90 font-medium mb-4 italic">
            "Biotecnología que respira cultura, ética y compromiso social."
          </p>
          <p className="text-lg text-[#292B60]/80 max-w-4xl mx-auto leading-relaxed">
            Nuestro proyecto nació el 14 de noviembre de 2024, inspirado por el deseo de transformar la curiosidad en
            acción. Creamos soluciones de surfactante pulmonar que no solo resuelven problemas médicos reales, sino
            que tocan vidas y ofrecen alternativas accesibles para nuestra comunidad.
          </p>
        </div>

        {/* Three Pillars Cards */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {/* Pilar 1: Educación */}
          <Card className="border-[#B8C8E8] hover:shadow-xl transition-all duration-300 hover:-translate-y-2 bg-white cursor-pointer group"
                onClick={() => window.location.href = '/buap-puebla/human-practices/educacion'}>
            <CardContent className="p-8">
              <div className="text-center mb-6">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-[#B8C8E8] to-[#292B60] rounded-full mb-4 group-hover:scale-110 transition-transform duration-300">
                  <BookOpen className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-[#292B60] mb-4 group-hover:text-[#1e2a5e] transition-colors">Educación y Comunicación</h3>
              </div>
              <div className="space-y-4 text-[#292B60]/80">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-[#B8C8E8] rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-sm">Talleres escolares desde primaria hasta preparatoria</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-[#B8C8E8] rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-sm">Extracción de ADN con materiales caseros</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-[#B8C8E8] rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-sm">Cápsulas audiovisuales y contenido digital</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-[#B8C8E8] rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-sm">Charlas sobre biotecnología y ética</p>
                </div>
              </div>
              <div className="mt-6 text-center">
                <Button variant="outline" className="border-[#292B60] text-[#292B60] hover:bg-[#292B60] hover:text-white transition-all duration-300">
                  Ver más detalles →
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Pilar 2: Historia */}
          <Card className="border-[#B8C8E8] hover:shadow-xl transition-all duration-300 hover:-translate-y-2 bg-white cursor-pointer group"
                onClick={() => window.location.href = '/buap-puebla/human-practices/historia'}>
            <CardContent className="p-8">
              <div className="text-center mb-6">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-[#B8C8E8] to-[#292B60] rounded-full mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Users className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-[#292B60] mb-4 group-hover:text-[#1e2a5e] transition-colors">Historia</h3>
              </div>
              <div className="space-y-4 text-[#292B60]/80">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-[#B8C8E8] rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-sm">El nacimiento de un sueño científico</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-[#B8C8E8] rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-sm">La búsqueda del propósito médico</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-[#B8C8E8] rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-sm">Materiales de apoyo para familias</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-[#B8C8E8] rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-sm">Analisis de plataformas de expresion</p>
                </div>
              </div>
              <div className="mt-6 text-center">
                <Button variant="outline" className="border-[#292B60] text-[#292B60] hover:bg-[#292B60] hover:text-white transition-all duration-300">
                  Ver más detalles →
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Pilar 3: Nosotros */}
          <Card className="border-[#B8C8E8] hover:shadow-xl transition-all duration-300 hover:-translate-y-2 bg-white cursor-pointer group"
                onClick={() => window.location.href = '/buap-puebla/human-practices/nosotros'}>
            <CardContent className="p-8">
              <div className="text-center mb-6">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-[#B8C8E8] to-[#292B60] rounded-full mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Trophy className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-[#292B60] mb-4 group-hover:text-[#1e2a5e] transition-colors">Nosotros</h3>
              </div>
              <div className="space-y-4 text-[#292B60]/80">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-[#B8C8E8] rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-sm">Diseño de bioproductos sostenibles</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-[#B8C8E8] rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-sm">Ciencia colaborativa y acceso abierto</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-[#B8C8E8] rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-sm">Orientacion hacia el bienestar común</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-[#B8C8E8] rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-sm">Enfoque libre de derivados animales</p>
                </div>
              </div>
              <div className="mt-6 text-center">
                <Button variant="outline" className="border-[#292B60] text-[#292B60] hover:bg-[#292B60] hover:text-white transition-all duration-300">
                  Ver más detalles →
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tochtli Section */}
        <div className="bg-white rounded-3xl p-8 mb-16 border border-[#B8C8E8]/30">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl font-bold text-[#292B60] mb-6">Tochtli: Nuestro Guardián del Aliento</h3>
              <p className="text-lg text-[#292B60]/80 mb-6 leading-relaxed">
                Desarrollamos la historieta educativa <strong>"Tochtli, el guardián del aliento"</strong>,
                protagonizada por un teporingo, especie endémica de Puebla. Este personaje sirve como puente cultural
                entre el conocimiento científico y nuestra identidad local, acercando la biología sintética a las
                comunidades.
              </p>
              <div className="flex flex-wrap items-center gap-4 text-[#292B60]/70">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-[#B8C8E8] rounded-full"></div>
                  <span className="text-sm">Identidad cultural</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-[#B8C8E8] rounded-full"></div>
                  <span className="text-sm">Educación accesible</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-[#B8C8E8] rounded-full"></div>
                  <span className="text-sm">Conexión local</span>
                </div>
              </div>
            </div>
            <div className="text-center">
              <button
                onClick={() => window.location.href = "/buap-puebla/tochtli-story/book-style"}
                className="inline-flex items-center justify-center w-40 h-40 rounded-full mb-4  hover:scale-105 transition-all duration-300 cursor-pointer group"
              >
                                  <img 
                    src="/buap-puebla/brand-guidelines.png" 
                    alt="Tochtli" 
                    className="w-36 h-36 object-contain group-hover:animate-bounce drop-shadow-lg"
                  />
              </button>
              <p className="text-[#292B60] font-semibold italic mb-2 max-w-sm mx-auto">
                "Desde la más pequeña madriguera puede surgir una idea capaz de cambiar el aliento del mundo"
              </p>
              <p className="text-sm text-[#292B60]/60">¡Haz clic en Tochtli para conocer su historia!</p>
            </div>
          </div>
        </div>

        {/* Video Section */}
        <div className="bg-gradient-to-l from-[#FFFAF5] to-[#B8C8E8]/20 rounded-3xl p-8 border border-[#B8C8E8]/30">
          <div className="text-center mb-8">
            <h3 className="text-3xl font-bold text-[#292B60] mb-4">Nuestro Impacto en Acción</h3>
            <p className="text-lg text-[#292B60]/80 max-w-3xl mx-auto leading-relaxed">
              Descubre cómo estamos transformando la biotecnología y creando conexiones significativas 
              entre la ciencia y nuestra comunidad poblana a través de este cortometraje.
            </p>
          </div>
          
          <div className="relative max-w-4xl mx-auto">
            <div className="aspect-video bg-white rounded-2xl shadow-2xl border border-[#B8C8E8]/30 overflow-hidden">
              <iframe
                className="w-full h-full rounded-2xl"
                src="https://video.igem.org/videos/embed/biyyzJQaha54wmo8qCG6Mh"
                title="BUAP-SurFactory Video"
                frameBorder="0"
                allowFullScreen
                sandbox="allow-same-origin allow-scripts allow-popups"
              >
                Su navegador no soporta el elemento de video embebido.
              </iframe>
            </div>
            
            {/* Video Caption */}
            <div className="mt-6 text-center">
              <p className="text-[#292B60]/70 text-sm italic">
                "Biotecnología que respira cultura, ética y compromiso social" - Un viaje por nuestro proyecto
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}
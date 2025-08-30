import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { BookOpen, Users, Trophy } from "lucide-react";

export function HumanPractices() {
  return (
    <div
      className="min-h-screen"
      style={{
        background:
          "radial-gradient(circle at center, rgba(29, 47, 87, 0.05) 10%, rgba(122, 141, 184, 0.1) 50%, white 100%)",
      }}
    >
      {/* Main Content Container */}
      <div className="container mx-auto max-w-6xl px-4 py-8">
        {/* Header Section */}
        <div className="mb-16 text-center">
          <h1 className="mb-6 text-4xl font-bold text-[#292B60] md:text-5xl">Human Practices</h1>
          <p className="mb-4 text-xl font-medium text-[#292B60]/90 italic md:text-2xl">
            "Biotecnología que respira cultura, ética y compromiso social."
          </p>
          <p className="mx-auto max-w-4xl text-lg leading-relaxed text-[#292B60]/80">
            Nuestro proyecto nació el 14 de noviembre de 2024, inspirado por el deseo de transformar
            la curiosidad en acción. Creamos soluciones de surfactante pulmonar que no solo
            resuelven problemas médicos reales, sino que tocan vidas y ofrecen alternativas
            accesibles para nuestra comunidad.
          </p>
        </div>

        {/* Three Pillars Cards */}
        <div className="mb-16 grid gap-8 lg:grid-cols-3">
          {/* Pilar 1: Educación */}
          <Card
            className="group cursor-pointer border-[#B8C8E8] bg-white transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
            onClick={() => (window.location.href = "/buap-puebla/human-practices/educacion")}
          >
            <CardContent className="p-8">
              <div className="mb-6 text-center">
                <div className="mb-4 inline-flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-[#B8C8E8] to-[#292B60] transition-transform duration-300 group-hover:scale-110">
                  <BookOpen className="h-10 w-10 text-white" />
                </div>
                <h3 className="mb-4 text-2xl font-bold text-[#292B60] transition-colors group-hover:text-[#1e2a5e]">
                  Educación y Comunicación
                </h3>
              </div>
              <div className="space-y-4 text-[#292B60]/80">
                <div className="flex items-start space-x-3">
                  <div className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-[#B8C8E8]"></div>
                  <p className="text-sm">Talleres escolares desde primaria hasta preparatoria</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-[#B8C8E8]"></div>
                  <p className="text-sm">Extracción de ADN con materiales caseros</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-[#B8C8E8]"></div>
                  <p className="text-sm">Cápsulas audiovisuales y contenido digital</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-[#B8C8E8]"></div>
                  <p className="text-sm">Charlas sobre biotecnología y ética</p>
                </div>
              </div>
              <div className="mt-6 text-center">
                <Button
                  variant="outline"
                  className="border-[#292B60] text-[#292B60] transition-all duration-300 hover:bg-[#292B60] hover:text-white"
                >
                  Ver más detalles →
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Pilar 2: Historia */}
          <Card
            className="group cursor-pointer border-[#B8C8E8] bg-white transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
            onClick={() => (window.location.href = "/buap-puebla/human-practices/historia")}
          >
            <CardContent className="p-8">
              <div className="mb-6 text-center">
                <div className="mb-4 inline-flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-[#B8C8E8] to-[#292B60] transition-transform duration-300 group-hover:scale-110">
                  <Users className="h-10 w-10 text-white" />
                </div>
                <h3 className="mb-4 text-2xl font-bold text-[#292B60] transition-colors group-hover:text-[#1e2a5e]">
                  Historia
                </h3>
              </div>
              <div className="space-y-4 text-[#292B60]/80">
                <div className="flex items-start space-x-3">
                  <div className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-[#B8C8E8]"></div>
                  <p className="text-sm">El nacimiento de un sueño científico</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-[#B8C8E8]"></div>
                  <p className="text-sm">La búsqueda del propósito médico</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-[#B8C8E8]"></div>
                  <p className="text-sm">Materiales de apoyo para familias</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-[#B8C8E8]"></div>
                  <p className="text-sm">Analisis de plataformas de expresion</p>
                </div>
              </div>
              <div className="mt-6 text-center">
                <Button
                  variant="outline"
                  className="border-[#292B60] text-[#292B60] transition-all duration-300 hover:bg-[#292B60] hover:text-white"
                >
                  Ver más detalles →
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Pilar 3: Nosotros */}
          <Card
            className="group cursor-pointer border-[#B8C8E8] bg-white transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
            onClick={() => (window.location.href = "/buap-puebla/human-practices/nosotros")}
          >
            <CardContent className="p-8">
              <div className="mb-6 text-center">
                <div className="mb-4 inline-flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-[#B8C8E8] to-[#292B60] transition-transform duration-300 group-hover:scale-110">
                  <Trophy className="h-10 w-10 text-white" />
                </div>
                <h3 className="mb-4 text-2xl font-bold text-[#292B60] transition-colors group-hover:text-[#1e2a5e]">
                  Nosotros
                </h3>
              </div>
              <div className="space-y-4 text-[#292B60]/80">
                <div className="flex items-start space-x-3">
                  <div className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-[#B8C8E8]"></div>
                  <p className="text-sm">Diseño de bioproductos sostenibles</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-[#B8C8E8]"></div>
                  <p className="text-sm">Ciencia colaborativa y acceso abierto</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-[#B8C8E8]"></div>
                  <p className="text-sm">Orientacion hacia el bienestar común</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-[#B8C8E8]"></div>
                  <p className="text-sm">Enfoque libre de derivados animales</p>
                </div>
              </div>
              <div className="mt-6 text-center">
                <Button
                  variant="outline"
                  className="border-[#292B60] text-[#292B60] transition-all duration-300 hover:bg-[#292B60] hover:text-white"
                >
                  Ver más detalles →
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tochtli Section */}
        <div className="mb-16 rounded-3xl border border-[#B8C8E8]/30 bg-white p-8">
          <div className="grid items-center gap-8 lg:grid-cols-2">
            <div>
              <h3 className="mb-6 text-3xl font-bold text-[#292B60]">
                Tochtli: Nuestro Guardián del Aliento
              </h3>
              <p className="mb-6 text-lg leading-relaxed text-[#292B60]/80">
                Desarrollamos la historieta educativa{" "}
                <strong>"Tochtli, el guardián del aliento"</strong>, protagonizada por un teporingo,
                especie endémica de Puebla. Este personaje sirve como puente cultural entre el
                conocimiento científico y nuestra identidad local, acercando la biología sintética a
                las comunidades.
              </p>
              <div className="flex flex-wrap items-center gap-4 text-[#292B60]/70">
                <div className="flex items-center space-x-2">
                  <div className="h-3 w-3 rounded-full bg-[#B8C8E8]"></div>
                  <span className="text-sm">Identidad cultural</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="h-3 w-3 rounded-full bg-[#B8C8E8]"></div>
                  <span className="text-sm">Educación accesible</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="h-3 w-3 rounded-full bg-[#B8C8E8]"></div>
                  <span className="text-sm">Conexión local</span>
                </div>
              </div>
            </div>
            <div className="text-center">
              <button
                onClick={() => (window.location.href = "/buap-puebla/tochtli-story/book-style")}
                className="group mb-4 inline-flex h-40 w-40 cursor-pointer items-center justify-center rounded-full transition-all duration-300 hover:scale-105"
              >
                <img
                  src="/buap-puebla/brand-guidelines.png"
                  alt="Tochtli"
                  className="h-36 w-36 object-contain drop-shadow-lg group-hover:animate-bounce"
                />
              </button>
              <p className="mx-auto mb-2 max-w-sm font-semibold text-[#292B60] italic">
                "Desde la más pequeña madriguera puede surgir una idea capaz de cambiar el aliento
                del mundo"
              </p>
              <p className="text-sm text-[#292B60]/60">
                ¡Haz clic en Tochtli para conocer su historia!
              </p>
            </div>
          </div>
        </div>

        {/* Video Section */}
        <div className="rounded-3xl border border-[#B8C8E8]/30 bg-gradient-to-l from-[#FFFAF5] to-[#B8C8E8]/20 p-8">
          <div className="mb-8 text-center">
            <h3 className="mb-4 text-3xl font-bold text-[#292B60]">Nuestro Impacto en Acción</h3>
            <p className="mx-auto max-w-3xl text-lg leading-relaxed text-[#292B60]/80">
              Descubre cómo estamos transformando la biotecnología y creando conexiones
              significativas entre la ciencia y nuestra comunidad poblana a través de este
              cortometraje.
            </p>
          </div>

          <div className="relative mx-auto max-w-4xl">
            <div className="aspect-video overflow-hidden rounded-2xl border border-[#B8C8E8]/30 bg-white shadow-2xl">
              <iframe
                className="h-full w-full rounded-2xl"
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
              <p className="text-sm text-[#292B60]/70 italic">
                "Biotecnología que respira cultura, ética y compromiso social" - Un viaje por
                nuestro proyecto
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

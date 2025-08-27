import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { BookOpen, ArrowLeft, ArrowRight, Home } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function TochtliBookPage() {
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(0);
  const [isFlipping, setIsFlipping] = useState(false);

  const pages = [
    {
      title: "Había una vez...",
      content:
        "Cuentan los sabios que, una noche de luna blanca, el volcán soñó con un guardián para el aliento del mundo.",
      illustration: "🌙✨",
      bgPattern: "dots",
    },
    {
      title: "El Nacimiento",
      content:
        "Hace mucho tiempo, entre las faldas del Popocatépetl, nació un conejito llamado Tochtli. Pero no te dejes engañar; no era un conejo cualquiera... su corazón latía al ritmo de la ciencia y la tradición.",
      illustration: "🌋🐰",
      bgPattern: "waves",
    },
    {
      title: "El Susurro del Viento",
      content:
        "Una noche tranquila a lo lejos escuchó un susurro en el aire proveniente del interior del Popocatépetl. '¡Tochtli!' le gritaba, 'el aliento del mundo está en peligro… los pulmones de muchos no pueden respirar por sí solos.'",
      illustration: "💨🌙",
      bgPattern: "circles",
    },
    {
      title: "La Búsqueda de Ayuda",
      content:
        "Tochtli sorprendido por esta noticia corrió a buscar ayuda, la cual encontraría en el equipo de iGEM-BUAP.",
      illustration: "🔬🧪",
      bgPattern: "triangles",
    },
    {
      title: "La Gran Solución",
      content:
        "Es así que desde Puebla para el mundo, con biología sintética, diseñamos una forma de producirlo en el laboratorio. Seguro, funcional. Para que así nadie tenga que sufrir por no poder respirar.",
      illustration: "🌍💙",
      bgPattern: "stars",
    },
  ];

  const flipPage = (direction: "next" | "prev") => {
    setIsFlipping(true);
    setTimeout(() => {
      if (direction === "next" && currentPage < pages.length - 1) {
        setCurrentPage(currentPage + 1);
      } else if (direction === "prev" && currentPage > 0) {
        setCurrentPage(currentPage - 1);
      }
      setIsFlipping(false);
    }, 300);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 p-4">
      {/* Header */}
      <header className="mb-8 text-center">
        <button
          onClick={() => navigate("/")}
          className="mb-4 inline-flex items-center space-x-2 text-[#292B60] transition-opacity hover:opacity-80"
        >
          <ArrowLeft className="h-5 w-5" />
          <span>Volver</span>
        </button>
        <h1 className="mb-2 text-4xl font-bold text-[#292B60]">📖 La Historia de Tochtli</h1>
        <p className="text-[#292B60]/70">Un cuento sobre ciencia, tradición y esperanza</p>
      </header>

      {/* Book */}
      <div className="mx-auto max-w-4xl">
        <div className="relative">
          {/* Book Cover/Shadow */}
          <div className="absolute inset-0 rotate-1 transform rounded-2xl bg-[#292B60] opacity-20"></div>

          {/* Main Book */}
          <Card
            className={`relative rounded-2xl border-4 border-[#292B60] bg-white shadow-2xl transition-transform duration-300 ${isFlipping ? "scale-95" : "scale-100"}`}
          >
            <CardContent className="p-0">
              <div className="grid min-h-[600px] md:grid-cols-2">
                {/* Left Page */}
                <div className="border-r-2 border-[#292B60]/20 bg-gradient-to-br from-white to-[#FFFAF5] p-8">
                  <div className="flex h-full flex-col justify-center">
                    <div className="mb-8 text-center">
                      <div className="mb-4 text-8xl">{pages[currentPage].illustration}</div>
                    </div>
                    <div className="text-center">
                      <span className="text-sm text-[#292B60]/60">Página {currentPage + 1}</span>
                    </div>
                  </div>
                </div>

                {/* Right Page */}
                <div className="bg-gradient-to-br from-[#FFFAF5] to-white p-8">
                  <div className="flex h-full flex-col">
                    <h2 className="mb-6 border-b-2 border-[#B8C8E8] pb-4 text-center text-3xl font-bold text-[#292B60]">
                      {pages[currentPage].title}
                    </h2>
                    <div className="flex flex-1 items-center">
                      <p className="text-justify text-lg leading-relaxed text-[#292B60]">
                        {pages[currentPage].content}
                      </p>
                    </div>
                    <div className="mt-4 text-center">
                      <span className="text-sm text-[#292B60]/60">Página {currentPage + 2}</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Book Navigation */}
        <div className="mt-8 flex items-center justify-between">
          <Button
            onClick={() => flipPage("prev")}
            disabled={currentPage === 0}
            className="rounded-full bg-[#292B60] px-6 py-3 text-white hover:bg-[#292B60]/90 disabled:opacity-50"
          >
            <ArrowLeft className="mr-2 h-5 w-5" />
            Página anterior
          </Button>

          <div className="text-center">
            <div className="mb-2 flex space-x-2">
              {pages.map((_, index) => (
                <div
                  key={index}
                  className={`h-8 w-3 rounded transition-all ${
                    index === currentPage ? "bg-[#292B60]" : "bg-[#B8C8E8]"
                  }`}
                />
              ))}
            </div>
            <span className="text-sm text-[#292B60]/70">
              {currentPage + 1} de {pages.length}
            </span>
          </div>

          <Button
            onClick={() => flipPage("next")}
            disabled={currentPage === pages.length - 1}
            className="rounded-full bg-[#292B60] px-6 py-3 text-white hover:bg-[#292B60]/90 disabled:opacity-50"
          >
            Página siguiente
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>

        {/* End Message */}
        {currentPage === pages.length - 1 && (
          <div className="mt-12 text-center">
            <Card className="bg-gradient-to-r from-[#292B60] to-[#B8C8E8] text-white">
              <CardContent className="p-8">
                <BookOpen className="mx-auto mb-4 h-16 w-16" />
                <h3 className="mb-4 text-2xl font-bold">Fin de la Historia</h3>
                <p className="mb-6 text-lg">
                  Gracias por acompañar a Tochtli en su aventura. ¿Te gustó la historia?
                </p>
                <Button
                  onClick={() => navigate("/")}
                  className="rounded-full bg-white px-8 py-3 text-[#292B60] hover:bg-white/90"
                >
                  <Home className="mr-2 h-5 w-5" />
                  Volver al inicio
                </Button>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}

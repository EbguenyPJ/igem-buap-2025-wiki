"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, ArrowRight, Home, Volume2, VolumeX } from "lucide-react";
import { Link } from "react-router-dom";

export default function TochtliStoryPage() {
  const [currentPanel, setCurrentPanel] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(true);

  const panels = [
    {
      title: "El Nacimiento de Tochtli",
      text: "Hace mucho tiempo, entre las faldas del Popocatépetl, nació un conejito llamado Tochtli. Pero no te dejes engañar; no era un conejo cualquiera... su corazón latía al ritmo de la ciencia y la tradición.",
      emoji: "🌋🐰",
      bgColor: "from-orange-200 to-yellow-100",
    },
    {
      title: "El Llamado del Volcán",
      text: "Una noche tranquila a lo lejos escuchó un susurro en el aire proveniente del interior del Popocatépetl. '¡Tochtli!' le gritaba, 'el aliento del mundo está en peligro… los pulmones de muchos no pueden respirar por sí solos.'",
      emoji: "💨🌙",
      bgColor: "from-blue-200 to-purple-100",
    },
    {
      title: "Buscando Ayuda",
      text: "Tochtli sorprendido por esta noticia corrió a buscar ayuda, la cual encontraría en el equipo de iGEM-BUAP. '¡AYUDA! ¡AYUDA! El aliento de muchas personas está en peligro.' '¿Y si pudiéramos crear algo… pero para los pulmones?'",
      emoji: "🔬🧪",
      bgColor: "from-green-200 to-teal-100",
    },
    {
      title: "La Solución",
      text: "Es así que desde Puebla para el mundo, con biología sintética, diseñamos una forma de producirlo en el laboratorio. Seguro, funcional. Para que así nadie tenga que sufrir por no poder respirar.",
      emoji: "🌍💙",
      bgColor: "from-indigo-200 to-blue-100",
    },
  ];

  const nextPanel = () => {
    if (currentPanel < panels.length - 1) {
      setCurrentPanel(currentPanel + 1);
    }
  };

  const prevPanel = () => {
    if (currentPanel > 0) {
      setCurrentPanel(currentPanel - 1);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FFFAF5] via-white to-[#B8C8E8]/30">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-[#B8C8E8]/20 bg-white/95 backdrop-blur-md">
        <div className="container mx-auto flex items-center justify-between px-4 py-4">
          <Link
            href="/"
            className="flex items-center space-x-3 transition-opacity hover:opacity-80"
          >
            <ArrowLeft className="h-6 w-6 text-[#292B60]" />
            <span className="font-semibold text-[#292B60]">Volver al inicio</span>
          </Link>

          <div className="flex items-center space-x-3">
            <img src="/igem-buap-logo.png" alt="iGEM BUAP Logo" width={40} height={40} />
            <h1 className="text-2xl font-bold text-[#292B60]">La Historia de Tochtli</h1>
          </div>

          <button
            onClick={() => setSoundEnabled(!soundEnabled)}
            className="rounded-full bg-[#292B60]/10 p-2 transition-colors hover:bg-[#292B60]/20"
          >
            {soundEnabled ? (
              <Volume2 className="h-5 w-5 text-[#292B60]" />
            ) : (
              <VolumeX className="h-5 w-5 text-[#292B60]" />
            )}
          </button>
        </div>
      </header>

      {/* Comic Panel */}
      <main className="container mx-auto px-4 py-8">
        <div className="mx-auto max-w-4xl">
          {/* Panel Counter */}
          <div className="mb-8 text-center">
            <div className="inline-flex items-center space-x-2 rounded-full border border-[#B8C8E8]/20 bg-white px-6 py-2 shadow-lg">
              <span className="font-semibold text-[#292B60]">
                Panel {currentPanel + 1} de {panels.length}
              </span>
            </div>
          </div>

          {/* Main Comic Panel */}
          <Card
            className={`border-4 border-[#292B60] bg-gradient-to-br shadow-2xl ${panels[currentPanel].bgColor} relative min-h-[600px] overflow-hidden`}
          >
            <CardContent className="h-full p-0">
              {/* Comic Panel Content */}
              <div className="relative flex h-full flex-col">
                {/* Title Bubble */}
                <div className="absolute top-6 right-6 left-6 z-10">
                  <div className="relative rounded-2xl border-2 border-[#292B60] bg-white p-4 shadow-lg">
                    <h2 className="text-center text-2xl font-bold text-[#292B60]">
                      {panels[currentPanel].title}
                    </h2>
                    {/* Speech bubble tail */}
                    <div className="absolute -bottom-3 left-1/2 h-0 w-0 -translate-x-1/2 transform border-t-[15px] border-r-[15px] border-l-[15px] border-t-white border-r-transparent border-l-transparent"></div>
                    <div className="absolute -bottom-4 left-1/2 h-0 w-0 -translate-x-1/2 transform border-t-[17px] border-r-[17px] border-l-[17px] border-t-[#292B60] border-r-transparent border-l-transparent"></div>
                  </div>
                </div>

                {/* Character Area */}
                <div className="flex flex-1 items-center justify-center pt-32 pb-32">
                  <div className="text-center">
                    <div className="mb-8 animate-bounce text-9xl">{panels[currentPanel].emoji}</div>
                  </div>
                </div>

                {/* Text Bubble */}
                <div className="absolute right-6 bottom-6 left-6">
                  <div className="relative rounded-2xl border-2 border-[#292B60] bg-white p-6 shadow-lg">
                    <p className="text-center text-lg leading-relaxed text-[#292B60]">
                      {panels[currentPanel].text}
                    </p>
                    {/* Speech bubble tail pointing up */}
                    <div className="absolute -top-3 left-1/2 h-0 w-0 -translate-x-1/2 transform border-r-[15px] border-b-[15px] border-l-[15px] border-r-transparent border-b-white border-l-transparent"></div>
                    <div className="absolute -top-4 left-1/2 h-0 w-0 -translate-x-1/2 transform border-r-[17px] border-b-[17px] border-l-[17px] border-r-transparent border-b-[#292B60] border-l-transparent"></div>
                  </div>
                </div>

                {/* Talavera Pattern Decoration */}
                <div
                  className="pointer-events-none absolute inset-0 opacity-5"
                  style={{
                    backgroundImage: `url('/talavera-background.jpg')`,
                    backgroundSize: "200px",
                    backgroundRepeat: "repeat",
                  }}
                />
              </div>
            </CardContent>
          </Card>

          {/* Navigation */}
          <div className="mt-8 flex items-center justify-between">
            <Button
              onClick={prevPanel}
              disabled={currentPanel === 0}
              className="rounded-full bg-[#292B60] px-6 py-3 text-white hover:bg-[#292B60]/90 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <ArrowLeft className="mr-2 h-5 w-5" />
              Anterior
            </Button>

            <div className="flex space-x-2">
              {panels.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentPanel(index)}
                  className={`h-4 w-4 rounded-full transition-all ${
                    index === currentPanel
                      ? "scale-125 bg-[#292B60]"
                      : "bg-[#B8C8E8] hover:bg-[#292B60]/50"
                  }`}
                />
              ))}
            </div>

            <Button
              onClick={nextPanel}
              disabled={currentPanel === panels.length - 1}
              className="rounded-full bg-[#292B60] px-6 py-3 text-white hover:bg-[#292B60]/90 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Siguiente
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>

          {/* Final Message */}
          {currentPanel === panels.length - 1 && (
            <div className="mt-12 text-center">
              <Card className="border-none bg-[#292B60] text-white">
                <CardContent className="p-8">
                  <h3 className="mb-4 text-2xl font-bold">El Legado de Tochtli</h3>
                  <p className="mb-6 text-lg leading-relaxed">
                    Y así, Tochtli se convirtió en el guardián del aliento del mundo, recordándonos
                    que desde la más pequeña madriguera puede surgir una idea capaz de cambiar
                    vidas.
                  </p>
                  <Link href="/">
                    <Button className="rounded-full bg-white px-8 py-3 text-[#292B60] hover:bg-white/90">
                      <Home className="mr-2 h-5 w-5" />
                      Volver al inicio
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

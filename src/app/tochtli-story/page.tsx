"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowLeft, ArrowRight, Home, Volume2, VolumeX } from "lucide-react"
import { Link } from "react-router-dom"
import iGemLogo from "@/assets/images/hp-images/igem-buap-logo.png"

export default function TochtliStoryPage() {
  const [currentPanel, setCurrentPanel] = useState(0)
  const [soundEnabled, setSoundEnabled] = useState(true)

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
  ]

  const nextPanel = () => {
    if (currentPanel < panels.length - 1) {
      setCurrentPanel(currentPanel + 1)
    }
  }

  const prevPanel = () => {
    if (currentPanel > 0) {
      setCurrentPanel(currentPanel - 1)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FFFAF5] via-white to-[#B8C8E8]/30">
      {/* Header */}
      <header className="bg-white/95 backdrop-blur-md border-b border-[#B8C8E8]/20 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-3 hover:opacity-80 transition-opacity">
            <ArrowLeft className="w-6 h-6 text-[#292B60]" />
            <span className="text-[#292B60] font-semibold">Volver al inicio</span>
          </Link>

          <div className="flex items-center space-x-3">
            <img src={iGemLogo} alt="iGEM BUAP Logo" width={40} height={40} />
            <h1 className="text-2xl font-bold text-[#292B60]">La Historia de Tochtli</h1>
          </div>

          <button
            onClick={() => setSoundEnabled(!soundEnabled)}
            className="p-2 rounded-full bg-[#292B60]/10 hover:bg-[#292B60]/20 transition-colors"
          >
            {soundEnabled ? (
              <Volume2 className="w-5 h-5 text-[#292B60]" />
            ) : (
              <VolumeX className="w-5 h-5 text-[#292B60]" />
            )}
          </button>
        </div>
      </header>

      {/* Comic Panel */}
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Panel Counter */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center space-x-2 bg-white rounded-full px-6 py-2 shadow-lg border border-[#B8C8E8]/20">
              <span className="text-[#292B60] font-semibold">
                Panel {currentPanel + 1} de {panels.length}
              </span>
            </div>
          </div>

          {/* Main Comic Panel */}
          <Card
            className={`border-4 border-[#292B60] shadow-2xl bg-gradient-to-br ${panels[currentPanel].bgColor} min-h-[600px] relative overflow-hidden`}
          >
            <CardContent className="p-0 h-full">
              {/* Comic Panel Content */}
              <div className="relative h-full flex flex-col">
                {/* Title Bubble */}
                <div className="absolute top-6 left-6 right-6 z-10">
                  <div className="bg-white rounded-2xl p-4 shadow-lg border-2 border-[#292B60] relative">
                    <h2 className="text-2xl font-bold text-[#292B60] text-center">{panels[currentPanel].title}</h2>
                    {/* Speech bubble tail */}
                    <div className="absolute -bottom-3 left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-[15px] border-r-[15px] border-t-[15px] border-l-transparent border-r-transparent border-t-white"></div>
                    <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-[17px] border-r-[17px] border-t-[17px] border-l-transparent border-r-transparent border-t-[#292B60]"></div>
                  </div>
                </div>

                {/* Character Area */}
                <div className="flex-1 flex items-center justify-center pt-32 pb-32">
                  <div className="text-center">
                    <div className="text-9xl mb-8 animate-bounce">{panels[currentPanel].emoji}</div>
                  </div>
                </div>

                {/* Text Bubble */}
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-[#292B60] relative">
                    <p className="text-lg text-[#292B60] leading-relaxed text-center">{panels[currentPanel].text}</p>
                    {/* Speech bubble tail pointing up */}
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-[15px] border-r-[15px] border-b-[15px] border-l-transparent border-r-transparent border-b-white"></div>
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-[17px] border-r-[17px] border-b-[17px] border-l-transparent border-r-transparent border-b-[#292B60]"></div>
                  </div>
                </div>

                {/* Talavera Pattern Decoration */}
                <div
                  className="absolute inset-0 opacity-5 pointer-events-none"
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
          <div className="flex items-center justify-between mt-8">
            <Button
              onClick={prevPanel}
              disabled={currentPanel === 0}
              className="bg-[#292B60] hover:bg-[#292B60]/90 text-white px-6 py-3 rounded-full disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Anterior
            </Button>

            <div className="flex space-x-2">
              {panels.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentPanel(index)}
                  className={`w-4 h-4 rounded-full transition-all ${
                    index === currentPanel ? "bg-[#292B60] scale-125" : "bg-[#B8C8E8] hover:bg-[#292B60]/50"
                  }`}
                />
              ))}
            </div>

            <Button
              onClick={nextPanel}
              disabled={currentPanel === panels.length - 1}
              className="bg-[#292B60] hover:bg-[#292B60]/90 text-white px-6 py-3 rounded-full disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Siguiente
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </div>

          {/* Final Message */}
          {currentPanel === panels.length - 1 && (
            <div className="mt-12 text-center">
              <Card className="bg-[#292B60] text-white border-none">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold mb-4">El Legado de Tochtli</h3>
                  <p className="text-lg leading-relaxed mb-6">
                    Y así, Tochtli se convirtió en el guardián del aliento del mundo, recordándonos que desde la más
                    pequeña madriguera puede surgir una idea capaz de cambiar vidas.
                  </p>
                  <Link to="/">
                    <Button className="bg-white text-[#292B60] hover:bg-white/90 px-8 py-3 rounded-full">
                      <Home className="w-5 h-5 mr-2" />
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
  )
}

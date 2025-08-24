import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Clock, Lightbulb, Users, Award } from "lucide-react"

export function Historia() {
  return (
    <div className="min-h-screen bg-white font-nunito">
      {/* Header Section with Background Image and Gradient Overlay */}
      <div className="relative w-full">
        {/* Background Image with Gradient Overlay */}
        <div className="relative w-full bg-cover bg-center bg-no-repeat" style={{ backgroundImage: 'url("/buap-puebla/BUAP1.png")' }}>
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#1d2f57] via-[#1d2f57]/80 to-[#6b7fdd]/70"></div>
          
          {/* Content */}
          <div className="relative z-10 text-white py-12 md:py-16 px-4 w-full">
            <div className="w-full px-4 md:px-8">
              <div className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-6">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 md:w-24 md:h-24 bg-white/20 rounded-full flex items-center justify-center">
                    <Clock className="w-8 h-8 md:w-12 md:h-12 text-white" />
                  </div>
                </div>
                <div className="text-center md:text-left">
                  <h1 className="text-3xl md:text-6xl font-poppins font-semibold uppercase tracking-wider">HISTORIA</h1>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* White Background Under Gradient */}
        <div className="bg-white h-1 w-full"></div>
      </div>

      {/* Main Content Container */}
      <div className="w-full px-4 md:px-8 pt-6 pb-6 bg-white flex-1">
        {/* Main Content */}
        <div>
          <div className="prose max-w-none font-nunito">
            
            {/* Hero Introduction */}
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 md:p-8 rounded-lg mb-6 md:mb-10">
              <h2 className="text-2xl md:text-3xl font-poppins font-semibold text-[#292B60] mb-4 md:mb-6">EL INICIO DE NUESTRA HISTORIA</h2>
              <p className="text-base md:text-xl text-gray-700 leading-relaxed font-nunito">
                <strong>14 de noviembre de 2024</strong> - A mediados de noviembre de 2024 (exactamente el 14 de noviembre), un grupo de estudiantes (voluntarios del laboratorio central de investigación de la Facultad de Medicina), con una meta en común.
              </p>
            </div>

            {/* Timeline Cards */}
            <div className="grid gap-4 md:gap-8 mb-6 md:mb-10">
              
              {/* Card 1: El Sueño */}
              <div className="bg-white border border-gray-200 rounded-lg p-4 md:p-8 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex flex-col md:flex-row items-start space-y-4 md:space-y-0 md:space-x-6">
                  <div className="bg-[#292B60] text-white rounded-full p-3 flex-shrink-0 mx-auto md:mx-0">
                    <Lightbulb className="w-6 h-6" />
                  </div>
                  <div className="flex-1 text-center md:text-left">
                    <h3 className="text-xl md:text-2xl font-poppins font-semibold text-[#292B60] mb-3 md:mb-4">El Sueño Nace</h3>
                    <p className="text-gray-700 leading-relaxed font-nunito mb-3 md:mb-4 text-sm md:text-lg">
                      Animados por la curiosidad y el deseo de aprender, decidieron aportar al mundo un proyecto que trascendiera. 
                      Nació entonces la iniciativa de formar parte de iGEM.
                    </p>
                    <div className="bg-blue-50 p-3 md:p-4 rounded-lg">
                      <p className="text-xs md:text-sm text-[#292B60] font-medium italic">
                        "Un espacio donde ciencia y creatividad convergen para materializar ideas"
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card 2: La Búsqueda */}
              <div className="bg-white border border-gray-200 rounded-lg p-4 md:p-8 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex flex-col md:flex-row items-start space-y-4 md:space-y-0 md:space-x-6">
                  <div className="bg-[#292B60] text-white rounded-full p-3 flex-shrink-0 mx-auto md:mx-0">
                    <Users className="w-6 h-6" />
                  </div>
                  <div className="flex-1 text-center md:text-left">
                    <h3 className="text-xl md:text-2xl font-poppins font-semibold text-[#292B60] mb-3 md:mb-4">La Búsqueda del Propósito</h3>
                    <p className="text-gray-700 leading-relaxed font-nunito mb-3 md:mb-4 text-sm md:text-lg">
                      Desde el inicio, tuvimos claro que queríamos abordar una problemática médica real, algo que tocara vidas. Mediante una lluvia de ideas y discusión de la revisión bibliográfica, llegamos al <strong>surfactante pulmonar</strong>: una molécula vital, compleja y muchas veces inaccesible para quienes más la necesitan.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
                      <div className="bg-red-50 p-3 md:p-4 rounded-lg">
                        <h4 className="font-semibold text-red-800 mb-2 text-sm md:text-lg">Problemática Real</h4>
                        <p className="text-xs md:text-base text-red-700">Enfermedades respiratorias que afectan vidas</p>
                      </div>
                      <div className="bg-green-50 p-3 md:p-4 rounded-lg">
                        <h4 className="font-semibold text-green-800 mb-2 text-sm md:text-lg">Solución Innovadora</h4>
                        <p className="text-xs md:text-base text-green-700">Surfactante pulmonar accesible</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card 3: El Objetivo */}
              <div className="bg-white border border-gray-200 rounded-lg p-4 md:p-8 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex flex-col md:flex-row items-start space-y-4 md:space-y-0 md:space-x-6">
                  <div className="bg-[#292B60] text-white rounded-full p-3 flex-shrink-0 mx-auto md:mx-0">
                    <Award className="w-6 h-6" />
                  </div>
                  <div className="flex-1 text-center md:text-left">
                    <h3 className="text-xl md:text-2xl font-poppins font-semibold text-[#292B60] mb-3 md:mb-4">El Objetivo</h3>
                    <p className="text-gray-700 leading-relaxed font-nunito mb-4 md:mb-6 text-sm md:text-lg">
                      Nuestro objetivo fue claro en ese momento: diseñar una alternativa accesible y eficaz que pudiera marcar la diferencia en el tratamiento de enfermedades respiratorias.
                    </p>
                    <p className="text-gray-700 leading-relaxed font-nunito text-sm md:text-lg">
                      Este proyecto no solo nació de una inquietud científica, sino también de un profundo deseo de aportar algo significativo a nuestra comunidad.
                    </p>
                  </div>
                </div>
              </div>

            </div>

            {/* Nuestra Filosofía - Redesigned */}
            <div className="bg-white rounded-2xl p-6 md:p-10 shadow-2xl border border-gray-100">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 md:w-24 md:h-24 bg-gradient-to-br from-[#667eea] to-[#764ba2] rounded-full mb-4 md:mb-6 shadow-lg">
                  <Clock className="w-6 h-6 md:w-10 md:h-10 text-white" />
                </div>
                <h3 className="text-2xl md:text-4xl font-poppins font-semibold mb-4 md:mb-6 text-[#292B60]">Nuestra Filosofía</h3>
                <div className="w-24 md:w-32 h-1 bg-gradient-to-r from-[#667eea] to-[#764ba2] mx-auto mb-6 md:mb-8 rounded-full"></div>
                <blockquote className="text-base md:text-xl leading-relaxed font-nunito italic text-gray-700 max-w-4xl mx-auto">
                  "Sostenemos que cuando la ciencia se hace con el corazón, se convierte en aliento para quien lo necesita."
                </blockquote>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  )
}
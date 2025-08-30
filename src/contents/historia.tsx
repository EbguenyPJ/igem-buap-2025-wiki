import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Clock, Lightbulb, Users, Award } from "lucide-react";

export function Historia() {
  return (
    <div className="font-nunito min-h-screen bg-white">
      {/* Header Section with Background Image and Gradient Overlay */}
      <div className="relative w-full">
        {/* Background Image with Gradient Overlay */}
        <div className="relative w-full bg-cover bg-center bg-no-repeat">
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#1d2f57] via-[#1d2f57]/80 to-[#6b7fdd]/70"></div>

          {/* Content */}
          <div className="relative z-10 w-full px-4 py-12 text-white md:py-16">
            <div className="w-full px-4 md:px-8">
              <div className="flex flex-col items-center space-y-4 md:flex-row md:space-y-0 md:space-x-6">
                <div className="flex-shrink-0">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/20 md:h-24 md:w-24">
                    <Clock className="h-8 w-8 text-white md:h-12 md:w-12" />
                  </div>
                </div>
                <div className="text-center md:text-left">
                  <h1 className="font-poppins text-3xl font-semibold tracking-wider uppercase md:text-6xl">
                    HISTORIA
                  </h1>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* White Background Under Gradient */}
        <div className="h-1 w-full bg-white"></div>
      </div>

      {/* Main Content Container */}
      <div className="w-full flex-1 bg-white px-4 pt-6 pb-6 md:px-8">
        {/* Main Content */}
        <div>
          <div className="prose font-nunito max-w-none">
            {/* Hero Introduction */}
            <div className="mb-6 rounded-lg bg-gradient-to-r from-blue-50 to-indigo-50 p-4 md:mb-10 md:p-8">
              <h2 className="font-poppins mb-4 text-2xl font-semibold text-[#292B60] md:mb-6 md:text-3xl">
                EL INICIO DE NUESTRA HISTORIA
              </h2>
              <p className="font-nunito text-base leading-relaxed text-gray-700 md:text-xl">
                <strong>14 de noviembre de 2024</strong> - A mediados de noviembre de 2024
                (exactamente el 14 de noviembre), un grupo de estudiantes (voluntarios del
                laboratorio central de investigación de la Facultad de Medicina), con una meta en
                común.
              </p>
            </div>

            {/* Timeline Cards */}
            <div className="mb-6 grid gap-4 md:mb-10 md:gap-8">
              {/* Card 1: El Sueño */}
              <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-md md:p-8">
                <div className="flex flex-col items-start space-y-4 md:flex-row md:space-y-0 md:space-x-6">
                  <div className="mx-auto flex-shrink-0 rounded-full bg-[#292B60] p-3 text-white md:mx-0">
                    <Lightbulb className="h-6 w-6" />
                  </div>
                  <div className="flex-1 text-center md:text-left">
                    <h3 className="font-poppins mb-3 text-xl font-semibold text-[#292B60] md:mb-4 md:text-2xl">
                      El Sueño Nace
                    </h3>
                    <p className="font-nunito mb-3 text-sm leading-relaxed text-gray-700 md:mb-4 md:text-lg">
                      Animados por la curiosidad y el deseo de aprender, decidieron aportar al mundo
                      un proyecto que trascendiera. Nació entonces la iniciativa de formar parte de
                      iGEM.
                    </p>
                    <div className="rounded-lg bg-blue-50 p-3 md:p-4">
                      <p className="text-xs font-medium text-[#292B60] italic md:text-sm">
                        "Un espacio donde ciencia y creatividad convergen para materializar ideas"
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card 2: La Búsqueda */}
              <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-md md:p-8">
                <div className="flex flex-col items-start space-y-4 md:flex-row md:space-y-0 md:space-x-6">
                  <div className="mx-auto flex-shrink-0 rounded-full bg-[#292B60] p-3 text-white md:mx-0">
                    <Users className="h-6 w-6" />
                  </div>
                  <div className="flex-1 text-center md:text-left">
                    <h3 className="font-poppins mb-3 text-xl font-semibold text-[#292B60] md:mb-4 md:text-2xl">
                      La Búsqueda del Propósito
                    </h3>
                    <p className="font-nunito mb-3 text-sm leading-relaxed text-gray-700 md:mb-4 md:text-lg">
                      Desde el inicio, tuvimos claro que queríamos abordar una problemática médica
                      real, algo que tocara vidas. Mediante una lluvia de ideas y discusión de la
                      revisión bibliográfica, llegamos al <strong>surfactante pulmonar</strong>: una
                      molécula vital, compleja y muchas veces inaccesible para quienes más la
                      necesitan.
                    </p>
                    <div className="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4">
                      <div className="rounded-lg bg-red-50 p-3 md:p-4">
                        <h4 className="mb-2 text-sm font-semibold text-red-800 md:text-lg">
                          Problemática Real
                        </h4>
                        <p className="text-xs text-red-700 md:text-base">
                          Enfermedades respiratorias que afectan vidas
                        </p>
                      </div>
                      <div className="rounded-lg bg-green-50 p-3 md:p-4">
                        <h4 className="mb-2 text-sm font-semibold text-green-800 md:text-lg">
                          Solución Innovadora
                        </h4>
                        <p className="text-xs text-green-700 md:text-base">
                          Surfactante pulmonar accesible
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card 3: El Objetivo */}
              <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-md md:p-8">
                <div className="flex flex-col items-start space-y-4 md:flex-row md:space-y-0 md:space-x-6">
                  <div className="mx-auto flex-shrink-0 rounded-full bg-[#292B60] p-3 text-white md:mx-0">
                    <Award className="h-6 w-6" />
                  </div>
                  <div className="flex-1 text-center md:text-left">
                    <h3 className="font-poppins mb-3 text-xl font-semibold text-[#292B60] md:mb-4 md:text-2xl">
                      El Objetivo
                    </h3>
                    <p className="font-nunito mb-4 text-sm leading-relaxed text-gray-700 md:mb-6 md:text-lg">
                      Nuestro objetivo fue claro en ese momento: diseñar una alternativa accesible y
                      eficaz que pudiera marcar la diferencia en el tratamiento de enfermedades
                      respiratorias.
                    </p>
                    <p className="font-nunito text-sm leading-relaxed text-gray-700 md:text-lg">
                      Este proyecto no solo nació de una inquietud científica, sino también de un
                      profundo deseo de aportar algo significativo a nuestra comunidad.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Nuestra Filosofía - Redesigned */}
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-2xl md:p-10">
              <div className="text-center">
                <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#667eea] to-[#764ba2] shadow-lg md:mb-6 md:h-24 md:w-24">
                  <Clock className="h-6 w-6 text-white md:h-10 md:w-10" />
                </div>
                <h3 className="font-poppins mb-4 text-2xl font-semibold text-[#292B60] md:mb-6 md:text-4xl">
                  Nuestra Filosofía
                </h3>
                <div className="mx-auto mb-6 h-1 w-24 rounded-full bg-gradient-to-r from-[#667eea] to-[#764ba2] md:mb-8 md:w-32"></div>
                <blockquote className="font-nunito mx-auto max-w-4xl text-base leading-relaxed text-gray-700 italic md:text-xl">
                  "Sostenemos que cuando la ciencia se hace con el corazón, se convierte en aliento
                  para quien lo necesita."
                </blockquote>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Heart, Users, Target, Star } from "lucide-react";

export function Nosotros() {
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
                    <Heart className="h-8 w-8 text-white md:h-12 md:w-12" />
                  </div>
                </div>
                <div className="text-center md:text-left">
                  <h1 className="font-poppins text-3xl font-semibold tracking-wider uppercase md:text-6xl">
                    NOSOTROS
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
            {/* Bioética Section - Redesigned */}
            <div className="mb-6 rounded-2xl border border-gray-100 bg-white p-6 shadow-2xl md:mb-10 md:p-10">
              <div className="mb-6 text-center md:mb-10">
                <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#667eea] to-[#764ba2] shadow-lg md:mb-6 md:h-24 md:w-24">
                  <span className="text-2xl md:text-4xl">🧬</span>
                </div>
                <h2 className="font-poppins mb-3 text-2xl font-semibold text-[#292B60] md:mb-4 md:text-4xl">
                  Bioética
                </h2>
                <div className="mx-auto mb-4 h-1 w-24 rounded-full bg-gradient-to-r from-[#667eea] to-[#764ba2] md:mb-6 md:w-32"></div>
                <p className="font-nunito mx-auto max-w-3xl text-base leading-relaxed text-gray-700 md:text-xl">
                  Los tres valores que nos definen son: Sostenibilidad, solidaridad y servicio
                </p>
              </div>

              <div className="mb-6 text-center md:mb-8">
                <h3 className="font-poppins text-xl font-semibold text-[#292B60] md:text-2xl">
                  🧬Ética de Trabajo
                </h3>
              </div>

              {/* Three Core Values Cards */}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-8">
                <div className="group relative">
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-emerald-400 to-emerald-600 opacity-0 transition-opacity duration-300 group-hover:opacity-10"></div>
                  <div className="relative rounded-2xl border-l-4 border-emerald-500 bg-gray-50 p-4 transition-all duration-300 hover:shadow-lg md:p-8">
                    <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 md:mb-6 md:h-16 md:w-16">
                      <span className="text-2xl md:text-3xl">🌱</span>
                    </div>
                    <h3 className="font-poppins mb-3 text-center text-lg font-semibold text-emerald-800 md:mb-4 md:text-2xl">
                      Sostenibilidad
                    </h3>
                  </div>
                </div>

                <div className="group relative">
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-400 to-blue-600 opacity-0 transition-opacity duration-300 group-hover:opacity-10"></div>
                  <div className="relative rounded-2xl border-l-4 border-blue-500 bg-gray-50 p-4 transition-all duration-300 hover:shadow-lg md:p-8">
                    <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 md:mb-6 md:h-16 md:w-16">
                      <span className="text-2xl md:text-3xl">🤝</span>
                    </div>
                    <h3 className="font-poppins mb-3 text-center text-lg font-semibold text-blue-800 md:mb-4 md:text-2xl">
                      Solidaridad
                    </h3>
                  </div>
                </div>

                <div className="group relative">
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-purple-400 to-purple-600 opacity-0 transition-opacity duration-300 group-hover:opacity-10"></div>
                  <div className="relative rounded-2xl border-l-4 border-purple-500 bg-gray-50 p-4 transition-all duration-300 hover:shadow-lg md:p-8">
                    <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-purple-100 md:mb-6 md:h-16 md:w-16">
                      <span className="text-2xl md:text-3xl">💝</span>
                    </div>
                    <h3 className="font-poppins mb-3 text-center text-lg font-semibold text-purple-800 md:mb-4 md:text-2xl">
                      Servicio
                    </h3>
                  </div>
                </div>
              </div>
            </div>

            {/* Principios Fundamentales */}
            <div className="mb-6 rounded-lg border border-gray-200 bg-white p-4 shadow-sm md:mb-8 md:p-8">
              <div className="flex flex-col items-start space-y-4 md:flex-row md:space-y-0 md:space-x-6">
                <div className="mx-auto flex-shrink-0 rounded-full bg-[#292B60] p-3 text-white md:mx-0">
                  <Target className="h-6 w-6" />
                </div>
                <div className="flex-1 text-center md:text-left">
                  <h3 className="font-poppins mb-4 text-xl font-semibold text-[#292B60] md:mb-6 md:text-2xl">
                    1. Principios Fundamentales
                  </h3>

                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
                    <div className="rounded-lg bg-blue-50 p-4 md:p-6">
                      <h4 className="font-poppins mb-2 text-sm font-semibold text-blue-800 md:mb-3 md:text-base">
                        Misión
                      </h4>
                      <p className="font-nunito text-xs leading-relaxed text-blue-700 md:text-sm">
                        Sintetizar un surfactante pulmonar para minimizar el coste monetario y sea
                        accesible para la población general, reduciendo la huella ambiental e
                        impactando positivamente en la salud pública.
                      </p>
                    </div>
                    <div className="rounded-lg bg-green-50 p-4 md:p-6">
                      <h4 className="font-poppins mb-2 text-sm font-semibold text-green-800 md:mb-3 md:text-base">
                        Visión
                      </h4>
                      <p className="font-nunito text-xs leading-relaxed text-green-700 md:text-sm">
                        Fomentar la creación de proyectos de investigación a largo plazo con enfoque
                        en la innovación con conciencia social y ambiental para dar solución a
                        problemáticas de salud humana.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Valores Éticos */}
            <div className="mb-6 rounded-lg border border-gray-200 bg-white p-4 shadow-sm md:mb-8 md:p-8">
              <div className="flex flex-col items-start space-y-4 md:flex-row md:space-y-0 md:space-x-6">
                <div className="mx-auto flex-shrink-0 rounded-full bg-[#292B60] p-3 text-white md:mx-0">
                  <Heart className="h-6 w-6" />
                </div>
                <div className="flex-1 text-center md:text-left">
                  <h3 className="font-poppins mb-4 text-xl font-semibold text-[#292B60] md:mb-6 md:text-2xl">
                    2. Valores Éticos Aplicados
                  </h3>

                  <div className="space-y-4 md:space-y-6">
                    {/* Sostenibilidad */}
                    <div className="border-l-4 border-green-400 pl-4 md:pl-6">
                      <h4 className="font-poppins mb-2 text-lg font-semibold text-green-800 md:mb-3 md:text-xl">
                        A. Sostenibilidad
                      </h4>
                      <ul className="font-nunito space-y-2 text-sm text-gray-700 md:text-base">
                        <li>
                          <strong>Diseño sustentable:</strong> Desarrollo de productos sintéticos
                          con ciclos de vida de bajo desperdicio y menor uso de recursos de origen
                          animal.
                        </li>
                        <li>
                          <strong>Cumplimiento normativo:</strong> Adhesión a normativas ambientales
                          nacionales e internacionales.
                        </li>
                      </ul>
                    </div>

                    {/* Solidaridad */}
                    <div className="border-l-4 border-blue-400 pl-4 md:pl-6">
                      <h4 className="font-poppins mb-2 text-lg font-semibold text-blue-800 md:mb-3 md:text-xl">
                        B. Solidaridad
                      </h4>
                      <ul className="font-nunito space-y-2 text-sm text-gray-700 md:text-base">
                        <li>
                          <strong>Colaboración científica:</strong> Promover el acceso al
                          conocimiento y la cooperación entre instituciones, investigadores y
                          comunidades a nivel global.
                        </li>
                        <li>
                          <strong>Igualdad interna:</strong> Garantizar un entorno laboral
                          inclusivo, justo y respetuoso.
                        </li>
                        <li>
                          <strong>Compromiso comunitario:</strong> Trabajar con comunidades locales
                          para asegurar que los objetivos respondan a necesidades plausibles y
                          éticas.
                        </li>
                        <li>
                          <strong>Educación:</strong> Participar en actividades para compartir
                          conocimiento con sectores vulnerables y fomentar la investigación y
                          divulgación científica.
                        </li>
                        <li>
                          <strong>Producto que sea accesible para todas las personas:</strong>{" "}
                          (Económicamente)
                        </li>
                      </ul>
                    </div>

                    {/* Servicio */}
                    <div className="border-l-4 border-purple-400 pl-4 md:pl-6">
                      <h4 className="font-poppins mb-2 text-lg font-semibold text-purple-800 md:mb-3 md:text-xl">
                        C. Servicio
                      </h4>
                      <ul className="font-nunito space-y-2 text-sm text-gray-700 md:text-base">
                        <li>
                          <strong>Bienestar común:</strong> Nuestro proyecto tiene el propósito
                          claro de mejorar la salud y la calidad de vida.
                        </li>
                        <li>
                          <strong>Transparencia y rendición de cuentas:</strong> Reporte ético y
                          abierto de actividades, procesos y resultados.
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Perspectivas a Futuro */}
            <div className="mb-6 rounded-lg border border-gray-200 bg-white p-4 shadow-sm md:mb-8 md:p-8">
              <div className="flex flex-col items-start space-y-4 md:flex-row md:space-y-0 md:space-x-6">
                <div className="mx-auto flex-shrink-0 rounded-full bg-[#292B60] p-3 text-white md:mx-0">
                  <Star className="h-6 w-6" />
                </div>
                <div className="flex-1 text-center md:text-left">
                  <h3 className="font-poppins mb-4 text-xl font-semibold text-[#292B60] md:mb-6 md:text-2xl">
                    Perspectivas a Futuro
                  </h3>

                  <div className="font-nunito space-y-4 text-gray-700 md:space-y-6">
                    <p className="text-sm leading-relaxed md:text-base">
                      El uso del surfactante pulmonar sintético representa un avance significativo
                      con amplias repercusiones sociales, éticas, humanitarias y políticas. Su
                      disponibilidad puede mejorar sustancialmente la calidad de vida de personas
                      con patologías que predisponen a la fibrosis pulmonar (Enfermedad Pulmonar
                      Obstructiva Crónica (EPOC)) y reducir la mortalidad neonatal por el síndrome
                      de Dificultad Respiratoria Neonatal, al disminuir la presión sobre los
                      sistemas de salud y facilitar la reintegración de los pacientes a su vida
                      cotidiana y laboral.
                    </p>

                    <p className="text-sm leading-relaxed md:text-base">
                      Desde una perspectiva ética, se plantea la necesidad de garantizar el acceso
                      universal a este tratamiento vital, evitando que su distribución se limite a
                      sectores con mayor poder adquisitivo, combatiendo la desigualdad y respetando
                      el derecho constitucional a la salud. En este sentido, el surfactante pulmonar
                      sintético adquiere una importancia crítica en contextos vulnerables, tales
                      como comunidades marginadas, zonas rurales o regiones afectadas por crisis
                      humanitarias, donde puede significar la diferencia entre la vida y la muerte
                      ante casos de insuficiencia respiratoria.
                    </p>

                    <p className="text-sm leading-relaxed md:text-base">
                      Desde el ámbito económico la implementación oportuna del surfactante pulmonar
                      puede contribuir a la reducción de costos a largo plazo, al prevenir
                      complicaciones respiratorias severas que requieren hospitalizaciones
                      prolongadas, ventilación mecánica, cuidados intensivos y tratamientos
                      complejos. A su vez, el fomento de su producción nacional, mediante inversión
                      pública en biotecnología, permitiría disminuir la dependencia de importaciones
                      costosas y aliviaría el gasto estatal de salud.
                    </p>

                    <p className="text-sm leading-relaxed md:text-base">
                      En cuanto al impacto ambiental, el desarrollo de surfactantes sintéticos evita
                      el uso de derivados animales, lo cual reduce la huella ecológica y promueve
                      procesos más sostenibles.
                    </p>

                    <p className="text-sm leading-relaxed md:text-base">
                      Finalmente, desde una perspectiva política, este avance representa una
                      oportunidad para que los gobiernos incorporen el surfactante sintético en sus
                      políticas públicas de salud, priorizando su producción local y promoviendo la
                      equidad en el acceso a tratamientos médicos. Así, el surfactante pulmonar
                      sintético no solo se posiciona como una herramienta médica indispensable, sino
                      también como un recurso estratégico para la salud pública del futuro.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

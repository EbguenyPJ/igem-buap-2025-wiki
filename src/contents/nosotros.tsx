import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Heart, Users, Target, Star } from "lucide-react"

export function Nosotros() {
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
                    <Heart className="w-8 h-8 md:w-12 md:h-12 text-white" />
                  </div>
                </div>
                <div className="text-center md:text-left">
                  <h1 className="text-3xl md:text-6xl font-poppins font-semibold uppercase tracking-wider">NOSOTROS</h1>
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
            
            {/* Bioética Section - Redesigned */}
            <div className="bg-white rounded-2xl p-6 md:p-10 mb-6 md:mb-10 shadow-2xl border border-gray-100">
              <div className="text-center mb-6 md:mb-10">
                <div className="inline-flex items-center justify-center w-16 h-16 md:w-24 md:h-24 bg-gradient-to-br from-[#667eea] to-[#764ba2] rounded-full mb-4 md:mb-6 shadow-lg">
                  <span className="text-2xl md:text-4xl">🧬</span>
                </div>
                <h2 className="text-2xl md:text-4xl font-poppins font-semibold mb-3 md:mb-4 text-[#292B60]">Bioética</h2>
                <div className="w-24 md:w-32 h-1 bg-gradient-to-r from-[#667eea] to-[#764ba2] mx-auto mb-4 md:mb-6 rounded-full"></div>
                <p className="text-base md:text-xl leading-relaxed font-nunito text-gray-700 max-w-3xl mx-auto">
                  Los tres valores que nos definen son: Sostenibilidad, solidaridad y servicio
                </p>
              </div>

              <div className="text-center mb-6 md:mb-8">
                <h3 className="text-xl md:text-2xl font-poppins font-semibold text-[#292B60]">🧬Ética de Trabajo</h3>
              </div>

              {/* Three Core Values Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8">
                <div className="group relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-2xl opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
                  <div className="relative bg-gray-50 p-4 md:p-8 rounded-2xl hover:shadow-lg transition-all duration-300 border-l-4 border-emerald-500">
                    <div className="flex items-center justify-center w-12 h-12 md:w-16 md:h-16 bg-emerald-100 rounded-full mb-4 md:mb-6 mx-auto">
                      <span className="text-2xl md:text-3xl">🌱</span>
                    </div>
                    <h3 className="text-lg md:text-2xl font-poppins font-semibold mb-3 md:mb-4 text-emerald-800 text-center">Sostenibilidad</h3>
                  </div>
                </div>
                
                <div className="group relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-blue-600 rounded-2xl opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
                  <div className="relative bg-gray-50 p-4 md:p-8 rounded-2xl hover:shadow-lg transition-all duration-300 border-l-4 border-blue-500">
                    <div className="flex items-center justify-center w-12 h-12 md:w-16 md:h-16 bg-blue-100 rounded-full mb-4 md:mb-6 mx-auto">
                      <span className="text-2xl md:text-3xl">🤝</span>
                    </div>
                    <h3 className="text-lg md:text-2xl font-poppins font-semibold mb-3 md:mb-4 text-blue-800 text-center">Solidaridad</h3>
                  </div>
                </div>
                
                <div className="group relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-400 to-purple-600 rounded-2xl opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
                  <div className="relative bg-gray-50 p-4 md:p-8 rounded-2xl hover:shadow-lg transition-all duration-300 border-l-4 border-purple-500">
                    <div className="flex items-center justify-center w-12 h-12 md:w-16 md:h-16 bg-purple-100 rounded-full mb-4 md:mb-6 mx-auto">
                      <span className="text-2xl md:text-3xl">💝</span>
                    </div>
                    <h3 className="text-lg md:text-2xl font-poppins font-semibold mb-3 md:mb-4 text-purple-800 text-center">Servicio</h3>
                  </div>
                </div>
              </div>
            </div>

            {/* Principios Fundamentales */}
            <div className="bg-white border border-gray-200 rounded-lg p-4 md:p-8 shadow-sm mb-6 md:mb-8">
              <div className="flex flex-col md:flex-row items-start space-y-4 md:space-y-0 md:space-x-6">
                <div className="bg-[#292B60] text-white rounded-full p-3 flex-shrink-0 mx-auto md:mx-0">
                  <Target className="w-6 h-6" />
                </div>
                <div className="flex-1 text-center md:text-left">
                  <h3 className="text-xl md:text-2xl font-poppins font-semibold text-[#292B60] mb-4 md:mb-6">1. Principios Fundamentales</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                    <div className="bg-blue-50 p-4 md:p-6 rounded-lg">
                      <h4 className="font-poppins font-semibold text-blue-800 mb-2 md:mb-3 text-sm md:text-base">Misión</h4>
                      <p className="text-xs md:text-sm text-blue-700 font-nunito leading-relaxed">
                        Sintetizar un surfactante pulmonar para minimizar el coste monetario y sea accesible para la población general, 
                        reduciendo la huella ambiental e impactando positivamente en la salud pública.
                      </p>
                    </div>
                    <div className="bg-green-50 p-4 md:p-6 rounded-lg">
                      <h4 className="font-poppins font-semibold text-green-800 mb-2 md:mb-3 text-sm md:text-base">Visión</h4>
                      <p className="text-xs md:text-sm text-green-700 font-nunito leading-relaxed">
                        Fomentar la creación de proyectos de investigación a largo plazo con enfoque en la innovación con conciencia social 
                        y ambiental para dar solución a problemáticas de salud humana.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Valores Éticos */}
            <div className="bg-white border border-gray-200 rounded-lg p-4 md:p-8 shadow-sm mb-6 md:mb-8">
              <div className="flex flex-col md:flex-row items-start space-y-4 md:space-y-0 md:space-x-6">
                <div className="bg-[#292B60] text-white rounded-full p-3 flex-shrink-0 mx-auto md:mx-0">
                  <Heart className="w-6 h-6" />
                </div>
                <div className="flex-1 text-center md:text-left">
                  <h3 className="text-xl md:text-2xl font-poppins font-semibold text-[#292B60] mb-4 md:mb-6">2. Valores Éticos Aplicados</h3>
                  
                  <div className="space-y-4 md:space-y-6">
                    {/* Sostenibilidad */}
                    <div className="border-l-4 border-green-400 pl-4 md:pl-6">
                      <h4 className="text-lg md:text-xl font-poppins font-semibold text-green-800 mb-2 md:mb-3">A. Sostenibilidad</h4>
                      <ul className="space-y-2 text-gray-700 font-nunito text-sm md:text-base">
                        <li><strong>Diseño sustentable:</strong> Desarrollo de productos sintéticos con ciclos de vida de bajo desperdicio y menor uso de recursos de origen animal.</li>
                        <li><strong>Cumplimiento normativo:</strong> Adhesión a normativas ambientales nacionales e internacionales.</li>
                      </ul>
                    </div>

                    {/* Solidaridad */}
                    <div className="border-l-4 border-blue-400 pl-4 md:pl-6">
                      <h4 className="text-lg md:text-xl font-poppins font-semibold text-blue-800 mb-2 md:mb-3">B. Solidaridad</h4>
                      <ul className="space-y-2 text-gray-700 font-nunito text-sm md:text-base">
                        <li><strong>Colaboración científica:</strong> Promover el acceso al conocimiento y la cooperación entre instituciones, investigadores y comunidades a nivel global.</li>
                        <li><strong>Igualdad interna:</strong> Garantizar un entorno laboral inclusivo, justo y respetuoso.</li>
                        <li><strong>Compromiso comunitario:</strong> Trabajar con comunidades locales para asegurar que los objetivos respondan a necesidades plausibles y éticas.</li>
                        <li><strong>Educación:</strong> Participar en actividades para compartir conocimiento con sectores vulnerables y fomentar la investigación y divulgación científica.</li>
                        <li><strong>Producto que sea accesible para todas las personas:</strong> (Económicamente)</li>
                      </ul>
                    </div>

                    {/* Servicio */}
                    <div className="border-l-4 border-purple-400 pl-4 md:pl-6">
                      <h4 className="text-lg md:text-xl font-poppins font-semibold text-purple-800 mb-2 md:mb-3">C. Servicio</h4>
                      <ul className="space-y-2 text-gray-700 font-nunito text-sm md:text-base">
                        <li><strong>Bienestar común:</strong> Nuestro proyecto tiene el propósito claro de mejorar la salud y la calidad de vida.</li>
                        <li><strong>Transparencia y rendición de cuentas:</strong> Reporte ético y abierto de actividades, procesos y resultados.</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Perspectivas a Futuro */}
            <div className="bg-white border border-gray-200 rounded-lg p-4 md:p-8 shadow-sm mb-6 md:mb-8">
              <div className="flex flex-col md:flex-row items-start space-y-4 md:space-y-0 md:space-x-6">
                <div className="bg-[#292B60] text-white rounded-full p-3 flex-shrink-0 mx-auto md:mx-0">
                  <Star className="w-6 h-6" />
                </div>
                <div className="flex-1 text-center md:text-left">
                  <h3 className="text-xl md:text-2xl font-poppins font-semibold text-[#292B60] mb-4 md:mb-6">Perspectivas a Futuro</h3>
                  
                  <div className="space-y-4 md:space-y-6 text-gray-700 font-nunito">
                    <p className="leading-relaxed text-sm md:text-base">
                      El uso del surfactante pulmonar sintético representa un avance significativo con amplias repercusiones sociales, éticas, 
                      humanitarias y políticas. Su disponibilidad puede mejorar sustancialmente la calidad de vida de personas con patologías 
                      que predisponen a la fibrosis pulmonar (Enfermedad Pulmonar Obstructiva Crónica (EPOC)) y reducir la mortalidad neonatal 
                      por el síndrome de Dificultad Respiratoria Neonatal, al disminuir la presión sobre los sistemas de salud y facilitar la 
                      reintegración de los pacientes a su vida cotidiana y laboral.
                    </p>

                    <p className="leading-relaxed text-sm md:text-base">
                      Desde una perspectiva ética, se plantea la necesidad de garantizar el acceso universal a este tratamiento vital, evitando 
                      que su distribución se limite a sectores con mayor poder adquisitivo, combatiendo la desigualdad y respetando el derecho 
                      constitucional a la salud. En este sentido, el surfactante pulmonar sintético adquiere una importancia crítica en contextos 
                      vulnerables, tales como comunidades marginadas, zonas rurales o regiones afectadas por crisis humanitarias, donde puede 
                      significar la diferencia entre la vida y la muerte ante casos de insuficiencia respiratoria.
                    </p>

                    <p className="leading-relaxed text-sm md:text-base">
                      Desde el ámbito económico la implementación oportuna del surfactante pulmonar puede contribuir a la reducción de costos a 
                      largo plazo, al prevenir complicaciones respiratorias severas que requieren hospitalizaciones prolongadas, ventilación 
                      mecánica, cuidados intensivos y tratamientos complejos. A su vez, el fomento de su producción nacional, mediante inversión 
                      pública en biotecnología, permitiría disminuir la dependencia de importaciones costosas y aliviaría el gasto estatal de salud.
                    </p>

                    <p className="leading-relaxed text-sm md:text-base">
                      En cuanto al impacto ambiental, el desarrollo de surfactantes sintéticos evita el uso de derivados animales, lo cual reduce 
                      la huella ecológica y promueve procesos más sostenibles.
                    </p>

                    <p className="leading-relaxed text-sm md:text-base">
                      Finalmente, desde una perspectiva política, este avance representa una oportunidad para que los gobiernos incorporen el 
                      surfactante sintético en sus políticas públicas de salud, priorizando su producción local y promoviendo la equidad en el 
                      acceso a tratamientos médicos. Así, el surfactante pulmonar sintético no solo se posiciona como una herramienta médica 
                      indispensable, sino también como un recurso estratégico para la salud pública del futuro.
                    </p>
                  </div>
                </div>
              </div>
            </div>



          </div>
        </div>
      </div>
    </div>
  )
}
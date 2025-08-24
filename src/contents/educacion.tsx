import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { BookOpen, Users, Target, ArrowRight } from "lucide-react"

export function Educacion() {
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
                    <BookOpen className="w-8 h-8 md:w-12 md:h-12 text-white" />
                  </div>
                </div>
                <div className="text-center md:text-left">
                  <h1 className="text-3xl md:text-6xl font-poppins font-semibold uppercase tracking-wider">EDUCACIÓN</h1>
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

              <h2 className="text-2xl md:text-3xl font-poppins font-semibold text-[#292B60] mb-4 md:mb-6 mt-4 md:mt-6">PÚBLICO AL QUE ESTA DIRIGIDO</h2>
              
              <p className="text-sm md:text-lg text-gray-700 mb-4 leading-relaxed font-nunito">
                Nuestro proyecto en iGEM BUAP-Puebla se dirige a personas con deficiencia de surfactante pulmonar, 
                reconociendo que esta deficiencia puede manifestarse en diversas patologías y condiciones, tanto 
                genéticas como adquiridas y afecta diferentes grupos etarios. Encontramos en la literatura que muchas de estas patologías apuntan a mutaciones en las proteínas 
                que componen al surfactante pulmonar (SP-A, SP-B, SP-C y SP-D), especialmente las hidrofobicas 
                SP-B y SP-C causando desordenes que afectan desde neonatos hasta adultos, de modo que detectamos 
                potencial en la proteína SP-B por su impacto terapéutico, dado que estas proteínas son esenciales 
                para reducir la tensión superficial en los alveolos.
              </p>

              <div className="bg-gray-50 p-4 md:p-6 rounded-lg mb-6">
                <blockquote className="border-l-4 border-[#292B60] pl-3 md:pl-4 mb-4 bg-white p-3 md:p-4 rounded">
                  <p className="text-sm md:text-lg text-gray-700 italic leading-relaxed font-nunito">
                    Un estudio de revisión reciente destaca que "mutaciones en los componentes clave del surfactante, incluidas SP‑B y SP‑C, resultan en manifestaciones 
                    clínicas que van desde grave insuficiencia respiratoria neonatal hasta enfermedad pulmonar intersticial 
                    en adultos" (Cooney et al., 2022, p. X).
                  </p>
                </blockquote>

                <p className="text-sm md:text-lg text-gray-700 leading-relaxed font-nunito">
                  Este tipo de estudios, respaldan nuestra decisión de mantener un alcance amplio donde se pueda 
                  desarrollar y comparar las diferencias en expresiones proteicas, procesamiento y plegado según el sistemas desde E. coli, Y. lipolytica y P. pastoris, para potenciar la produccion de proteínas de 
                  surfactante y aportar flexibilidad permitiendo ajustar estrategias terapéuticas segun la patologia 
                  y el perfil del paciente.
                </p>
              </div>

              <div className="text-xs md:text-sm text-gray-600 mb-6 md:mb-10 p-3 md:p-4 bg-blue-50 border-l-4 border-blue-400 rounded">
                <p className="font-semibold mb-1 font-nunito">Referencia:</p>
                <p className="font-nunito leading-relaxed">Cooney, A. L., Wambach, J. A., Sinn, P. L., & McCray Jr, P. B. (2022). Gene therapy potential for 
                genetic disorders of surfactant dysfunction. <em>Frontiers in Genome Editing</em>, 3, 785829. 
                <a href="https://doi.org/10.3389/fgeed.2021.785829" className="text-blue-600 hover:underline break-all">
                  https://doi.org/10.3389/fgeed.2021.785829
                </a></p>
              </div>

              <h2 className="text-2xl md:text-3xl font-poppins font-semibold text-[#292B60] mb-4 md:mb-6 mt-8 md:mt-12">EDUCACIÓN- BORRADOR CON IDEAS</h2>

              <p className="text-sm md:text-lg text-gray-700 mb-4 leading-relaxed font-nunito">
                Como parte del componente de Human Practices, nuestro equipo propone un programa educativo 
                transversal diseñado para acercar la ciencia y la biología sintética a estudiantes y comunidades, 
                utilizando como eje principal nuestro proyecto sobre surfactante pulmonar.
              </p>

              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 md:p-6 rounded-lg mb-6 md:mb-8">
                <p className="text-sm md:text-lg text-gray-700 leading-relaxed font-nunito">
                  Sabemos que muchas instituciones educativas valoran no solo conocer proyectos innovadores, sino 
                  también contar con actividades que estén alineadas con sus planes formativos y aportar algo de 
                  valor a sus estudiantes. Por eso, proponemos generar contenido y experiencias que no solo informen 
                  sobre el surfactante pulmonar, sino que también ayuden a los estudiantes a comprender el método 
                  científico, el pensamiento crítico y la importancia del conocimiento científico en la vida 
                  cotidiana.
                </p>
              </div>

              <p className="text-sm md:text-lg text-gray-700 mb-4 leading-relaxed font-nunito">
                Entre las actividades propuestas se encuentran:
              </p>

              <div className="grid gap-4 md:gap-6 mb-6 md:mb-8">
                <div className="bg-white border border-gray-200 rounded-lg p-4 md:p-6 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex flex-col md:flex-row items-start space-y-3 md:space-y-0 md:space-x-4">
                    <div className="bg-[#292B60] text-white rounded-full p-2 flex-shrink-0 mx-auto md:mx-0">
                      <Users className="w-5 h-5" />
                    </div>
                    <div className="flex-1 text-center md:text-left">
                      <h4 className="text-lg md:text-xl font-poppins font-semibold text-[#292B60] mb-2 md:mb-3">
                        Talleres interactivos en escuelas (primaria a preparatoria)
                      </h4>
                      <p className="text-sm md:text-lg text-gray-700 mb-3 md:mb-4 leading-relaxed font-nunito">
                        donde a través de dinámicas lúdicas, maquetas y experimentos simulados, los estudiantes podrán aprender:
                      </p>
                      <ul className="space-y-2 text-left">
                        <li className="flex items-start text-gray-700 text-sm md:text-lg">
                          <span className="text-[#292B60] mr-2">•</span>
                          ¿Qué es el surfactante pulmonar y por qué es vital para respirar?
                        </li>
                        <li className="flex items-start text-gray-700 text-sm md:text-lg">
                          <span className="text-[#292B60] mr-2">•</span>
                          ¿Cómo funciona el cuerpo humano desde una perspectiva celular?
                        </li>
                        <li className="flex items-start text-gray-700 text-sm md:text-lg">
                          <span className="text-[#292B60] mr-2">•</span>
                          ¿Cómo funciona la biología sintética?
                        </li>
                        <li className="flex items-start text-gray-700 text-sm md:text-lg">
                          <span className="text-[#292B60] mr-2">•</span>
                          ¿Cómo la ciencia puede ayudar a salvar vidas?
                        </li>
                        <li className="flex items-start text-gray-700 text-sm md:text-lg">
                          <span className="text-[#292B60] mr-2">•</span>
                          ¿Cómo utilizar el método científico para resolver un problema en la vida real?
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="bg-white border border-gray-200 rounded-lg p-4 md:p-6 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex flex-col md:flex-row items-start space-y-3 md:space-y-0 md:space-x-4">
                    <div className="bg-[#292B60] text-white rounded-full p-2 flex-shrink-0 mx-auto md:mx-0">
                      <BookOpen className="w-5 h-5" />
                    </div>
                    <div className="flex-1 text-center md:text-left">
                      <h4 className="text-lg md:text-xl font-poppins font-semibold text-[#292B60] mb-2 md:mb-3">
                        Actividades de Laboratorio Educativo
                      </h4>
                      <p className="text-sm md:text-lg text-gray-700 leading-relaxed font-nunito">
                        Como extracción de ADN con materiales caseros, para despertar el interés en la biología molecular 
                        y mostrar la base experimental de nuestro proyecto.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-white border border-gray-200 rounded-lg p-4 md:p-6 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex flex-col md:flex-row items-start space-y-3 md:space-y-0 md:space-x-4">
                    <div className="bg-[#292B60] text-white rounded-full p-2 flex-shrink-0 mx-auto md:mx-0">
                      <ArrowRight className="w-5 h-5" />
                    </div>
                    <div className="flex-1 text-center md:text-left">
                      <h4 className="text-lg md:text-xl font-poppins font-semibold text-[#292B60] mb-2 md:mb-3">
                        Cápsulas Audiovisuales y Material Digital
                      </h4>
                      <p className="text-sm md:text-lg text-gray-700 mb-3 md:mb-4 leading-relaxed font-nunito">
                        Diseñados para redes sociales y plataformas escolares, con un lenguaje accesible y visualmente 
                        atractivo, explicando temas como:
                      </p>
                      <ul className="space-y-2 text-left">
                        <li className="flex items-start text-gray-700 text-sm md:text-lg">
                          <span className="text-[#292B60] mr-2">•</span>
                          ¿Qué hacen los científicos en un laboratorio?
                        </li>
                        <li className="flex items-start text-gray-700 text-sm md:text-lg">
                          <span className="text-[#292B60] mr-2">•</span>
                          ¿Cómo se desarrolla una solución biotecnológica?
                        </li>
                        <li className="flex items-start text-gray-700 text-sm md:text-lg">
                          <span className="text-[#292B60] mr-2">•</span>
                          ¿Qué retos enfrenta la salud respiratoria en el mundo?
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="bg-white border border-gray-200 rounded-lg p-4 md:p-6 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex flex-col md:flex-row items-start space-y-3 md:space-y-0 md:space-x-4">
                    <div className="bg-[#292B60] text-white rounded-full p-2 flex-shrink-0 mx-auto md:mx-0">
                      <Target className="w-5 h-5" />
                    </div>
                    <div className="flex-1 text-center md:text-left">
                      <h4 className="text-lg md:text-xl font-poppins font-semibold text-[#292B60] mb-2 md:mb-3">
                        Charlas y mesas de diálogo con estudiantes de nivel medio superior y universitario
                      </h4>
                      <p className="text-sm md:text-lg text-gray-700 mb-3 md:mb-4 leading-relaxed font-nunito">
                        para hablar sobre:
                      </p>
                      <ul className="space-y-2 text-left">
                        <li className="flex items-start text-gray-700 text-sm md:text-lg">
                          <span className="text-[#292B60] mr-2">•</span>
                          Biotecnología como carrera del futuro.
                        </li>
                        <li className="flex items-start text-gray-700 text-sm md:text-lg">
                          <span className="text-[#292B60] mr-2">•</span>
                          Ética en la ciencia.
                        </li>
                        <li className="flex items-start text-gray-700 text-sm md:text-lg">
                          <span className="text-[#292B60] mr-2">•</span>
                          El rol de la juventud en el desarrollo de soluciones para problemas de salud pública.
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              {/* Objetivo - Redesigned */}
              <div className="bg-white rounded-2xl p-6 md:p-10 shadow-2xl border border-gray-100">
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 md:w-24 md:h-24 bg-gradient-to-br from-[#667eea] to-[#764ba2] rounded-full mb-4 md:mb-6 shadow-lg">
                    <Target className="w-6 h-6 md:w-10 md:h-10 text-white" />
                  </div>
                  <h4 className="text-2xl md:text-4xl font-poppins font-semibold mb-4 md:mb-6 text-[#292B60]">Objetivo</h4>
                  <div className="w-24 md:w-32 h-1 bg-gradient-to-r from-[#667eea] to-[#764ba2] mx-auto mb-6 md:mb-8 rounded-full"></div>
                  <p className="text-base md:text-xl leading-relaxed font-nunito text-gray-700 max-w-4xl mx-auto">
                    Estas actividades están pensadas para adaptarse a distintos niveles educativos y contextos 
                    socioculturales. Nuestro objetivo no es solo difundir nuestro proyecto, sino sembrar curiosidad 
                    científica y formar ciudadanos más conscientes sobre el impacto de la ciencia en sus distintas 
                    disciplinas en la sociedad.
                  </p>
                </div>
              </div>
            </div>
        </div>
      </div>
    </div>
  )
}
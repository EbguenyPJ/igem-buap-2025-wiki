import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { BookOpen, Users, Target, ArrowRight } from "lucide-react";

export function Educacion() {
  return (
    <div className="font-nunito min-h-screen bg-white">
      {/* Header Section with Background Image and Gradient Overlay */}
      <div className="relative w-full">
        {/* Background Image with Gradient Overlay */}
        <div
          className="relative w-full bg-cover bg-center bg-no-repeat"
        >
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#1d2f57] via-[#1d2f57]/80 to-[#6b7fdd]/70"></div>

          {/* Content */}
          <div className="relative z-10 w-full px-4 py-12 text-white md:py-16">
            <div className="w-full px-4 md:px-8">
              <div className="flex flex-col items-center space-y-4 md:flex-row md:space-y-0 md:space-x-6">
                <div className="flex-shrink-0">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/20 md:h-24 md:w-24">
                    <BookOpen className="h-8 w-8 text-white md:h-12 md:w-12" />
                  </div>
                </div>
                <div className="text-center md:text-left">
                  <h1 className="font-poppins text-3xl font-semibold tracking-wider uppercase md:text-6xl">
                    EDUCACIÓN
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
            <h2 className="font-poppins mt-4 mb-4 text-2xl font-semibold text-[#292B60] md:mt-6 md:mb-6 md:text-3xl">
              PÚBLICO AL QUE ESTA DIRIGIDO
            </h2>

            <p className="font-nunito mb-4 text-sm leading-relaxed text-gray-700 md:text-lg">
              Nuestro proyecto en iGEM BUAP-Puebla se dirige a personas con deficiencia de
              surfactante pulmonar, reconociendo que esta deficiencia puede manifestarse en diversas
              patologías y condiciones, tanto genéticas como adquiridas y afecta diferentes grupos
              etarios. Encontramos en la literatura que muchas de estas patologías apuntan a
              mutaciones en las proteínas que componen al surfactante pulmonar (SP-A, SP-B, SP-C y
              SP-D), especialmente las hidrofobicas SP-B y SP-C causando desordenes que afectan
              desde neonatos hasta adultos, de modo que detectamos potencial en la proteína SP-B por
              su impacto terapéutico, dado que estas proteínas son esenciales para reducir la
              tensión superficial en los alveolos.
            </p>

            <div className="mb-6 rounded-lg bg-gray-50 p-4 md:p-6">
              <blockquote className="mb-4 rounded border-l-4 border-[#292B60] bg-white p-3 pl-3 md:p-4 md:pl-4">
                <p className="font-nunito text-sm leading-relaxed text-gray-700 italic md:text-lg">
                  Un estudio de revisión reciente destaca que "mutaciones en los componentes clave
                  del surfactante, incluidas SP‑B y SP‑C, resultan en manifestaciones clínicas que
                  van desde grave insuficiencia respiratoria neonatal hasta enfermedad pulmonar
                  intersticial en adultos" (Cooney et al., 2022, p. X).
                </p>
              </blockquote>

              <p className="font-nunito text-sm leading-relaxed text-gray-700 md:text-lg">
                Este tipo de estudios, respaldan nuestra decisión de mantener un alcance amplio
                donde se pueda desarrollar y comparar las diferencias en expresiones proteicas,
                procesamiento y plegado según el sistemas desde E. coli, Y. lipolytica y P.
                pastoris, para potenciar la produccion de proteínas de surfactante y aportar
                flexibilidad permitiendo ajustar estrategias terapéuticas segun la patologia y el
                perfil del paciente.
              </p>
            </div>

            <div className="mb-6 rounded border-l-4 border-blue-400 bg-blue-50 p-3 text-xs text-gray-600 md:mb-10 md:p-4 md:text-sm">
              <p className="font-nunito mb-1 font-semibold">Referencia:</p>
              <p className="font-nunito leading-relaxed">
                Cooney, A. L., Wambach, J. A., Sinn, P. L., & McCray Jr, P. B. (2022). Gene therapy
                potential for genetic disorders of surfactant dysfunction.{" "}
                <em>Frontiers in Genome Editing</em>, 3, 785829.
                <a
                  href="https://doi.org/10.3389/fgeed.2021.785829"
                  className="break-all text-blue-600 hover:underline"
                >
                  https://doi.org/10.3389/fgeed.2021.785829
                </a>
              </p>
            </div>

            <h2 className="font-poppins mt-8 mb-4 text-2xl font-semibold text-[#292B60] md:mt-12 md:mb-6 md:text-3xl">
              EDUCACIÓN- BORRADOR CON IDEAS
            </h2>

            <p className="font-nunito mb-4 text-sm leading-relaxed text-gray-700 md:text-lg">
              Como parte del componente de Human Practices, nuestro equipo propone un programa
              educativo transversal diseñado para acercar la ciencia y la biología sintética a
              estudiantes y comunidades, utilizando como eje principal nuestro proyecto sobre
              surfactante pulmonar.
            </p>

            <div className="mb-6 rounded-lg bg-gradient-to-r from-blue-50 to-indigo-50 p-4 md:mb-8 md:p-6">
              <p className="font-nunito text-sm leading-relaxed text-gray-700 md:text-lg">
                Sabemos que muchas instituciones educativas valoran no solo conocer proyectos
                innovadores, sino también contar con actividades que estén alineadas con sus planes
                formativos y aportar algo de valor a sus estudiantes. Por eso, proponemos generar
                contenido y experiencias que no solo informen sobre el surfactante pulmonar, sino
                que también ayuden a los estudiantes a comprender el método científico, el
                pensamiento crítico y la importancia del conocimiento científico en la vida
                cotidiana.
              </p>
            </div>

            <p className="font-nunito mb-4 text-sm leading-relaxed text-gray-700 md:text-lg">
              Entre las actividades propuestas se encuentran:
            </p>

            <div className="mb-6 grid gap-4 md:mb-8 md:gap-6">
              <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-md md:p-6">
                <div className="flex flex-col items-start space-y-3 md:flex-row md:space-y-0 md:space-x-4">
                  <div className="mx-auto flex-shrink-0 rounded-full bg-[#292B60] p-2 text-white md:mx-0">
                    <Users className="h-5 w-5" />
                  </div>
                  <div className="flex-1 text-center md:text-left">
                    <h4 className="font-poppins mb-2 text-lg font-semibold text-[#292B60] md:mb-3 md:text-xl">
                      Talleres interactivos en escuelas (primaria a preparatoria)
                    </h4>
                    <p className="font-nunito mb-3 text-sm leading-relaxed text-gray-700 md:mb-4 md:text-lg">
                      donde a través de dinámicas lúdicas, maquetas y experimentos simulados, los
                      estudiantes podrán aprender:
                    </p>
                    <ul className="space-y-2 text-left">
                      <li className="flex items-start text-sm text-gray-700 md:text-lg">
                        <span className="mr-2 text-[#292B60]">•</span>
                        ¿Qué es el surfactante pulmonar y por qué es vital para respirar?
                      </li>
                      <li className="flex items-start text-sm text-gray-700 md:text-lg">
                        <span className="mr-2 text-[#292B60]">•</span>
                        ¿Cómo funciona el cuerpo humano desde una perspectiva celular?
                      </li>
                      <li className="flex items-start text-sm text-gray-700 md:text-lg">
                        <span className="mr-2 text-[#292B60]">•</span>
                        ¿Cómo funciona la biología sintética?
                      </li>
                      <li className="flex items-start text-sm text-gray-700 md:text-lg">
                        <span className="mr-2 text-[#292B60]">•</span>
                        ¿Cómo la ciencia puede ayudar a salvar vidas?
                      </li>
                      <li className="flex items-start text-sm text-gray-700 md:text-lg">
                        <span className="mr-2 text-[#292B60]">•</span>
                        ¿Cómo utilizar el método científico para resolver un problema en la vida
                        real?
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-md md:p-6">
                <div className="flex flex-col items-start space-y-3 md:flex-row md:space-y-0 md:space-x-4">
                  <div className="mx-auto flex-shrink-0 rounded-full bg-[#292B60] p-2 text-white md:mx-0">
                    <BookOpen className="h-5 w-5" />
                  </div>
                  <div className="flex-1 text-center md:text-left">
                    <h4 className="font-poppins mb-2 text-lg font-semibold text-[#292B60] md:mb-3 md:text-xl">
                      Actividades de Laboratorio Educativo
                    </h4>
                    <p className="font-nunito text-sm leading-relaxed text-gray-700 md:text-lg">
                      Como extracción de ADN con materiales caseros, para despertar el interés en la
                      biología molecular y mostrar la base experimental de nuestro proyecto.
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-md md:p-6">
                <div className="flex flex-col items-start space-y-3 md:flex-row md:space-y-0 md:space-x-4">
                  <div className="mx-auto flex-shrink-0 rounded-full bg-[#292B60] p-2 text-white md:mx-0">
                    <ArrowRight className="h-5 w-5" />
                  </div>
                  <div className="flex-1 text-center md:text-left">
                    <h4 className="font-poppins mb-2 text-lg font-semibold text-[#292B60] md:mb-3 md:text-xl">
                      Cápsulas Audiovisuales y Material Digital
                    </h4>
                    <p className="font-nunito mb-3 text-sm leading-relaxed text-gray-700 md:mb-4 md:text-lg">
                      Diseñados para redes sociales y plataformas escolares, con un lenguaje
                      accesible y visualmente atractivo, explicando temas como:
                    </p>
                    <ul className="space-y-2 text-left">
                      <li className="flex items-start text-sm text-gray-700 md:text-lg">
                        <span className="mr-2 text-[#292B60]">•</span>
                        ¿Qué hacen los científicos en un laboratorio?
                      </li>
                      <li className="flex items-start text-sm text-gray-700 md:text-lg">
                        <span className="mr-2 text-[#292B60]">•</span>
                        ¿Cómo se desarrolla una solución biotecnológica?
                      </li>
                      <li className="flex items-start text-sm text-gray-700 md:text-lg">
                        <span className="mr-2 text-[#292B60]">•</span>
                        ¿Qué retos enfrenta la salud respiratoria en el mundo?
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-md md:p-6">
                <div className="flex flex-col items-start space-y-3 md:flex-row md:space-y-0 md:space-x-4">
                  <div className="mx-auto flex-shrink-0 rounded-full bg-[#292B60] p-2 text-white md:mx-0">
                    <Target className="h-5 w-5" />
                  </div>
                  <div className="flex-1 text-center md:text-left">
                    <h4 className="font-poppins mb-2 text-lg font-semibold text-[#292B60] md:mb-3 md:text-xl">
                      Charlas y mesas de diálogo con estudiantes de nivel medio superior y
                      universitario
                    </h4>
                    <p className="font-nunito mb-3 text-sm leading-relaxed text-gray-700 md:mb-4 md:text-lg">
                      para hablar sobre:
                    </p>
                    <ul className="space-y-2 text-left">
                      <li className="flex items-start text-sm text-gray-700 md:text-lg">
                        <span className="mr-2 text-[#292B60]">•</span>
                        Biotecnología como carrera del futuro.
                      </li>
                      <li className="flex items-start text-sm text-gray-700 md:text-lg">
                        <span className="mr-2 text-[#292B60]">•</span>
                        Ética en la ciencia.
                      </li>
                      <li className="flex items-start text-sm text-gray-700 md:text-lg">
                        <span className="mr-2 text-[#292B60]">•</span>
                        El rol de la juventud en el desarrollo de soluciones para problemas de salud
                        pública.
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Objetivo - Redesigned */}
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-2xl md:p-10">
              <div className="text-center">
                <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#667eea] to-[#764ba2] shadow-lg md:mb-6 md:h-24 md:w-24">
                  <Target className="h-6 w-6 text-white md:h-10 md:w-10" />
                </div>
                <h4 className="font-poppins mb-4 text-2xl font-semibold text-[#292B60] md:mb-6 md:text-4xl">
                  Objetivo
                </h4>
                <div className="mx-auto mb-6 h-1 w-24 rounded-full bg-gradient-to-r from-[#667eea] to-[#764ba2] md:mb-8 md:w-32"></div>
                <p className="font-nunito mx-auto max-w-4xl text-base leading-relaxed text-gray-700 md:text-xl">
                  Estas actividades están pensadas para adaptarse a distintos niveles educativos y
                  contextos socioculturales. Nuestro objetivo no es solo difundir nuestro proyecto,
                  sino sembrar curiosidad científica y formar ciudadanos más conscientes sobre el
                  impacto de la ciencia en sus distintas disciplinas en la sociedad.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

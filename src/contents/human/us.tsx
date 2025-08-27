import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Heart, Users, Target, Star } from "lucide-react"
import { useEffect } from "react"

export function Us() {
  useEffect(() => {
    const mainEl = document.querySelector('main') as HTMLElement | null
    if (!mainEl) return
    const removedClasses: string[] = []
    ;['h-screen', 'items-center', 'justify-center'].forEach(cls => {
      if (mainEl.classList.contains(cls)) {
        mainEl.classList.remove(cls)
        removedClasses.push(cls)
      }
    })
    const prev = {
      height: mainEl.style.height,
      alignItems: mainEl.style.alignItems,
      justifyContent: mainEl.style.justifyContent,
    }
    mainEl.style.height = 'auto'
    mainEl.style.alignItems = 'stretch'
    mainEl.style.justifyContent = 'flex-start'
    return () => {
      removedClasses.forEach(c => mainEl.classList.add(c))
      mainEl.style.height = prev.height
      mainEl.style.alignItems = prev.alignItems
      mainEl.style.justifyContent = prev.justifyContent
    }
  }, [])
  return (
    <div className="font-nunito">
      <header className="w-full">
        <div
          className="w-full"
          style={{
            backgroundImage: `linear-gradient(to right, var(--hp-gradient-start), var(--hp-header-gradient-end))`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        >
                    <div className="px-4 py-16 md:py-24 flex items-center min-h-[220px] md:min-h-[320px]">
            <h1 className="text-4xl md:text-6xl font-poppins text-white pl-8 md:pl-16 font-bold">About Us</h1>
          </div>
        </div>
      </header>
      <div className="w-full px-4 py-8 bg-white">
        <div>
          <div>
            
            {/* Bioethics Section - Redesigned */}
            <div className="bg-white rounded-2xl p-6 md:p-10 mb-6 md:mb-10 shadow-2xl border border-gray-100">
              <div className="text-center mb-6 md:mb-10">
                <div className="inline-flex items-center justify-center w-16 h-16 md:w-24 md:h-24 bg-[linear-gradient(to_bottom_right,var(--hp-gradient-start),var(--hp-gradient-mid),var(--hp-gradient-end))] rounded-full mb-4 md:mb-6 shadow-lg">
                  <span className="text-2xl md:text-4xl">⚖️</span>
                </div>
                <h2 className="text-2xl md:text-4xl font-poppins font-semibold mb-3 md:mb-4 text-[var(--color-primary)]">Bioethics</h2>
                <div className="w-24 md:w-32 h-1 bg-gradient-to-r from-[var(--hp-gradient-start)] to-[var(--hp-gradient-end)] mx-auto mb-4 md:mb-6 rounded-full"></div>
                <p className="text-base md:text-xl leading-relaxed font-nunito text-[var(--hp-card-content-text)] max-w-3xl mx-auto">
                  The three values that define us are: Sustainability, solidarity and service
                </p>
              </div>

              <div className="text-center mb-6 md:mb-8">
                <h3 className="text-xl md:text-2xl font-poppins font-semibold text-[var(--color-primary)]">🧬 Work Ethics</h3>
              </div>

                             {/* Three Core Values Cards */}
               <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8">
                 <div className="group relative">
                   <div className="absolute inset-0 bg-[var(--hp-card-gradient-start)] rounded-2xl opacity-0 group-hover:opacity-15 transition-opacity duration-300"></div>
                   <div className="relative bg-gray-50 p-4 md:p-8 rounded-2xl hover:shadow-lg transition-all duration-300 border-l-4 border-[var(--hp-card-gradient-start)]">
                     <div className="flex items-center justify-center w-12 h-12 md:w-16 md:h-16 bg-[var(--hp-card-gradient-start)]/90 rounded-full mb-4 md:mb-6 mx-auto">
                       <span className="text-2xl md:text-3xl">🌱</span>
                     </div>
                     <h3 className="text-lg md:text-2xl font-poppins font-semibold mb-3 md:mb-4 text-[var(--hp-card-gradient-start)] text-center">Sustainability</h3>
                   </div>
                 </div>
                 
                 <div className="group relative">
                   <div className="absolute inset-0 bg-[var(--hp-card-gradient-mid)] rounded-2xl opacity-0 group-hover:opacity-15 transition-opacity duration-300"></div>
                   <div className="relative bg-gray-50 p-4 md:p-8 rounded-2xl hover:shadow-lg transition-all duration-300 border-l-4 border-[var(--hp-card-gradient-mid)]">
                     <div className="flex items-center justify-center w-12 h-12 md:w-16 md:h-16 bg-[var(--hp-card-gradient-mid)]/90 rounded-full mb-4 md:mb-6 mx-auto">
                       <span className="text-2xl md:text-3xl">🤝</span>
                     </div>
                     <h3 className="text-lg md:text-2xl font-poppins font-semibold mb-3 md:mb-4 text-[var(--hp-card-gradient-mid)] text-center">Solidarity</h3>
                   </div>
                 </div>
                 
                 <div className="group relative">
                   <div className="absolute inset-0 bg-[var(--hp-card-gradient-end)] rounded-2xl opacity-0 group-hover:opacity-15 transition-opacity duration-300"></div>
                   <div className="relative bg-gray-50 p-4 md:p-8 rounded-2xl hover:shadow-lg transition-all duration-300 border-l-4 border-[var(--hp-card-gradient-end)]">
                     <div className="flex items-center justify-center w-12 h-12 md:w-16 md:h-16 bg-[var(--hp-card-gradient-end)]/90 rounded-full mb-4 md:mb-6 mx-auto">
                       <span className="text-2xl md:text-3xl">💝</span>
                     </div>
                     <h3 className="text-lg md:text-2xl font-poppins font-semibold mb-3 md:mb-4 text-[var(--hp-card-gradient-end)] text-center">Service</h3>
                   </div>
                 </div>
               </div>
            </div>

            {/* Fundamental Principles */}
            <div className="bg-white border border-gray-200 rounded-lg p-4 md:p-8 shadow-sm mb-6 md:mb-8">
              <div className="flex flex-col md:flex-row items-start space-y-4 md:space-y-0 md:space-x-6">
                <div className="bg-[var(--hp-icons-bg)] text-white rounded-full p-2 mx-4 flex-shrink-0">
                  <Target className="w-8 h-8" />
                </div>
                <div className="flex-1 text-center md:text-left">
                  <h3 className="text-xl md:text-2xl font-poppins font-semibold text-[var(--color-primary)] mb-4 md:mb-6 border-b-2 border-[var(--hp-container-border-strong)] pb-1">1. Fundamental Principles</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                      <div className="bg-[var(--hp-quote)] p-4 md:p-6 rounded-lg border-l-4 border-[var(--hp-container-border-strong)]">
                        <h4 className="font-poppins font-semibold text-[var(--color-primary)] mb-2 md:mb-3 text-sm md:text-base">Mission</h4>
                        <p className="text-xs md:text-sm text-[var(--hp-card-content-text)] font-nunito leading-relaxed">
                          Synthesize a pulmonary surfactant to minimize monetary cost and make it accessible to the general population, while reducing environmental footprint and positively impacting public health.
                        </p>
                      </div>
                      <div className="bg-[var(--hp-quote)]/60 p-4 md:p-6 rounded-lg border-l-4 border-[var(--hp-container-border-strong)]/70">
                        <h4 className="font-poppins font-semibold text-[var(--color-primary)] mb-2 md:mb-3 text-sm md:text-base">Vision</h4>
                         <p className="text-xs md:text-sm text-[var(--hp-card-content-text)] font-nunito leading-relaxed">
                           Promote the creation of long-term research projects focused on innovation with social and environmental awareness to solve human health problems.
                         </p>
                       </div>
                    </div>
                </div>
              </div>
            </div>

            {/* Applied Ethical Values */}
            <div className="bg-white border border-gray-200 rounded-lg p-4 md:p-8 shadow-sm mb-6 md:mb-8">
              <div className="flex flex-col md:flex-row items-start space-y-4 md:space-y-0 md:space-x-6">
                <div className="bg-[var(--hp-icons-bg)] text-white rounded-full p-2 mx-4 flex-shrink-0">
                  <Heart className="w-8 h-8" />
                </div>
                <div className="flex-1 text-center md:text-left">
                  <h3 className="text-xl md:text-2xl font-poppins font-semibold text-[var(--color-primary)] mb-4 md:mb-6 border-b-2 border-[var(--hp-container-border-strong)] pb-1">2. Applied Ethical Values</h3>

                    <div className="space-y-4 md:space-y-6">
                       {/* Sostenibilidad */}
                       <div className="border-l-4 border-[var(--hp-card-gradient-start)] pl-4 md:pl-6">
                         <h4 className="text-lg md:text-xl font-poppins font-semibold text-[var(--hp-card-gradient-start)] mb-2 md:mb-3">A. Sustainability</h4>
                         <ul className="space-y-2 text-[var(--hp-card-content-text)] font-nunito text-sm md:text-base">
                           <li><strong>Sustainable design:</strong> Development of synthetic products with low-waste life cycles and reduced use of animal-derived resources.</li>
                           <li><strong>Regulatory compliance:</strong> Adherence to national and international environmental regulations.</li>
                         </ul>
                       </div>

                       {/* Solidaridad */}
                       <div className="border-l-4 border-[var(--hp-card-gradient-mid)] pl-4 md:pl-6">
                         <h4 className="text-lg md:text-xl font-poppins font-semibold text-[var(--hp-card-gradient-mid)] mb-2 md:mb-3">B. Solidarity</h4>
                         <ul className="space-y-2 text-[var(--hp-card-content-text)] font-nunito text-sm md:text-base">
                           <li><strong>Scientific collaboration:</strong> Promote access to knowledge and cooperation among institutions, researchers, and communities globally.</li>
                           <li><strong>Internal equality:</strong> Ensure an inclusive, fair, and respectful work environment.</li>
                           <li><strong>Community engagement:</strong> Work with local communities to ensure objectives address plausible and ethical needs.</li>
                           <li><strong>Education:</strong> Participate in activities to share knowledge with vulnerable sectors and promote research and science outreach.</li>
                           <li><strong>Economically accessible product:</strong> Ensure affordability for everyone.</li>
                         </ul>
                       </div>

                       {/* Servicio */}
                       <div className="border-l-4 border-[var(--hp-card-gradient-end)] pl-4 md:pl-6">
                         <h4 className="text-lg md:text-xl font-poppins font-semibold text-[var(--hp-card-gradient-end)] mb-2 md:mb-3">C. Service</h4>
                         <ul className="space-y-2 text-[var(--hp-card-content-text)] font-nunito text-sm md:text-base">
                           <li><strong>Common well-being:</strong> Our project clearly aims to improve health and quality of life.</li>
                           <li><strong>Transparency and accountability:</strong> Ethical and open reporting of activities, processes, and results.</li>
                         </ul>
                       </div>
                     </div>
                </div>
              </div>
            </div>

            {/* Future Perspectives */}
            <div className="bg-white border border-gray-200 rounded-lg p-4 md:p-8 shadow-sm mb-6 md:mb-8">
              <div className="flex flex-col md:flex-row items-start space-y-4 md:space-y-0 md:space-x-6">
                <div className="bg-[var(--hp-icons-bg)] text-white rounded-full p-2 mx-4 flex-shrink-0">
                  <Star className="w-8 h-8" />
                </div>
                <div className="flex-1 text-center md:text-left">
                  <h3 className="text-xl md:text-2xl font-poppins font-semibold text-[var(--color-primary)] mb-4 md:mb-6 border-b-2 border-[var(--hp-container-border-strong)] pb-1">Future Perspectives</h3>

                  <div className="space-y-4 md:space-y-6 text-[var(--hp-card-content-text)] font-nunito">
                    <p className="leading-relaxed text-sm md:text-base">
                      The use of synthetic pulmonary surfactant represents a significant advance with broad social, ethical, humanitarian, and political implications. Its availability can substantially improve the quality of life for people with conditions that predispose them to pulmonary fibrosis (Chronic Obstructive Pulmonary Disease, COPD) and reduce neonatal mortality from Neonatal Respiratory Distress Syndrome, by reducing pressure on health systems and facilitating patients’ reintegration into daily and work life.
                    </p>

                    <p className="leading-relaxed text-sm md:text-base">
                      From an ethical perspective, it is necessary to guarantee universal access to this vital treatment, preventing its distribution from being limited to higher-income sectors, combating inequality, and respecting the constitutional right to health. In this sense, synthetic pulmonary surfactant becomes critically important in vulnerable contexts such as marginalized communities, rural areas, or regions affected by humanitarian crises, where it can mean the difference between life and death in cases of respiratory failure.
                    </p>

                    <p className="leading-relaxed text-sm md:text-base">
                      From an economic standpoint, the timely implementation of pulmonary surfactant can help reduce long-term costs by preventing severe respiratory complications that require prolonged hospitalizations, mechanical ventilation, intensive care, and complex treatments. At the same time, promoting national production through public investment in biotechnology would reduce dependence on costly imports and alleviate state health expenditures.
                    </p>

                    <p className="leading-relaxed text-sm md:text-base">
                      Regarding environmental impact, the development of synthetic surfactants avoids the use of animal derivatives, which reduces the ecological footprint and promotes more sustainable processes.
                    </p>

                    <p className="leading-relaxed text-sm md:text-base">
                      Finally, from a political perspective, this advance represents an opportunity for governments to incorporate synthetic surfactant into public health policies, prioritizing local production and promoting equity in access to medical treatments. Thus, synthetic pulmonary surfactant is positioned not only as an indispensable medical tool but also as a strategic resource for the future of public health.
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
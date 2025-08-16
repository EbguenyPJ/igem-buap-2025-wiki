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
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <div>
          <div>
            
            {/* Bioethics Section - Redesigned */}
            <div className="bg-white rounded-2xl p-6 md:p-10 mb-6 md:mb-10 shadow-2xl border border-gray-100">
              <div className="text-center mb-6 md:mb-10">
                <div className="inline-flex items-center justify-center w-16 h-16 md:w-24 md:h-24 bg-gradient-to-br from-[#667eea] to-[#764ba2] rounded-full mb-4 md:mb-6 shadow-lg">
                  <span className="text-2xl md:text-4xl">🧬</span>
                </div>
                <h2 className="text-2xl md:text-4xl font-poppins font-semibold mb-3 md:mb-4 text-[#292B60]">Bioethics</h2>
                <div className="w-24 md:w-32 h-1 bg-gradient-to-r from-[#667eea] to-[#764ba2] mx-auto mb-4 md:mb-6 rounded-full"></div>
                <p className="text-base md:text-xl leading-relaxed font-nunito text-gray-700 max-w-3xl mx-auto">
                  The three values that define us are: Sustainability, solidarity and service
                </p>
              </div>

              <div className="text-center mb-6 md:mb-8">
                <h3 className="text-xl md:text-2xl font-poppins font-semibold text-[#292B60]">🧬 Work Ethics</h3>
              </div>

              {/* Three Core Values Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8">
                <div className="group relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-2xl opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
                  <div className="relative bg-gray-50 p-4 md:p-8 rounded-2xl hover:shadow-lg transition-all duration-300 border-l-4 border-emerald-500">
                    <div className="flex items-center justify-center w-12 h-12 md:w-16 md:h-16 bg-emerald-100 rounded-full mb-4 md:mb-6 mx-auto">
                      <span className="text-2xl md:text-3xl">🌱</span>
                    </div>
                    <h3 className="text-lg md:text-2xl font-poppins font-semibold mb-3 md:mb-4 text-emerald-800 text-center">Sustainability</h3>
                  </div>
                </div>
                
                <div className="group relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-blue-600 rounded-2xl opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
                  <div className="relative bg-gray-50 p-4 md:p-8 rounded-2xl hover:shadow-lg transition-all duration-300 border-l-4 border-blue-500">
                    <div className="flex items-center justify-center w-12 h-12 md:w-16 md:h-16 bg-blue-100 rounded-full mb-4 md:mb-6 mx-auto">
                      <span className="text-2xl md:text-3xl">🤝</span>
                    </div>
                    <h3 className="text-lg md:text-2xl font-poppins font-semibold mb-3 md:mb-4 text-blue-800 text-center">Solidarity</h3>
                  </div>
                </div>
                
                <div className="group relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-400 to-purple-600 rounded-2xl opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
                  <div className="relative bg-gray-50 p-4 md:p-8 rounded-2xl hover:shadow-lg transition-all duration-300 border-l-4 border-purple-500">
                    <div className="flex items-center justify-center w-12 h-12 md:w-16 md:h-16 bg-purple-100 rounded-full mb-4 md:mb-6 mx-auto">
                      <span className="text-2xl md:text-3xl">💝</span>
                    </div>
                    <h3 className="text-lg md:text-2xl font-poppins font-semibold mb-3 md:mb-4 text-purple-800 text-center">Service</h3>
                  </div>
                </div>
              </div>
            </div>

            {/* Fundamental Principles */}
            <div className="bg-white border border-gray-200 rounded-lg p-4 md:p-8 shadow-sm mb-6 md:mb-8">
              <div className="flex flex-col md:flex-row items-start space-y-4 md:space-y-0 md:space-x-6">
                <div className="bg-[#292B60] text-white rounded-full p-3 flex-shrink-0 mx-auto md:mx-0">
                  <Target className="w-6 h-6" />
                </div>
                <div className="flex-1 text-center md:text-left">
                  <h3 className="text-xl md:text-2xl font-poppins font-semibold text-[#292B60] mb-4 md:mb-6">1. Fundamental Principles</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                    <div className="bg-blue-50 p-4 md:p-6 rounded-lg">
                      <h4 className="font-poppins font-semibold text-blue-800 mb-2 md:mb-3 text-sm md:text-base">Mission</h4>
                      <p className="text-xs md:text-sm text-blue-700 font-nunito leading-relaxed">
                        Synthesize a pulmonary surfactant to minimize monetary cost and make it accessible to the general population, while reducing environmental footprint and positively impacting public health.
                      </p>
                    </div>
                    <div className="bg-green-50 p-4 md:p-6 rounded-lg">
                      <h4 className="font-poppins font-semibold text-green-800 mb-2 md:mb-3 text-sm md:text-base">Vision</h4>
                      <p className="text-xs md:text-sm text-green-700 font-nunito leading-relaxed">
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
                <div className="bg-[#292B60] text-white rounded-full p-3 flex-shrink-0 mx-auto md:mx-0">
                  <Heart className="w-6 h-6" />
                </div>
                <div className="flex-1 text-center md:text-left">
                  <h3 className="text-xl md:text-2xl font-poppins font-semibold text-[#292B60] mb-4 md:mb-6">2. Valores Éticos Aplicados</h3>
                  
                  <div className="space-y-4 md:space-y-6">
                    {/* Sostenibilidad */}
                    <div className="border-l-4 border-green-400 pl-4 md:pl-6">
                      <h4 className="text-lg md:text-xl font-poppins font-semibold text-green-800 mb-2 md:mb-3">A. Sustainability</h4>
                      <ul className="space-y-2 text-gray-700 font-nunito text-sm md:text-base">
                        <li><strong>Sustainable design:</strong> Development of synthetic products with low-waste life cycles and reduced use of animal-derived resources.</li>
                        <li><strong>Regulatory compliance:</strong> Adherence to national and international environmental regulations.</li>
                      </ul>
                    </div>

                    {/* Solidaridad */}
                    <div className="border-l-4 border-blue-400 pl-4 md:pl-6">
                      <h4 className="text-lg md:text-xl font-poppins font-semibold text-blue-800 mb-2 md:mb-3">B. Solidarity</h4>
                      <ul className="space-y-2 text-gray-700 font-nunito text-sm md:text-base">
                        <li><strong>Scientific collaboration:</strong> Promote access to knowledge and cooperation among institutions, researchers, and communities globally.</li>
                        <li><strong>Internal equality:</strong> Ensure an inclusive, fair, and respectful work environment.</li>
                        <li><strong>Community engagement:</strong> Work with local communities to ensure objectives address plausible and ethical needs.</li>
                        <li><strong>Education:</strong> Participate in activities to share knowledge with vulnerable sectors and promote research and science outreach.</li>
                        <li><strong>Economically accessible product:</strong> Ensure affordability for everyone.</li>
                      </ul>
                    </div>

                    {/* Servicio */}
                    <div className="border-l-4 border-purple-400 pl-4 md:pl-6">
                      <h4 className="text-lg md:text-xl font-poppins font-semibold text-purple-800 mb-2 md:mb-3">C. Service</h4>
                      <ul className="space-y-2 text-gray-700 font-nunito text-sm md:text-base">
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
                <div className="bg-[#292B60] text-white rounded-full p-3 flex-shrink-0 mx-auto md:mx-0">
                  <Star className="w-6 h-6" />
                </div>
                <div className="flex-1 text-center md:text-left">
                  <h3 className="text-xl md:text-2xl font-poppins font-semibold text-[#292B60] mb-4 md:mb-6">Future Perspectives</h3>
                  
                  <div className="space-y-4 md:space-y-6 text-gray-700 font-nunito">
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
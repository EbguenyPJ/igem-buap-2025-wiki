import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Clock, Lightbulb, Users, Award } from "lucide-react"
import { useEffect } from "react"

export function History() {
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
            backgroundImage: `linear-gradient(to right, var(--hp-gradient-start), var(--hp-header-gradient-end)), url(${import.meta.env.BASE_URL}BUAP1.png)`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        >
          <div className="px-4 py-16 md:py-24 flex items-center min-h-[220px] md:min-h-[320px]">
            <h1 className="text-4xl md:text-6xl font-poppins text-white pl-8 md:pl-16 font-bold">History</h1>
          </div>
        </div>
      </header>
      <div className="w-full px-16 py-8 bg-white">
        <div>
          <div>
            {/* Hero Introduction */}
            <div className="bg-[var(--hp-quote)] p-4 md:p-8 rounded-lg mb-6 md:mb-10">
              <h2 className="text-2xl md:text-3xl font-poppins font-semibold text-[var(--color-primary)] mb-4 md:mb-6">THE BEGINNING OF OUR STORY</h2>
              <p className="text-base md:text-xl text-[var(--hp-card-content-text)] leading-relaxed font-nunito">
                <strong>November 14, 2024</strong> - In mid-November 2024 (exactly November 14), a group of students (volunteers from the central research laboratory of the Faculty of Medicine), with a common goal.
              </p>
            </div>

            {/* Timeline Cards */}
            <div className="grid gap-4 md:gap-8 mb-6 md:mb-10">
              
              {/* Card 1: The Dream */}
              <div className="bg-white border border-gray-200 rounded-lg p-4 md:p-8 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex flex-col md:flex-row items-start space-y-3 md:space-y-0 md:space-x-4">
                  <div className="bg-[var(--hp-icons-bg)] text-white rounded-full p-2 mx-4 flex-shrink-0">
                    <Lightbulb className="w-6 h-6 md:w-10 md:h-10 text-white" />
                  </div>
                  <div className="flex-1 text-center md:text-left">
                    <h3 className="text-xl md:text-2xl font-poppins font-semibold text-[var(--color-primary)] mb-3 md:mb-4 border-b-2 border-[var(--hp-container-border-strong)] pb-1">The Dream is Born</h3>
                    <p className="text-[var(--hp-card-content-text)] leading-relaxed font-nunito mb-3 md:mb-4 text-sm md:text-lg">
                      Driven by curiosity and the desire to learn, they decided to contribute to the world with a project that would transcend. 
                      Thus was born the initiative to be part of iGEM.
                    </p>
                    <div className="bg-[var(--hp-quote)] p-3 md:p-4 rounded-lg">
                      <p className="text-xs md:text-sm text-[var(--color-primary)] font-medium italic">
                        "A space where science and creativity converge to materialize ideas"
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card 2: The Search */}
              <div className="bg-white border border-gray-200 rounded-lg p-4 md:p-8 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex flex-col md:flex-row items-start space-y-4 md:space-y-0 md:space-x-6">
                  <div className="bg-[var(--hp-icons-bg)] text-white rounded-full p-2 mx-4 flex-shrink-0">
                    <Users className="w-6 h-6 md:w-10 md:h-10 text-white" />
                  </div>
                  <div className="flex-1 text-center md:text-left">
                    <h3 className="text-xl md:text-2xl font-poppins font-semibold text-[var(--color-primary)] mb-3 md:mb-4 border-b-2 border-[var(--hp-container-border-strong)] pb-1">The Search for Purpose</h3>
                    <p className="text-[var(--hp-card-content-text)] leading-relaxed font-nunito mb-3 md:mb-4 text-sm md:text-lg">
                      From the beginning, we knew we wanted to address a real medical problem—something that touches lives. Through brainstorming and literature review discussions, we arrived at <strong>pulmonary surfactant</strong>: a vital, complex molecule that is often inaccessible to those who need it most.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
                      <div className="bg-[var(--hp-container-red)] p-3 md:p-4 rounded-lg">
                        <h4 className="font-semibold text-[var(--hp-red-font)] mb-2 text-sm md:text-lg">Real Problem</h4>
                        <p className="text-xs md:text-base text-[var(--hp-red-font)]">Respiratory diseases that affect lives</p>
                      </div>
                      <div className="bg-[var(--hp-container-green)] p-3 md:p-4 rounded-lg">
                        <h4 className="font-semibold text-[var(--hp-green-font)] mb-2 text-sm md:text-lg">Innovative Solution</h4>
                        <p className="text-xs md:text-base text-[var(--hp-green-font)]">Accessible pulmonary surfactant</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card 3: The Objective */}
              <div className="bg-white border border-gray-200 rounded-lg p-4 md:p-8 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex flex-col md:flex-row items-start space-y-4 md:space-y-0 md:space-x-6">
                  <div className="bg-[var(--hp-icons-bg)] text-white rounded-full p-2 mx-4 flex-shrink-0">
                    <Award className="w-6 h-6 md:w-10 md:h-10 text-white" />
                  </div>
                  <div className="flex-1 text-center md:text-left">
                    <h3 className="text-xl md:text-2xl font-poppins font-semibold text-[var(--color-primary)] mb-3 md:mb-4 border-b-2 border-[var(--hp-container-border-strong)] pb-1">The Objective</h3>
                    <p className="text-[var(--hp-card-content-text)] leading-relaxed font-nunito mb-4 md:mb-6 text-sm md:text-lg">
                      Our objective became clear at that moment: to design an accessible and effective alternative that could make a difference in the treatment of respiratory diseases.
                    </p>
                    <p className="text-[var(--hp-card-content-text)] leading-relaxed font-nunito text-sm md:text-lg">
                      This project was born not only from scientific curiosity, but also from a deep desire to contribute something meaningful to our community.
                    </p>
                  </div>
                </div>
              </div>

            </div>

            <div className="bg-white rounded-2xl p-6 md:p-10 shadow-2xl border border-gray-100">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 md:w-24 md:h-24 bg-[linear-gradient(to_bottom_right,var(--hp-gradient-start),var(--hp-gradient-mid),var(--hp-gradient-end))] rounded-full mb-4 md:mb-6 shadow-lg">
                  <Lightbulb className="w-8 h-8 md:w-12 md:h-12 text-white" />
                </div>
                <h3 className="text-2xl md:text-4xl font-poppins font-semibold mb-4 md:mb-6 text-[var(--color-primary)]">Our Philosophy</h3>
                <div className="w-24 md:w-32 h-1 bg-gradient-to-r from-[var(--color-primary)] to-[var(--hp-gradient-end)] mx-auto mb-6 md:mb-8 rounded-full"></div>
                <blockquote className="text-base md:text-xl leading-relaxed font-nunito italic text-[var(--hp-card-content-text)] max-w-4xl mx-auto">
                  "We believe that when science is done with heart, it becomes breath for those who need it."
                </blockquote>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
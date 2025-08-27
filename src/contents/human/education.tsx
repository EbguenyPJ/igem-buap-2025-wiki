import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { BookOpen, Users, Target, ArrowRight, MessageCircle, Video } from "lucide-react"
import { useEffect } from "react"

export function Education() {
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
            <h1 className="text-4xl md:text-6xl font-poppins text-white pl-8 md:pl-16 font-bold">Education</h1>
          </div>
        </div>
      </header>
      <div className="w-full px-16 py-8 bg-white">
        <h2 className="text-2xl md:text-3xl font-poppins font-semibold text-[var(--color-primary)] mb-4 md:mb-6 mt-4 md:mt-6 border-b-2 border-[var(--hp-container-border-strong)] pb-2">TARGET AUDIENCE</h2>

        <p className="text-sm md:text-lg text-[var(--hp-card-content-text)] mb-4 leading-relaxed font-nunito">
          Our iGEM BUAP-Puebla project targets people with pulmonary surfactant deficiency, 
          recognizing that this deficiency can manifest in various pathologies and conditions, both 
          genetic and acquired, affecting different age groups. We found in the literature that many of these pathologies point to mutations in the proteins 
          that compose pulmonary surfactant (SP-A, SP-B, SP-C and SP-D), especially the hydrophobic ones 
          SP-B and SP-C causing disorders that affect from neonates to adults, so we detected 
          potential in the SP-B protein for its therapeutic impact, given that these proteins are essential 
          for reducing surface tension in the alveoli.
        </p>

        <div className="bg-[var(--hp-container-bg)] p-4 md:p-6 rounded-lg mb-6">
          <blockquote className="border-l-4 border-[var(--hp-container-border-strong)] pl-3 md:pl-4 mb-4 bg-white p-3 md:p-4 rounded">
            <p className="text-sm md:text-lg text-[var(--hp-card-content-text)] italic leading-relaxed font-nunito">
              A recent review study highlights that "mutations in key surfactant components, including SP‑B and SP‑C, result in clinical manifestations 
              ranging from severe neonatal respiratory failure to interstitial lung disease 
              in adults" (Cooney et al., 2022, p. X).
            </p>
          </blockquote>

          <p className="text-sm md:text-lg text-[var(--hp-card-content-text)] leading-relaxed font-nunito">
            This type of studies support our decision to maintain a broad scope where we can 
            develop and compare differences in protein expression, processing and folding according to systems from E. coli, Y. lipolytica and P. pastoris, to enhance the production of 
            surfactant proteins and provide flexibility allowing to adjust therapeutic strategies according to pathology 
            and patient profile.
          </p>
        </div>

        <div className="text-xs md:text-sm text-[var(--hp-card-content-text)] mb-6 md:mb-10 p-3 md:p-4 bg-[var(--hp-quote)] border-l-4 border-blue-400 rounded">
          <p className="font-semibold mb-1 font-nunito">Reference:</p>
          <p className="font-nunito leading-relaxed">Cooney, A. L., Wambach, J. A., Sinn, P. L., & McCray Jr, P. B. (2022). Gene therapy potential for 
          genetic disorders of surfactant dysfunction. <em>Frontiers in Genome Editing</em>, 3, 785829. <a href="https://doi.org/10.3389/fgeed.2021.785829" className="text-blue-600 hover:underline break-all">https://doi.org/10.3389/fgeed.2021.785829</a>
          </p>
        </div>

        <h2 className="text-2xl md:text-3xl font-poppins font-semibold text-[var(--color-primary)] mb-4 md:mb-6 mt-8 md:mt-12 border-b-2 border-[var(--hp-container-border-strong)] pb-2">EDUCATION - OUTREACH PROGRAM</h2>

        <p className="text-sm md:text-lg text-[var(--hp-card-content-text)] mb-4 leading-relaxed font-nunito">
          As part of the Human Practices component, our team proposes a transversal educational program 
          designed to bring science and synthetic biology closer to students and communities, 
          using our pulmonary surfactant project as the main axis.
        </p>

        <div className=" bg-[var(--hp-quote)] p-4 md:p-6 rounded-lg mb-6 md:mb-8">
          <p className="text-sm md:text-lg text-[var(--hp-card-content-text)] leading-relaxed font-nunito">
            We know that many educational institutions value not only learning about innovative projects, but 
            also having activities that are aligned with their educational plans and contribute something of 
            value to their students. Therefore, we propose to generate content and experiences that not only inform 
            about pulmonary surfactant, but also help students understand the scientific method, 
            critical thinking and the importance of scientific knowledge in everyday life.
          </p>
        </div>

        <p className="text-sm md:text-lg text-[var(--hp-card-content-text)] mb-4 leading-relaxed font-nunito">
          Among the proposed activities are:
        </p>

        <div className="grid gap-4 md:gap-6 mb-6 md:mb-8">
          <div className="bg-white border border-gray-200 rounded-lg p-4 md:p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex flex-col md:flex-row items-start space-y-3 md:space-y-0 md:space-x-4">
              <div className="bg-[var(--hp-icons-bg)] text-white rounded-full p-2 mx-4 flex-shrink-0">
                <Users className="w-8 h-8" />
              </div>
              <div className="flex-1 text-center md:text-left">
                <h4 className="text-lg md:text-xl font-poppins font-semibold text-[var(--hp-icons-bg)] mb-2 md:mb-3 border-b-2 border-[var(--hp-container-border-strong)] pb-1">
                  Interactive workshops in schools (elementary to high school)
                </h4>
                <p className="text-sm md:text-lg text-[var(--hp-card-content-text)] mb-3 md:mb-4 leading-relaxed font-nunito">
                  where through playful dynamics, models and simulated experiments, students will be able to learn:
                </p>
                <ul className="space-y-2 text-left">
                  <li className="flex items-start text-[var(--hp-card-content-text)] text-sm md:text-lg">
                    <span className="text-[var(--primary-color)] mr-2">•</span>
                    What is pulmonary surfactant and why is it vital for breathing?
                  </li>
                  <li className="flex items-start text-[var(--hp-card-content-text)] text-sm md:text-lg">
                    <span className="text-[var(--primary-color)] mr-2">•</span>
                    How does the human body work from a cellular perspective?
                  </li>
                  <li className="flex items-start text-[var(--hp-card-content-text)] text-sm md:text-lg">
                    <span className="text-[var(--primary-color)] mr-2">•</span>
                    How does synthetic biology work?
                  </li>
                  <li className="flex items-start text-[var(--hp-card-content-text)] text-sm md:text-lg">
                    <span className="text-[var(--primary-color)] mr-2">•</span>
                    How can science help save lives?
                  </li>
                  <li className="flex items-start text-[var(--hp-card-content-text)] text-sm md:text-lg">
                    <span className="text-[var(--primary-color)] mr-2">•</span>
                    How to use the scientific method to solve a real-life problem?
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-4 md:p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex flex-col md:flex-row items-start space-y-3 md:space-y-0 md:space-x-4">
              <div className="bg-[var(--hp-icons-bg)] text-white rounded-full p-2 mx-4 flex-shrink-0">
                <BookOpen className="w-8 h-8" />
              </div>
              <div className="flex-1 text-center md:text-left">
                <h4 className="text-lg md:text-xl font-poppins font-semibold text-[var(--hp-icons-bg)] mb-2 md:mb-3 border-b-2 border-[var(--hp-container-border-strong)] pb-1">
                  Educational Laboratory Activities
                </h4>
                <p className="text-sm md:text-lg text-[var(--hp-card-content-text)] leading-relaxed font-nunito">
                  Such as DNA extraction with household materials, to spark interest in molecular biology 
                  and show the experimental basis of our project.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-4 md:p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex flex-col md:flex-row items-start space-y-3 md:space-y-0 md:space-x-4">
              <div className="bg-[var(--hp-icons-bg)] text-white rounded-full p-2 mx-4 flex-shrink-0">
                <Video className="w-8 h-8" />
              </div>
              <div className="flex-1 text-center md:text-left">
                <h4 className="text-lg md:text-xl font-poppins font-semibold text-[var(--hp-icons-bg)] mb-2 md:mb-3 border-b-2 border-[var(--hp-container-border-strong)] pb-1">
                  Audiovisual Capsules and Digital Material
                </h4>
                <p className="text-sm md:text-lg text-[var(--hp-card-content-text)] mb-3 md:mb-4 leading-relaxed font-nunito">
                  Designed for social media and school platforms, using accessible and visually engaging language, covering topics such as:
                </p>
                <ul className="space-y-2 text-left">
                  <li className="flex items-start text-[var(--hp-card-content-text)] text-sm md:text-lg">
                    <span className="text-[var(--color-primary)] mr-2">•</span>
                    What do scientists do in a laboratory?
                  </li>
                  <li className="flex items-start text-[var(--hp-card-content-text)] text-sm md:text-lg">
                    <span className="text-[var(--color-primary)] mr-2">•</span>
                    How is a biotechnological solution developed?
                  </li>
                  <li className="flex items-start text-[var(--hp-card-content-text)] text-sm md:text-lg">
                    <span className="text-[var(--color-primary)] mr-2">•</span>
                    What challenges does respiratory health face around the world?
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-4 md:p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex flex-col md:flex-row items-start space-y-3 md:space-y-0 md:space-x-4">
              <div className="bg-[var(--hp-icons-bg)] text-white rounded-full p-2 mx-4 flex-shrink-0">
                <MessageCircle className="w-8 h-8" />
              </div>
              <div className="flex-1 text-center md:text-left">
                <h4 className="text-lg md:text-xl font-poppins font-semibold text-[var(--hp-icons-bg)] mb-2 md:mb-3 border-b-2 border-[var(--hp-container-border-strong)] pb-1">
                  Talks and discussion panels with high school and university students
                </h4>
                <p className="text-sm md:text-lg text-[var(--hp-card-content-text)] mb-3 md:mb-4 leading-relaxed font-nunito">
                  to discuss:
                </p>
                <ul className="space-y-2 text-left">
                  <li className="flex items-start text-[var(--hp-card-content-text)] text-sm md:text-lg">
                    <span className="text-[var(--color-primary)] mr-2">•</span>
                    Biotechnology as a career of the future.
                  </li>
                  <li className="flex items-start text-[var(--hp-card-content-text)] text-sm md:text-lg">
                    <span className="text-[var(--color-primary)] mr-2">•</span>
                    Ethics in science.
                  </li>
                  <li className="flex items-start text-[var(--hp-card-content-text)] text-sm md:text-lg">
                    <span className="text-[var(--color-primary)] mr-2">•</span>
                    The role of youth in developing solutions for public health problems.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 md:p-10 shadow-2xl border border-gray-100">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 md:w-24 md:h-24 bg-[linear-gradient(to_bottom_right,var(--hp-gradient-start),var(--hp-gradient-mid),var(--hp-gradient-end))] rounded-full mb-4 md:mb-6 shadow-lg">
              <Target className="w-6 h-6 md:w-10 md:h-10 text-white" />
            </div>
            <h4 className="text-2xl md:text-4xl font-poppins font-semibold mb-4 md:mb-6 text-[var(--hp-icons-bg)]">Objective</h4>
            <div className="w-24 md:w-32 h-1 bg-gradient-to-r from-[var(--hp-icons-bg)] to-[var(--hp-icons-bg)]/60 mx-auto mb-6 md:mb-8 rounded-full"></div>
            <p className="text-base md:text-xl leading-relaxed font-nunito text-[var(--hp-card-content-text)] max-w-4xl mx-auto">
              These activities are designed to adapt to different educational levels and sociocultural contexts. Our objective is not only to disseminate our project, but to spark scientific curiosity and help form citizens who are more aware of the impact of science and its various disciplines on society.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
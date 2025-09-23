import { BookOpen, Users, Target, MessageCircle, Video } from "lucide-react";
import { useEffect } from "react";

const Education = () => {
  useEffect(() => {
    const mainEl = document.querySelector("main") as HTMLElement | null;
    if (!mainEl) return;
    const removedClasses: string[] = [];
    ["h-screen", "items-center", "justify-center"].forEach(cls => {
      if (mainEl.classList.contains(cls)) {
        mainEl.classList.remove(cls);
        removedClasses.push(cls);
      }
    });
    const prev = {
      height: mainEl.style.height,
      alignItems: mainEl.style.alignItems,
      justifyContent: mainEl.style.justifyContent,
    };
    mainEl.style.height = "auto";
    mainEl.style.alignItems = "stretch";
    mainEl.style.justifyContent = "flex-start";
    return () => {
      removedClasses.forEach(c => mainEl.classList.add(c));
      mainEl.style.height = prev.height;
      mainEl.style.alignItems = prev.alignItems;
      mainEl.style.justifyContent = prev.justifyContent;
    };
  }, []);
  return (
    <div className="font-poppins">
      <header className="w-full">
        <div
          className="w-full px-4 md:px-8 lg:px-24 py-4 md:py-8"
          style={{
            backgroundImage: `linear-gradient(to right, var(--primary), oklch(from var(--primary) l c h / 0.5))`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        >
          <div className="py-8 md:py-16 lg:py-24 flex items-center min-h-[180px] md:min-h-[220px] lg:min-h-[320px]">
            <h1 className="text-2xl md:text-4xl lg:text-6xl font-unbounded font-semibold text-white">Education</h1>
          </div>
        </div>
      </header>

      <div className="w-full px-6 md:px-8 lg:px-24 py-8 md:py-8 bg-white">
        <h2 className="text-2xl md:text-3xl font-unbounded font-semibold text-primary mb-6 md:mb-6 border-b-2 border-primary pb-2">TARGET AUDIENCE</h2>

        <p className="text-sm md:text-lg text-primary mb-6 leading-relaxed font-poppins">
          Our iGEM BUAP-Puebla project targets people with pulmonary surfactant deficiency, 
          recognizing that this deficiency can manifest in various pathologies and conditions, both 
          genetic and acquired, affecting different age groups. We found in the literature that many of these pathologies point to mutations in the proteins 
          that compose pulmonary surfactant (SP-A, SP-B, SP-C and SP-D), especially the hydrophobic ones 
          SP-B and SP-C causing disorders that affect from neonates to adults, so we detected 
          potential in the SP-B protein for its therapeutic impact, given that these proteins are essential 
          for reducing surface tension in the alveoli.
        </p>

        <div className="bg-background p-6 md:p-6 rounded-lg mb-8">
          <blockquote className="border-l-4 border-primary pl-3 md:pl-4 mb-4 bg-white p-3 md:p-4 rounded">
            <p className="text-sm md:text-lg text-primary italic leading-relaxed font-poppins">
              A recent review study highlights that "mutations in key surfactant components, including SP‑B and SP‑C, result in clinical manifestations 
              ranging from severe neonatal respiratory failure to interstitial lung disease 
              in adults" (Cooney et al., 2022, p. X).
            </p>
          </blockquote>

          <p className="text-sm md:text-lg text-primary leading-relaxed font-poppins">
            This type of studies support our decision to maintain a broad scope where we can 
            develop and compare differences in protein expression, processing and folding according to systems from E. coli, Y. lipolytica and P. pastoris, to enhance the production of 
            surfactant proteins and provide flexibility allowing to adjust therapeutic strategies according to pathology 
            and patient profile.
          </p>
        </div>

        <div className="text-xs md:text-sm text-primary mb-8 md:mb-10 p-4 md:p-4 bg-background border-l-4 border-blue-400 rounded">
          <p className="font-semibold mb-1 font-poppins">Reference:</p>
          <p className="font-poppins leading-relaxed">Cooney, A. L., Wambach, J. A., Sinn, P. L., & McCray Jr, P. B. (2022). Gene therapy potential for 
          genetic disorders of surfactant dysfunction. <em>Frontiers in Genome Editing</em>, 3, 785829. <a href="https://doi.org/10.3389/fgeed.2021.785829" className="text-blue-600 hover:underline break-all">https://doi.org/10.3389/fgeed.2021.785829</a>
          </p>
        </div>

        <h2 className="text-2xl md:text-3xl font-unbounded font-semibold text-primary mb-6 md:mb-6 mt-10 md:mt-12 border-b-2 border-primary pb-2">EDUCATION - OUTREACH PROGRAM</h2>

        <p className="text-sm md:text-lg text-primary/80 mb-6 leading-relaxed font-poppins">
          As part of the Human Practices component, our team proposes a transversal educational program 
          designed to bring science and synthetic biology closer to students and communities, 
          using our pulmonary surfactant project as the main axis.
        </p>

        <div className=" bg-primary/10 p-6 md:p-6 rounded-lg mb-8 md:mb-8">
          <p className="text-sm md:text-lg text-primary leading-relaxed font-poppins">
            We know that many educational institutions value not only learning about innovative projects, but 
            also having activities that are aligned with their educational plans and contribute something of 
            value to their students. Therefore, we propose to generate content and experiences that not only inform 
            about pulmonary surfactant, but also help students understand the scientific method, 
            critical thinking and the importance of scientific knowledge in everyday life.
          </p>
        </div>

        <div className="bg-white rounded-2xl p-6 md:p-10 shadow-2xl border border-gray-100">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 md:w-24 md:h-24 bg-primary rounded-full mb-4 md:mb-6 shadow-lg">
              <Target className="w-6 h-6 md:w-10 md:h-10 text-white" />
            </div>
            <h4 className="text-2xl md:text-4xl font-unbounded font-semibold mb-4 md:mb-6 text-primary">Objective</h4>
            <div className="w-24 md:w-32 h-1 bg-primary mx-auto mb-6 md:mb-8 rounded-full"></div>
            <p className="text-base md:text-xl leading-relaxed font-poppins text-primary/80 max-w-4xl mx-auto">
              These activities are designed to adapt to different educational levels and sociocultural contexts. Our objective is not only to disseminate our project, but to spark scientific curiosity and help form citizens who are more aware of the impact of science and its various disciplines on society.
            </p>
          </div>
        </div>

        <h2 className="text-2xl md:text-3xl font-unbounded font-semibold text-primary mb-6 md:mb-6 mt-10 md:mt-12 border-b-2 border-primary pb-2">ACTIVITIES</h2>

        <div className="grid gap-6 md:gap-6 mb-8 md:mb-8">
          <div className="bg-white border border-gray-200 rounded-lg p-6 md:p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex flex-col md:flex-row items-start space-y-4 md:space-y-0 md:space-x-4">
              <div className="bg-primary text-white rounded-full p-3 mx-4 flex-shrink-0">
                <MessageCircle className="w-7 h-7" />
              </div>
              <div className="flex-1 text-center md:text-left">
                <h4 className="text-lg md:text-xl font-unbounded font-semibold text-primary mb-4 md:mb-3 border-b-2 border-primary pb-1">
                  Talks and discussion panels with high school and university students
                </h4>
                <p className="text-sm md:text-lg text-primary mb-4 md:mb-4 leading-relaxed font-poppins">
                  {/* Dejar espacio para agregar texto */}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-6 md:p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex flex-col md:flex-row items-start space-y-4 md:space-y-0 md:space-x-4">
              <div className="bg-primary text-white rounded-full p-3 mx-4 flex-shrink-0">
                <Video className="w-7 h-7" />
              </div>
              <div className="flex-1 text-center md:text-left">
                <h4 className="text-lg md:text-xl font-unbounded font-semibold text-primary mb-2 md:mb-3 border-b-2 border-primary pb-1">
                  Audiovisual Capsules and Digital Material
                </h4>
                <h5 className="text-base md:text-lg font-semibold text-primary mb-3">Interview with dr Noralizbeth Lara Flores</h5>
                
                <div className="bg-gradient-to-tl from-primary/15 to-white rounded-3xl p-4 md:p-6 border border-primary/30 mb-4">
                  <div className="text-center mb-4">
                    <h6 className="text-sm md:text-base font-medium text-primary mb-2">Interview with an expert</h6>
                    <p className="text-xs md:text-sm text-primary/80">
                      Why are yeasts key in synthetic biology? | iGEM BUAP-Puebla
                    </p>
                  </div>
                  
                  <div className="relative max-w-4xl mx-auto">
                    <div className="aspect-video bg-white rounded-2xl shadow-2xl border border-primary/30 overflow-hidden">
                      <iframe
                        className="w-full h-full rounded-2xl"
                        src="https://www.youtube.com/embed/A3ZbLjDKfH0"
                        title="Why are yeasts key in synthetic biology? | iGEM BUAP-Puebla"
                        frameBorder="0"
                        allowFullScreen
                        sandbox="allow-same-origin allow-scripts allow-popups"
                      >
                        Your browser does not support the embedded video element.
                      </iframe>
                    </div>
                  </div>
                </div>

                <p className="text-sm md:text-lg text-primary mb-3 md:mb-4 leading-relaxed font-poppins">
                  {/* Dejar espacio para agregar texto */}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-4 md:p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex flex-col md:flex-row items-start space-y-3 md:space-y-0 md:space-x-4">
              <div className="bg-primary text-white rounded-full p-3 mx-4 flex-shrink-0">
                <Users className="w-7 h-7" />
              </div>
              <div className="flex-1 text-center md:text-left">
                <h4 className="text-lg md:text-xl font-unbounded font-semibold text-primary mb-2 md:mb-3 border-b-2 border-primary pb-1">
                  Interactive workshops in schools (elementary to high school)
                </h4>
                <p className="text-sm md:text-lg text-primary mb-3 md:mb-4 leading-relaxed font-poppins">
                  {/* Dejar espacio para agregar texto */}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export { Education };

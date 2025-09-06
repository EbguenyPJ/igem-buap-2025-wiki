import { Lightbulb, Users, Award } from "lucide-react";

const History = () => {
  return (
    <div className="font-nunito">
      <header className="w-full">
        <div
          className="w-full"
          style={{
            backgroundImage: `linear-gradient(to right, var(--primary), oklch(from var(--primary) l c h / 0.5))`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        >
          <div className="px-4 py-16 md:py-24 flex items-center min-h-[220px] md:min-h-[320px]">
            <h1 className="text-4xl md:text-6xl font-unbounded font-semibold text-white pl-8 md:pl-16">History</h1>
          </div>
        </div>
      </header>
      <div className="w-full px-24 py-8 bg-white">
        <div>
          <div>
            {/* Hero Introduction */}
            <div className="bg-[var(--background)] p-4 md:p-8 rounded-lg mb-6 md:mb-10">
              <h2 className="text-2xl md:text-3xl font-unbounded font-semibold text-[var(--primary)] mb-4 md:mb-6">THE BEGINNING OF OUR STORY</h2>
              <p className="text-base md:text-xl text-[var(--primary)]/90 leading-relaxed font-poppins">
                <strong>November 14, 2024</strong> - In mid-November 2024 (exactly November 14), a group of students (volunteers from the central research laboratory of the Faculty of Medicine), with a common goal.
              </p>
            </div>

            {/* Timeline Cards */}
            <div className="grid gap-4 md:gap-8 mb-6 md:mb-10">
              
              {/* Card 1: The Dream */}
              <div className="bg-white border border-gray-200 rounded-lg p-4 md:p-8 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex flex-col md:flex-row items-start space-y-3 md:space-y-0 md:space-x-4">
                  <div className="bg-[var(--primary)] text-white rounded-full p-3 mx-4 flex-shrink-0">
                    <Lightbulb className="w-6 h-6 md:w-8 md:h-8 text-white" />
                  </div>
                  <div className="flex-1 text-center md:text-left">
                    <h3 className="text-xl md:text-2xl font-unbounded font-semibold text-[var(--primary)] mb-3 md:mb-4 border-b-2 border-[var(--primary)] pb-1">The Dream is Born</h3>
                    <p className="text-[var(--foreground)] leading-relaxed font-poppins mb-3 md:mb-4 text-sm md:text-lg">
                      Driven by curiosity and the desire to learn, they decided to contribute to the world with a project that would transcend. 
                      Thus was born the initiative to be part of iGEM.
                    </p>
                    <div className="bg-[var(--background)] p-3 md:p-4 rounded-lg">
                      <p className="text-xs md:text-sm text-[var(--primary)] font-medium italic font-poppins">
                        "A space where science and creativity converge to materialize ideas"
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card 2: The Search */}
              <div className="bg-white border border-gray-200 rounded-lg p-4 md:p-8 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex flex-col md:flex-row items-start space-y-4 md:space-y-0 md:space-x-6">
                  <div className="bg-[var(--primary)] text-white rounded-full p-3 mx-4 flex-shrink-0">
                    <Users className="w-6 h-6 md:w-8 md:h-8 text-white" />
                  </div>
                  <div className="flex-1 text-center md:text-left">
                    <h3 className="text-xl md:text-2xl font-unbounded font-semibold text-[var(--primary)] mb-3 md:mb-4 border-b-2 border-[var(--primary)] pb-1">The Search for Purpose</h3>
                    <p className="text-[var(--foreground)] leading-relaxed font-poppins mb-3 md:mb-4 text-sm md:text-lg">
                      From the beginning, we knew we wanted to address a real medical problem—something that touches lives. Through brainstorming and literature review discussions, we arrived at <strong>pulmonary surfactant</strong>: a vital, complex molecule that is often inaccessible to those who need it most.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
                      <div className="bg-[var(--destructive)]/20 p-3 md:p-4 rounded-lg">
                        <h4 className="font-semibold text-[var(--destructive)] mb-2 text-sm md:text-lg font-unbounded">Real Problem</h4>
                        <p className="text-xs md:text-base text-[var(--destructive)] font-poppins">Respiratory diseases that affect lives</p>
                      </div>
                      <div className="bg-[var(--chart-2)]/20 p-3 md:p-4 rounded-lg">
                        <h4 className="font-semibold text-[var(--chart-2)] mb-2 text-sm md:text-lg font-unbounded">Innovative Solution</h4>
                        <p className="text-xs md:text-base text-[var(--chart-2)] font-poppins">Accessible pulmonary surfactant</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card 3: The Objective */}
              <div className="bg-white border border-gray-200 rounded-lg p-4 md:p-8 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex flex-col md:flex-row items-start space-y-4 md:space-y-0 md:space-x-6">
                  <div className="bg-[var(--primary)] text-white rounded-full p-3 mx-4 flex-shrink-0">
                    <Award className="w-6 h-6 md:w-8 md:h-8 text-white" />
                  </div>
                  <div className="flex-1 text-center md:text-left">
                    <h3 className="text-xl md:text-2xl font-unbounded font-semibold text-[var(--primary)] mb-3 md:mb-4 border-b-2 border-[var(--primary)] pb-1">The Objective</h3>
                    <p className="text-[var(--foreground)] leading-relaxed font-poppins mb-4 md:mb-6 text-sm md:text-lg">
                      Our objective became clear at that moment: to design an accessible and effective alternative that could make a difference in the treatment of respiratory diseases.
                    </p>
                    <p className="text-[var(--foreground)] leading-relaxed font-poppins text-sm md:text-lg">
                      This project was born not only from scientific curiosity, but also from a deep desire to contribute something meaningful to our community.
                    </p>
                  </div>
                </div>
              </div>

            </div>

            <div className="bg-white rounded-2xl p-6 md:p-10 shadow-2xl border border-gray-100">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 md:w-24 md:h-24 bg-[var(--primary)] rounded-full mb-4 md:mb-6 shadow-lg">
                  <Lightbulb className="w-8 h-8 md:w-12 md:h-12 text-white" />
                </div>
                <h3 className="text-2xl md:text-4xl font-unbounded font-semibold mb-4 md:mb-6 text-[var(--primary)]">Our Philosophy</h3>
                <div className="w-24 md:w-32 h-1 bg-[var(--primary)] mx-auto mb-6 md:mb-8 rounded-full"></div>
                <blockquote className="text-base md:text-xl leading-relaxed font-poppins italic text-[var(--foreground)] max-w-4xl mx-auto">
                  "We believe that when science is done with heart, it becomes breath for those who need it."
                </blockquote>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export { History };

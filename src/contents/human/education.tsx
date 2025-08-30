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
    <div className="font-nunito">
      <header className="w-full">
        <div className="w-full bg-gradient-to-r">
          <div className="flex min-h-[220px] items-center px-4 py-16 md:min-h-[320px] md:py-24">
            <h1 className="font-poppins pl-8 text-4xl font-bold text-white md:pl-16 md:text-6xl">
              Education
            </h1>
          </div>
        </div>
      </header>
      <div className="w-full bg-white px-16 py-8">
        <h2 className="font-poppins mt-4 mb-4 border-b-2 border-[var(--hp-container-border-strong)] pb-2 text-2xl font-semibold text-[var(--color-primary)] md:mt-6 md:mb-6 md:text-3xl">
          TARGET AUDIENCE
        </h2>

        <p className="font-nunito mb-4 text-sm leading-relaxed text-[var(--hp-card-content-text)] md:text-lg">
          Our iGEM BUAP-Puebla project targets people with pulmonary surfactant deficiency,
          recognizing that this deficiency can manifest in various pathologies and conditions, both
          genetic and acquired, affecting different age groups. We found in the literature that many
          of these pathologies point to mutations in the proteins that compose pulmonary surfactant
          (SP-A, SP-B, SP-C and SP-D), especially the hydrophobic ones SP-B and SP-C causing
          disorders that affect from neonates to adults, so we detected potential in the SP-B
          protein for its therapeutic impact, given that these proteins are essential for reducing
          surface tension in the alveoli.
        </p>

        <div className="mb-6 rounded-lg bg-[var(--hp-container-bg)] p-4 md:p-6">
          <blockquote className="mb-4 rounded border-l-4 border-[var(--hp-container-border-strong)] bg-white p-3 pl-3 md:p-4 md:pl-4">
            <p className="font-nunito text-sm leading-relaxed text-[var(--hp-card-content-text)] italic md:text-lg">
              A recent review study highlights that "mutations in key surfactant components,
              including SP‑B and SP‑C, result in clinical manifestations ranging from severe
              neonatal respiratory failure to interstitial lung disease in adults" (Cooney et al.,
              2022, p. X).
            </p>
          </blockquote>

          <p className="font-nunito text-sm leading-relaxed text-[var(--hp-card-content-text)] md:text-lg">
            This type of studies support our decision to maintain a broad scope where we can develop
            and compare differences in protein expression, processing and folding according to
            systems from E. coli, Y. lipolytica and P. pastoris, to enhance the production of
            surfactant proteins and provide flexibility allowing to adjust therapeutic strategies
            according to pathology and patient profile.
          </p>
        </div>

        <div className="mb-6 rounded border-l-4 border-blue-400 bg-[var(--hp-quote)] p-3 text-xs text-[var(--hp-card-content-text)] md:mb-10 md:p-4 md:text-sm">
          <p className="font-nunito mb-1 font-semibold">Reference:</p>
          <p className="font-nunito leading-relaxed">
            Cooney, A. L., Wambach, J. A., Sinn, P. L., & McCray Jr, P. B. (2022). Gene therapy
            potential for genetic disorders of surfactant dysfunction.{" "}
            <em>Frontiers in Genome Editing</em>, 3, 785829.{" "}
            <a
              href="https://doi.org/10.3389/fgeed.2021.785829"
              className="break-all text-blue-600 hover:underline"
            >
              https://doi.org/10.3389/fgeed.2021.785829
            </a>
          </p>
        </div>

        <h2 className="font-poppins mt-8 mb-4 border-b-2 border-[var(--hp-container-border-strong)] pb-2 text-2xl font-semibold text-[var(--color-primary)] md:mt-12 md:mb-6 md:text-3xl">
          EDUCATION - OUTREACH PROGRAM
        </h2>

        <p className="font-nunito mb-4 text-sm leading-relaxed text-[var(--hp-card-content-text)] md:text-lg">
          As part of the Human Practices component, our team proposes a transversal educational
          program designed to bring science and synthetic biology closer to students and
          communities, using our pulmonary surfactant project as the main axis.
        </p>

        <div className="mb-6 rounded-lg bg-[var(--hp-quote)] p-4 md:mb-8 md:p-6">
          <p className="font-nunito text-sm leading-relaxed text-[var(--hp-card-content-text)] md:text-lg">
            We know that many educational institutions value not only learning about innovative
            projects, but also having activities that are aligned with their educational plans and
            contribute something of value to their students. Therefore, we propose to generate
            content and experiences that not only inform about pulmonary surfactant, but also help
            students understand the scientific method, critical thinking and the importance of
            scientific knowledge in everyday life.
          </p>
        </div>

        <p className="font-nunito mb-4 text-sm leading-relaxed text-[var(--hp-card-content-text)] md:text-lg">
          Among the proposed activities are:
        </p>

        <div className="mb-6 grid gap-4 md:mb-8 md:gap-6">
          <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-md md:p-6">
            <div className="flex flex-col items-start space-y-3 md:flex-row md:space-y-0 md:space-x-4">
              <div className="mx-4 flex-shrink-0 rounded-full bg-[var(--hp-icons-bg)] p-2 text-white">
                <Users className="h-8 w-8" />
              </div>
              <div className="flex-1 text-center md:text-left">
                <h4 className="font-poppins mb-2 border-b-2 border-[var(--hp-container-border-strong)] pb-1 text-lg font-semibold text-[var(--hp-icons-bg)] md:mb-3 md:text-xl">
                  Interactive workshops in schools (elementary to high school)
                </h4>
                <p className="font-nunito mb-3 text-sm leading-relaxed text-[var(--hp-card-content-text)] md:mb-4 md:text-lg">
                  where through playful dynamics, models and simulated experiments, students will be
                  able to learn:
                </p>
                <ul className="space-y-2 text-left">
                  <li className="flex items-start text-sm text-[var(--hp-card-content-text)] md:text-lg">
                    <span className="mr-2 text-[var(--primary-color)]">•</span>
                    What is pulmonary surfactant and why is it vital for breathing?
                  </li>
                  <li className="flex items-start text-sm text-[var(--hp-card-content-text)] md:text-lg">
                    <span className="mr-2 text-[var(--primary-color)]">•</span>
                    How does the human body work from a cellular perspective?
                  </li>
                  <li className="flex items-start text-sm text-[var(--hp-card-content-text)] md:text-lg">
                    <span className="mr-2 text-[var(--primary-color)]">•</span>
                    How does synthetic biology work?
                  </li>
                  <li className="flex items-start text-sm text-[var(--hp-card-content-text)] md:text-lg">
                    <span className="mr-2 text-[var(--primary-color)]">•</span>
                    How can science help save lives?
                  </li>
                  <li className="flex items-start text-sm text-[var(--hp-card-content-text)] md:text-lg">
                    <span className="mr-2 text-[var(--primary-color)]">•</span>
                    How to use the scientific method to solve a real-life problem?
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-md md:p-6">
            <div className="flex flex-col items-start space-y-3 md:flex-row md:space-y-0 md:space-x-4">
              <div className="mx-4 flex-shrink-0 rounded-full bg-[var(--hp-icons-bg)] p-2 text-white">
                <BookOpen className="h-8 w-8" />
              </div>
              <div className="flex-1 text-center md:text-left">
                <h4 className="font-poppins mb-2 border-b-2 border-[var(--hp-container-border-strong)] pb-1 text-lg font-semibold text-[var(--hp-icons-bg)] md:mb-3 md:text-xl">
                  Educational Laboratory Activities
                </h4>
                <p className="font-nunito text-sm leading-relaxed text-[var(--hp-card-content-text)] md:text-lg">
                  Such as DNA extraction with household materials, to spark interest in molecular
                  biology and show the experimental basis of our project.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-md md:p-6">
            <div className="flex flex-col items-start space-y-3 md:flex-row md:space-y-0 md:space-x-4">
              <div className="mx-4 flex-shrink-0 rounded-full bg-[var(--hp-icons-bg)] p-2 text-white">
                <Video className="h-8 w-8" />
              </div>
              <div className="flex-1 text-center md:text-left">
                <h4 className="font-poppins mb-2 border-b-2 border-[var(--hp-container-border-strong)] pb-1 text-lg font-semibold text-[var(--hp-icons-bg)] md:mb-3 md:text-xl">
                  Audiovisual Capsules and Digital Material
                </h4>
                <p className="font-nunito mb-3 text-sm leading-relaxed text-[var(--hp-card-content-text)] md:mb-4 md:text-lg">
                  Designed for social media and school platforms, using accessible and visually
                  engaging language, covering topics such as:
                </p>
                <ul className="space-y-2 text-left">
                  <li className="flex items-start text-sm text-[var(--hp-card-content-text)] md:text-lg">
                    <span className="mr-2 text-[var(--color-primary)]">•</span>
                    What do scientists do in a laboratory?
                  </li>
                  <li className="flex items-start text-sm text-[var(--hp-card-content-text)] md:text-lg">
                    <span className="mr-2 text-[var(--color-primary)]">•</span>
                    How is a biotechnological solution developed?
                  </li>
                  <li className="flex items-start text-sm text-[var(--hp-card-content-text)] md:text-lg">
                    <span className="mr-2 text-[var(--color-primary)]">•</span>
                    What challenges does respiratory health face around the world?
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-md md:p-6">
            <div className="flex flex-col items-start space-y-3 md:flex-row md:space-y-0 md:space-x-4">
              <div className="mx-4 flex-shrink-0 rounded-full bg-primary p-2 text-white">
                <MessageCircle className="size-6" />
              </div>
              <div className="flex-1 text-center md:text-left">
                <h4 className="font-poppins mb-2 border-b-2 border-[var(--hp-container-border-strong)] pb-1 text-lg font-semibold text-[var(--hp-icons-bg)] md:mb-3 md:text-xl">
                  Talks and discussion panels with high school and university students
                </h4>
                <p className="font-nunito mb-3 text-sm leading-relaxed text-[var(--hp-card-content-text)] md:mb-4 md:text-lg">
                  to discuss:
                </p>
                <ul className="space-y-2 text-left">
                  <li className="flex items-start text-sm text-[var(--hp-card-content-text)] md:text-lg">
                    <span className="mr-2 text-[var(--color-primary)]">•</span>
                    Biotechnology as a career of the future.
                  </li>
                  <li className="flex items-start text-sm text-[var(--hp-card-content-text)] md:text-lg">
                    <span className="mr-2 text-[var(--color-primary)]">•</span>
                    Ethics in science.
                  </li>
                  <li className="flex items-start text-sm text-[var(--hp-card-content-text)] md:text-lg">
                    <span className="mr-2 text-[var(--color-primary)]">•</span>
                    The role of youth in developing solutions for public health problems.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-2xl md:p-10">
          <div className="text-center">
            {/* <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full shadow-lg md:mb-6 md:h-24 md:w-24"> */}
            <Target className="m-auto my-10 h-6 w-6 text-primary md:h-10 md:w-10" />
            {/* </div> */}
            <h4 className="font-poppins mb-4 text-2xl font-semibold text-[var(--hp-icons-bg)] md:mb-6 md:text-4xl">
              Objective
            </h4>
            <div className="mx-auto mb-6 h-1 w-24 rounded-full bg-gradient-to-r from-[var(--hp-icons-bg)] to-[var(--hp-icons-bg)]/60 md:mb-8 md:w-32"></div>
            <p className="font-nunito mx-auto max-w-4xl text-base leading-relaxed text-[var(--hp-card-content-text)] md:text-xl">
              These activities are designed to adapt to different educational levels and
              sociocultural contexts. Our objective is not only to disseminate our project, but to
              spark scientific curiosity and help form citizens who are more aware of the impact of
              science and its various disciplines on society.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export { Education };

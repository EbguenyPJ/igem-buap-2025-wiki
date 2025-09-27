import { History } from "@/contents/human/history";
import { Us } from "@/contents/human/us";
import IntegratedHumanPractices from "@/components/human-practices/IntegratedHumanPractices";
import { useEffect } from "react";

export function HumanPractices() {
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
      {/* Main Title */}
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
            <h1 className="text-2xl md:text-4xl lg:text-6xl font-unbounded font-semibold text-white">Human Practices</h1>
          </div>
        </div>
      </header>

      <div className="w-full bg-white">
        {/* HISTORY SECTION */}
        <section id="history" className="mb-16 md:mb-20">
          <div className="text-center mb-8 md:mb-12 px-4 md:px-8 lg:px-24 pt-8">
            <h2 className="text-3xl md:text-4xl font-unbounded font-semibold text-primary mb-4">History</h2>
            <div className="w-24 md:w-32 h-1 bg-primary mx-auto mb-6 rounded-full"></div>
          </div>
          <History />
        </section>

        {/* ABOUT US SECTION */}
        <section id="about-us" className="mb-16 md:mb-20">
          <div className="text-center mb-8 md:mb-12 px-4 md:px-8 lg:px-24">
            <h2 className="text-3xl md:text-4xl font-unbounded font-semibold text-primary mb-4">About Us</h2>
            <div className="w-24 md:w-32 h-1 bg-primary mx-auto mb-6 rounded-full"></div>
          </div>
          <Us />
        </section>

        {/* INTEGRATED HUMAN PRACTICES SECTION */}
        <section id="integrated-human-practices" className="mb-16 md:mb-20">
          <div className="text-center mb-8 md:mb-12 px-4 md:px-8 lg:px-24">
            <h2 className="text-3xl md:text-4xl font-unbounded font-semibold text-primary mb-4">Integrated Human Practices</h2>
            <div className="w-24 md:w-32 h-1 bg-primary mx-auto mb-6 rounded-full"></div>
          </div>
          <IntegratedHumanPractices />
        </section>
      </div>
    </div>
  );
}

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Clock, Lightbulb, Users, Award } from "lucide-react";
import { useEffect } from "react";

export function History() {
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
        <div className="w-full">
          <div className="flex min-h-[220px] items-center px-4 py-16 md:min-h-[320px] md:py-24">
            <h1 className="font-poppins pl-8 text-4xl text-white md:pl-16 md:text-6xl">History</h1>
          </div>
        </div>
      </header>
      <div className="w-full bg-white px-4 py-8">
        <div>
          <div>
            {/* Hero Introduction */}
            <div className="mb-6 rounded-lg bg-gradient-to-r from-blue-50 to-indigo-50 p-4 md:mb-10 md:p-8">
              <h2 className="font-poppins mb-4 text-2xl font-semibold text-[#292B60] md:mb-6 md:text-3xl">
                THE BEGINNING OF OUR STORY
              </h2>
              <p className="font-nunito text-base leading-relaxed text-gray-700 md:text-xl">
                <strong>November 14, 2024</strong> - In mid-November 2024 (exactly November 14), a
                group of students (volunteers from the central research laboratory of the Faculty of
                Medicine), with a common goal.
              </p>
            </div>

            {/* Timeline Cards */}
            <div className="mb-6 grid gap-4 md:mb-10 md:gap-8">
              {/* Card 1: The Dream */}
              <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-md md:p-8">
                <div className="flex flex-col items-start space-y-4 md:flex-row md:space-y-0 md:space-x-6">
                  <div className="mx-auto flex-shrink-0 rounded-full bg-[#292B60] p-3 text-white md:mx-0">
                    <Lightbulb className="h-6 w-6" />
                  </div>
                  <div className="flex-1 text-center md:text-left">
                    <h3 className="font-poppins mb-3 border-b-2 border-[#1d2f57] pb-1 text-xl font-semibold text-[#292B60] md:mb-4 md:text-2xl">
                      The Dream is Born
                    </h3>
                    <p className="font-nunito mb-3 text-sm leading-relaxed text-gray-700 md:mb-4 md:text-lg">
                      Driven by curiosity and the desire to learn, they decided to contribute to the
                      world with a project that would transcend. Thus was born the initiative to be
                      part of iGEM.
                    </p>
                    <div className="rounded-lg bg-blue-50 p-3 md:p-4">
                      <p className="text-xs font-medium text-[#292B60] italic md:text-sm">
                        "A space where science and creativity converge to materialize ideas"
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card 2: The Search */}
              <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-md md:p-8">
                <div className="flex flex-col items-start space-y-4 md:flex-row md:space-y-0 md:space-x-6">
                  <div className="mx-auto flex-shrink-0 rounded-full bg-[#292B60] p-3 text-white md:mx-0">
                    <Users className="h-6 w-6" />
                  </div>
                  <div className="flex-1 text-center md:text-left">
                    <h3 className="font-poppins mb-3 border-b-2 border-[#1d2f57] pb-1 text-xl font-semibold text-[#292B60] md:mb-4 md:text-2xl">
                      The Search for Purpose
                    </h3>
                    <p className="font-nunito mb-3 text-sm leading-relaxed text-gray-700 md:mb-4 md:text-lg">
                      From the beginning, we knew we wanted to address a real medical
                      problem—something that touches lives. Through brainstorming and literature
                      review discussions, we arrived at <strong>pulmonary surfactant</strong>: a
                      vital, complex molecule that is often inaccessible to those who need it most.
                    </p>
                    <div className="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4">
                      <div className="rounded-lg bg-red-50 p-3 md:p-4">
                        <h4 className="mb-2 text-sm font-semibold text-red-800 md:text-lg">
                          Real Problem
                        </h4>
                        <p className="text-xs text-red-700 md:text-base">
                          Respiratory diseases that affect lives
                        </p>
                      </div>
                      <div className="rounded-lg bg-green-50 p-3 md:p-4">
                        <h4 className="mb-2 text-sm font-semibold text-green-800 md:text-lg">
                          Innovative Solution
                        </h4>
                        <p className="text-xs text-green-700 md:text-base">
                          Accessible pulmonary surfactant
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card 3: The Objective */}
              <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-md md:p-8">
                <div className="flex flex-col items-start space-y-4 md:flex-row md:space-y-0 md:space-x-6">
                  <div className="mx-auto flex-shrink-0 rounded-full bg-[#292B60] p-3 text-white md:mx-0">
                    <Award className="h-6 w-6" />
                  </div>
                  <div className="flex-1 text-center md:text-left">
                    <h3 className="font-poppins mb-3 border-b-2 border-[#1d2f57] pb-1 text-xl font-semibold text-[#292B60] md:mb-4 md:text-2xl">
                      The Objective
                    </h3>
                    <p className="font-nunito mb-4 text-sm leading-relaxed text-gray-700 md:mb-6 md:text-lg">
                      Our objective became clear at that moment: to design an accessible and
                      effective alternative that could make a difference in the treatment of
                      respiratory diseases.
                    </p>
                    <p className="font-nunito text-sm leading-relaxed text-gray-700 md:text-lg">
                      This project was born not only from scientific curiosity, but also from a deep
                      desire to contribute something meaningful to our community.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Our Philosophy - Redesigned */}
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-2xl md:p-10">
              <div className="text-center">
                <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#1d2f57] to-[#2d4f77] to-white shadow-lg md:mb-6 md:h-24 md:w-24">
                  <Lightbulb className="h-8 w-8 text-white md:h-12 md:w-12" />
                </div>
                <h3 className="font-poppins mb-4 text-2xl font-semibold text-[#292B60] md:mb-6 md:text-4xl">
                  Our Philosophy
                </h3>
                <div className="mx-auto mb-6 h-1 w-24 rounded-full bg-gradient-to-r from-[#1d2f57] to-[#2d4f77] md:mb-8 md:w-32"></div>
                <blockquote className="font-nunito mx-auto max-w-4xl text-base leading-relaxed text-gray-700 italic md:text-xl">
                  "We believe that when science is done with heart, it becomes breath for those who
                  need it."
                </blockquote>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

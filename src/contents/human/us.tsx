import { Heart, Target, Star } from "lucide-react";
import { useEffect } from "react";

const Us = () => {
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
        <div className="from w-full">
          <div className="flex min-h-[220px] items-center px-4 py-16 md:min-h-[320px] md:py-24">
            <h1 className="font-poppins pl-8 text-4xl font-bold text-white md:pl-16 md:text-6xl">
              About Us
            </h1>
          </div>
        </div>
      </header>
      <div className="w-full bg-white px-4 py-8">
        <div>
          <div>
            {/* Bioethics Section - Redesigned */}
            <div className="mb-6 rounded-2xl border border-gray-100 bg-white p-6 shadow-2xl md:mb-10 md:p-10">
              <div className="mb-6 text-center md:mb-10">
                <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-[linear-gradient(to_bottom_right,var(--hp-gradient-start),var(--hp-gradient-mid),var(--hp-gradient-end))] shadow-lg md:mb-6 md:h-24 md:w-24">
                  <span className="text-2xl md:text-4xl">⚖️</span>
                </div>
                <h2 className="font-poppins mb-3 text-2xl font-semibold text-[var(--color-primary)] md:mb-4 md:text-4xl">
                  Bioethics
                </h2>
                <div className="mx-auto mb-4 h-1 w-24 rounded-full bg-gradient-to-r from-[var(--hp-gradient-start)] to-[var(--hp-gradient-end)] md:mb-6 md:w-32"></div>
                <p className="font-nunito mx-auto max-w-3xl text-base leading-relaxed text-[var(--hp-card-content-text)] md:text-xl">
                  The three values that define us are: Sustainability, solidarity and service
                </p>
              </div>

              <div className="mb-6 text-center md:mb-8">
                <h3 className="font-poppins text-xl font-semibold text-[var(--color-primary)] md:text-2xl">
                  🧬 Work Ethics
                </h3>
              </div>

              {/* Three Core Values Cards */}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-8">
                <div className="group relative">
                  <div className="absolute inset-0 rounded-2xl bg-[var(--hp-card-gradient-start)] opacity-0 transition-opacity duration-300 group-hover:opacity-15"></div>
                  <div className="relative rounded-2xl border-l-4 border-[var(--hp-card-gradient-start)] bg-gray-50 p-4 transition-all duration-300 hover:shadow-lg md:p-8">
                    <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[var(--hp-card-gradient-start)]/90 md:mb-6 md:h-16 md:w-16">
                      <span className="text-2xl md:text-3xl">🌱</span>
                    </div>
                    <h3 className="font-poppins mb-3 text-center text-lg font-semibold text-[var(--hp-card-gradient-start)] md:mb-4 md:text-2xl">
                      Sustainability
                    </h3>
                  </div>
                </div>

                <div className="group relative">
                  <div className="absolute inset-0 rounded-2xl bg-[var(--hp-card-gradient-mid)] opacity-0 transition-opacity duration-300 group-hover:opacity-15"></div>
                  <div className="relative rounded-2xl border-l-4 border-[var(--hp-card-gradient-mid)] bg-gray-50 p-4 transition-all duration-300 hover:shadow-lg md:p-8">
                    <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[var(--hp-card-gradient-mid)]/90 md:mb-6 md:h-16 md:w-16">
                      <span className="text-2xl md:text-3xl">🤝</span>
                    </div>
                    <h3 className="font-poppins mb-3 text-center text-lg font-semibold text-[var(--hp-card-gradient-mid)] md:mb-4 md:text-2xl">
                      Solidarity
                    </h3>
                  </div>
                </div>

                <div className="group relative">
                  <div className="absolute inset-0 rounded-2xl bg-[var(--hp-card-gradient-end)] opacity-0 transition-opacity duration-300 group-hover:opacity-15"></div>
                  <div className="relative rounded-2xl border-l-4 border-[var(--hp-card-gradient-end)] bg-gray-50 p-4 transition-all duration-300 hover:shadow-lg md:p-8">
                    <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[var(--hp-card-gradient-end)]/90 md:mb-6 md:h-16 md:w-16">
                      <span className="text-2xl md:text-3xl">💝</span>
                    </div>
                    <h3 className="font-poppins mb-3 text-center text-lg font-semibold text-[var(--hp-card-gradient-end)] md:mb-4 md:text-2xl">
                      Service
                    </h3>
                  </div>
                </div>
              </div>
            </div>

            {/* Fundamental Principles */}
            <div className="mb-6 rounded-lg border border-gray-200 bg-white p-4 shadow-sm md:mb-8 md:p-8">
              <div className="flex flex-col items-start space-y-4 md:flex-row md:space-y-0 md:space-x-6">
                <div className="mx-4 flex-shrink-0 rounded-full bg-[var(--hp-icons-bg)] p-2 text-white">
                  <Target className="h-8 w-8" />
                </div>
                <div className="flex-1 text-center md:text-left">
                  <h3 className="font-poppins mb-4 border-b-2 border-[var(--hp-container-border-strong)] pb-1 text-xl font-semibold text-[var(--color-primary)] md:mb-6 md:text-2xl">
                    1. Fundamental Principles
                  </h3>
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
                    <div className="rounded-lg border-l-4 border-[var(--hp-container-border-strong)] bg-[var(--hp-quote)] p-4 md:p-6">
                      <h4 className="font-poppins mb-2 text-sm font-semibold text-[var(--color-primary)] md:mb-3 md:text-base">
                        Mission
                      </h4>
                      <p className="font-nunito text-xs leading-relaxed text-[var(--hp-card-content-text)] md:text-sm">
                        Synthesize a pulmonary surfactant to minimize monetary cost and make it
                        accessible to the general population, while reducing environmental footprint
                        and positively impacting public health.
                      </p>
                    </div>
                    <div className="rounded-lg border-l-4 border-[var(--hp-container-border-strong)]/70 bg-[var(--hp-quote)]/60 p-4 md:p-6">
                      <h4 className="font-poppins mb-2 text-sm font-semibold text-[var(--color-primary)] md:mb-3 md:text-base">
                        Vision
                      </h4>
                      <p className="font-nunito text-xs leading-relaxed text-[var(--hp-card-content-text)] md:text-sm">
                        Promote the creation of long-term research projects focused on innovation
                        with social and environmental awareness to solve human health problems.
                      </p>
                    </div>
                  </div>
                  <h3 className="font-poppins mb-3 text-center text-lg font-semibold text-[#0a0f1a] md:mb-4 md:text-2xl">
                    Sustainability
                  </h3>
                </div>
              </div>

              {/* Applied Ethical Values */}
              <div className="mb-6 rounded-lg border border-gray-200 bg-white p-4 shadow-sm md:mb-8 md:p-8">
                <div className="flex flex-col items-start space-y-4 md:flex-row md:space-y-0 md:space-x-6">
                  <div className="mx-4 flex-shrink-0 rounded-full bg-[var(--hp-icons-bg)] p-2 text-white">
                    <Heart className="h-8 w-8" />
                  </div>
                  <div className="flex-1 text-center md:text-left">
                    <h3 className="font-poppins mb-4 border-b-2 border-[var(--hp-container-border-strong)] pb-1 text-xl font-semibold text-[var(--color-primary)] md:mb-6 md:text-2xl">
                      2. Applied Ethical Values
                    </h3>

                    <div className="space-y-4 md:space-y-6">
                      {/* Sostenibilidad */}
                      <div className="border-l-4 border-[var(--hp-card-gradient-start)] pl-4 md:pl-6">
                        <h4 className="font-poppins mb-2 text-lg font-semibold text-[var(--hp-card-gradient-start)] md:mb-3 md:text-xl">
                          A. Sustainability
                        </h4>
                        <ul className="font-nunito space-y-2 text-sm text-[var(--hp-card-content-text)] md:text-base">
                          <li>
                            <strong>Sustainable design:</strong> Development of synthetic products
                            with low-waste life cycles and reduced use of animal-derived resources.
                          </li>
                          <li>
                            <strong>Regulatory compliance:</strong> Adherence to national and
                            international environmental regulations.
                          </li>
                        </ul>
                      </div>

                      {/* Solidaridad */}
                      <div className="border-l-4 border-[var(--hp-card-gradient-mid)] pl-4 md:pl-6">
                        <h4 className="font-poppins mb-2 text-lg font-semibold text-[var(--hp-card-gradient-mid)] md:mb-3 md:text-xl">
                          B. Solidarity
                        </h4>
                        <ul className="font-nunito space-y-2 text-sm text-[var(--hp-card-content-text)] md:text-base">
                          <li>
                            <strong>Scientific collaboration:</strong> Promote access to knowledge
                            and cooperation among institutions, researchers, and communities
                            globally.
                          </li>
                          <li>
                            <strong>Internal equality:</strong> Ensure an inclusive, fair, and
                            respectful work environment.
                          </li>
                          <li>
                            <strong>Community engagement:</strong> Work with local communities to
                            ensure objectives address plausible and ethical needs.
                          </li>
                          <li>
                            <strong>Education:</strong> Participate in activities to share knowledge
                            with vulnerable sectors and promote research and science outreach.
                          </li>
                          <li>
                            <strong>Economically accessible product:</strong> Ensure affordability
                            for everyone.
                          </li>
                        </ul>
                      </div>

                      {/* Servicio */}
                      <div className="border-l-4 border-[var(--hp-card-gradient-end)] pl-4 md:pl-6">
                        <h4 className="font-poppins mb-2 text-lg font-semibold text-[var(--hp-card-gradient-end)] md:mb-3 md:text-xl">
                          C. Service
                        </h4>
                        <ul className="font-nunito space-y-2 text-sm text-[var(--hp-card-content-text)] md:text-base">
                          <li>
                            <strong>Common well-being:</strong> Our project clearly aims to improve
                            health and quality of life.
                          </li>
                          <li>
                            <strong>Transparency and accountability:</strong> Ethical and open
                            reporting of activities, processes, and results.
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Future Perspectives */}
              <div className="mb-6 rounded-lg border border-gray-200 bg-white p-4 shadow-sm md:mb-8 md:p-8">
                <div className="flex flex-col items-start space-y-4 md:flex-row md:space-y-0 md:space-x-6">
                  <div className="mx-4 flex-shrink-0 rounded-full bg-[var(--hp-icons-bg)] p-2 text-white">
                    <Star className="h-8 w-8" />
                  </div>
                  <div className="flex-1 text-center md:text-left">
                    <h3 className="font-poppins mb-4 border-b-2 border-[var(--hp-container-border-strong)] pb-1 text-xl font-semibold text-[var(--color-primary)] md:mb-6 md:text-2xl">
                      Future Perspectives
                    </h3>

                    <div className="font-nunito space-y-4 text-[var(--hp-card-content-text)] md:space-y-6">
                      <p className="text-sm leading-relaxed md:text-base">
                        The use of synthetic pulmonary surfactant represents a significant advance
                        with broad social, ethical, humanitarian, and political implications. Its
                        availability can substantially improve the quality of life for people with
                        conditions that predispose them to pulmonary fibrosis (Chronic Obstructive
                        Pulmonary Disease, COPD) and reduce neonatal mortality from Neonatal
                        Respiratory Distress Syndrome, by reducing pressure on health systems and
                        facilitating patients’ reintegration into daily and work life.
                      </p>

                      <p className="text-sm leading-relaxed md:text-base">
                        From an ethical perspective, it is necessary to guarantee universal access
                        to this vital treatment, preventing its distribution from being limited to
                        higher-income sectors, combating inequality, and respecting the
                        constitutional right to health. In this sense, synthetic pulmonary
                        surfactant becomes critically important in vulnerable contexts such as
                        marginalized communities, rural areas, or regions affected by humanitarian
                        crises, where it can mean the difference between life and death in cases of
                        respiratory failure.
                      </p>

                      <p className="text-sm leading-relaxed md:text-base">
                        From an economic standpoint, the timely implementation of pulmonary
                        surfactant can help reduce long-term costs by preventing severe respiratory
                        complications that require prolonged hospitalizations, mechanical
                        ventilation, intensive care, and complex treatments. At the same time,
                        promoting national production through public investment in biotechnology
                        would reduce dependence on costly imports and alleviate state health
                        expenditures.
                      </p>

                      <p className="text-sm leading-relaxed md:text-base">
                        Regarding environmental impact, the development of synthetic surfactants
                        avoids the use of animal derivatives, which reduces the ecological footprint
                        and promotes more sustainable processes.
                      </p>

                      <p className="text-sm leading-relaxed md:text-base">
                        Finally, from a political perspective, this advance represents an
                        opportunity for governments to incorporate synthetic surfactant into public
                        health policies, prioritizing local production and promoting equity in
                        access to medical treatments. Thus, synthetic pulmonary surfactant is
                        positioned not only as an indispensable medical tool but also as a strategic
                        resource for the future of public health.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Fundamental Principles */}
              <div className="mb-6 rounded-lg border border-gray-200 bg-white p-4 shadow-sm md:mb-8 md:p-8">
                <div className="flex flex-col items-start space-y-4 md:flex-row md:space-y-0 md:space-x-6">
                  <div className="mx-auto flex-shrink-0 rounded-full bg-[#292B60] p-3 text-white md:mx-0">
                    <Target className="h-6 w-6" />
                  </div>
                  <div className="flex-1 text-center md:text-left">
                    <h3 className="font-poppins mb-4 border-b-2 border-[#1d2f57] pb-1 text-xl font-semibold text-[#292B60] md:mb-6 md:text-2xl">
                      1. Fundamental Principles
                    </h3>

                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
                      <div className="rounded-lg border-l-4 border-[#0a0f1a] bg-[#0a0f1a]/10 p-4 md:p-6">
                        <h4 className="font-poppins mb-2 text-sm font-semibold text-[#0a0f1a] md:mb-3 md:text-base">
                          Mission
                        </h4>
                        <p className="font-nunito text-xs leading-relaxed text-[#0a0f1a]/90 md:text-sm">
                          Synthesize a pulmonary surfactant to minimize monetary cost and make it
                          accessible to the general population, while reducing environmental
                          footprint and positively impacting public health.
                        </p>
                      </div>
                      <div className="rounded-lg border-l-4 border-[#2d4f77] bg-[#2d4f77]/10 p-4 md:p-6">
                        <h4 className="font-poppins mb-2 text-sm font-semibold text-[#2d4f77] md:mb-3 md:text-base">
                          Vision
                        </h4>
                        <p className="font-nunito text-xs leading-relaxed text-[#2d4f77]/90 md:text-sm">
                          Promote the creation of long-term research projects focused on innovation
                          with social and environmental awareness to solve human health problems.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Applied Ethical Values */}
              <div className="mb-6 rounded-lg border border-gray-200 bg-white p-4 shadow-sm md:mb-8 md:p-8">
                <div className="flex flex-col items-start space-y-4 md:flex-row md:space-y-0 md:space-x-6">
                  <div className="mx-auto flex-shrink-0 rounded-full bg-[#292B60] p-3 text-white md:mx-0">
                    <Heart className="h-6 w-6" />
                  </div>
                  <div className="flex-1 text-center md:text-left">
                    <h3 className="font-poppins mb-4 border-b-2 border-[#1d2f57] pb-1 text-xl font-semibold text-[#292B60] md:mb-6 md:text-2xl">
                      2. Applied Ethical Values
                    </h3>

                    <div className="space-y-4 md:space-y-6">
                      {/* Sostenibilidad */}
                      <div className="border-l-4 border-[#0a0f1a] pl-4 md:pl-6">
                        <h4 className="font-poppins mb-2 text-lg font-semibold text-[#0a0f1a] md:mb-3 md:text-xl">
                          A. Sustainability
                        </h4>
                        <ul className="font-nunito space-y-2 text-sm text-gray-700 md:text-base">
                          <li>
                            <strong>Sustainable design:</strong> Development of synthetic products
                            with low-waste life cycles and reduced use of animal-derived resources.
                          </li>
                          <li>
                            <strong>Regulatory compliance:</strong> Adherence to national and
                            international environmental regulations.
                          </li>
                        </ul>
                      </div>

                      {/* Solidaridad */}
                      <div className="border-l-4 border-[#2d4f77] pl-4 md:pl-6">
                        <h4 className="font-poppins mb-2 text-lg font-semibold text-[#2d4f77] md:mb-3 md:text-xl">
                          B. Solidarity
                        </h4>
                        <ul className="font-nunito space-y-2 text-sm text-gray-700 md:text-base">
                          <li>
                            <strong>Scientific collaboration:</strong> Promote access to knowledge
                            and cooperation among institutions, researchers, and communities
                            globally.
                          </li>
                          <li>
                            <strong>Internal equality:</strong> Ensure an inclusive, fair, and
                            respectful work environment.
                          </li>
                          <li>
                            <strong>Community engagement:</strong> Work with local communities to
                            ensure objectives address plausible and ethical needs.
                          </li>
                          <li>
                            <strong>Education:</strong> Participate in activities to share knowledge
                            with vulnerable sectors and promote research and science outreach.
                          </li>
                          <li>
                            <strong>Economically accessible product:</strong> Ensure affordability
                            for everyone.
                          </li>
                        </ul>
                      </div>

                      {/* Servicio */}
                      <div className="border-l-4 border-[#4a6fa5] pl-4 md:pl-6">
                        <h4 className="font-poppins mb-2 text-lg font-semibold text-[#4a6fa5] md:mb-3 md:text-xl">
                          C. Service
                        </h4>
                        <ul className="font-nunito space-y-2 text-sm text-gray-700 md:text-base">
                          <li>
                            <strong>Common well-being:</strong> Our project clearly aims to improve
                            health and quality of life.
                          </li>
                          <li>
                            <strong>Transparency and accountability:</strong> Ethical and open
                            reporting of activities, processes, and results.
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Future Perspectives */}
              <div className="mb-6 rounded-lg border border-gray-200 bg-white p-4 shadow-sm md:mb-8 md:p-8">
                <div className="flex flex-col items-start space-y-4 md:flex-row md:space-y-0 md:space-x-6">
                  <div className="mx-auto flex-shrink-0 rounded-full bg-[#292B60] p-3 text-white md:mx-0">
                    <Star className="h-6 w-6" />
                  </div>
                  <div className="flex-1 text-center md:text-left">
                    <h3 className="font-poppins mb-4 border-b-2 border-[#1d2f57] pb-1 text-xl font-semibold text-[#292B60] md:mb-6 md:text-2xl">
                      Future Perspectives
                    </h3>

                    <div className="font-nunito space-y-4 text-gray-700 md:space-y-6">
                      <p className="text-sm leading-relaxed md:text-base">
                        The use of synthetic pulmonary surfactant represents a significant advance
                        with broad social, ethical, humanitarian, and political implications. Its
                        availability can substantially improve the quality of life for people with
                        conditions that predispose them to pulmonary fibrosis (Chronic Obstructive
                        Pulmonary Disease, COPD) and reduce neonatal mortality from Neonatal
                        Respiratory Distress Syndrome, by reducing pressure on health systems and
                        facilitating patients’ reintegration into daily and work life.
                      </p>

                      <p className="text-sm leading-relaxed md:text-base">
                        From an ethical perspective, it is necessary to guarantee universal access
                        to this vital treatment, preventing its distribution from being limited to
                        higher-income sectors, combating inequality, and respecting the
                        constitutional right to health. In this sense, synthetic pulmonary
                        surfactant becomes critically important in vulnerable contexts such as
                        marginalized communities, rural areas, or regions affected by humanitarian
                        crises, where it can mean the difference between life and death in cases of
                        respiratory failure.
                      </p>

                      <p className="text-sm leading-relaxed md:text-base">
                        From an economic standpoint, the timely implementation of pulmonary
                        surfactant can help reduce long-term costs by preventing severe respiratory
                        complications that require prolonged hospitalizations, mechanical
                        ventilation, intensive care, and complex treatments. At the same time,
                        promoting national production through public investment in biotechnology
                        would reduce dependence on costly imports and alleviate state health
                        expenditures.
                      </p>

                      <p className="text-sm leading-relaxed md:text-base">
                        Regarding environmental impact, the development of synthetic surfactants
                        avoids the use of animal derivatives, which reduces the ecological footprint
                        and promotes more sustainable processes.
                      </p>

                      <p className="text-sm leading-relaxed md:text-base">
                        Finally, from a political perspective, this advance represents an
                        opportunity for governments to incorporate synthetic surfactant into public
                        health policies, prioritizing local production and promoting equity in
                        access to medical treatments. Thus, synthetic pulmonary surfactant is
                        positioned not only as an indispensable medical tool but also as a strategic
                        resource for the future of public health.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Us;

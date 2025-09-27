import { useEffect } from "react";

export function Education() {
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
            <h1 className="text-2xl md:text-4xl lg:text-6xl font-unbounded font-semibold text-white">Education</h1>
          </div>
        </div>
      </header>

      <div className="w-full px-4 md:px-8 lg:px-24 py-4 md:py-8 bg-white">
        {/* TARGET AUDIENCE SECTION */}
        <section className="mb-16 md:mb-20">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-3xl md:text-4xl font-unbounded font-semibold text-primary mb-4">Target Audience</h2>
            <div className="w-24 md:w-32 h-1 bg-primary mx-auto mb-6 rounded-full"></div>
          </div>
          
          <div className="bg-white rounded-2xl p-6 md:p-8 shadow-2xl border border-gray-100">
            <p className="text-base md:text-lg leading-relaxed font-poppins text-primary/90">
              In response to the needs we identified through the surveys we conducted and our review of scientific literature, we decided to focus our medical and scientific outreach both on the general public and on healthcare professionals, encouraging them to learn more about neonatal respiratory distress syndrome, what synthetic biology is, and how it can help us address many of today's challenges. However, our purpose was not only to share what we had discovered, but also to learn from those unfamiliar with the topic and to understand how best to communicate this knowledge. At the same time, we sought to connect with those who live this reality firsthand: newborns requiring surfactant treatment, their families, and to better understand what daily life is like for them as they stay by their babies' side in the neonatal intensive care unit. We were deeply interested not only in the medical aspects of the condition, but also in the profoundly human experience of facing uncertainty, emotions, and the everyday challenges that come with caring for a child in such a fragile situation.
            </p>
          </div>
        </section>

        {/* EDUCATION - OUTREACH PROGRAM SECTION */}
        <section className="mb-16 md:mb-20">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-3xl md:text-4xl font-unbounded font-semibold text-primary mb-4">Education - Outreach Program</h2>
            <div className="w-24 md:w-32 h-1 bg-primary mx-auto mb-6 rounded-full"></div>
          </div>
          
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 md:p-8 rounded-lg border-l-4 border-primary">
            <p className="text-base md:text-lg leading-relaxed font-poppins text-primary/90 italic">
              -SE QUEDA IGUAL COMO ESTÁ EN LA WIKI-
            </p>
          </div>
        </section>

        {/* ACTIVITIES SECTION */}
        <section className="mb-16 md:mb-20">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-3xl md:text-4xl font-unbounded font-semibold text-primary mb-4">Activities</h2>
            <div className="w-24 md:w-32 h-1 bg-primary mx-auto mb-6 rounded-full"></div>
          </div>

          {/* Talks and discussion panels subsection */}
          <div className="mb-12">
            <h3 className="text-2xl md:text-3xl font-unbounded font-semibold text-primary mb-6 border-b-2 border-primary pb-2">
              Talks and discussion panels with high school and university students
            </h3>
            
            {/* Activity 1 */}
            <div className="bg-white border border-gray-200 rounded-lg p-6 md:p-8 shadow-sm mb-8">
              <h4 className="text-xl md:text-2xl font-unbounded font-semibold text-primary mb-4 border-b border-primary/30 pb-2">
                Biotechnology and Medicine: An Introduction to Recombinant Pulmonary Surfactant
              </h4>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <h5 className="font-semibold text-primary mb-2">Participants:</h5>
                  <p className="text-sm md:text-base text-primary/80 mb-4">Lya Itzel Sánchez Torres, Mariana Hernandez Cruz, Leilani Morales Serrano, Laura Jazmín Hernández Aguirre, Lucina del Carmen Tecuapetla Medina</p>
                  
                  <h5 className="font-semibold text-primary mb-2">Audience:</h5>
                  <p className="text-sm md:text-base text-primary/80">First-semester biotechnology students (~35)</p>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <h5 className="font-semibold text-primary mb-2">Activity Summary</h5>
                    <ul className="text-sm md:text-base text-primary/80 space-y-1">
                      <li>• Biotechnology: Overview of applications, body organization, central dogma, and genetic/protein engineering.</li>
                      <li>• Medicine: What pulmonary surfactant is, its role in breathing, consequences of deficiency, and current treatment challenges.</li>
                      <li>• Approach: Simple yet rigorous, highlighting the social impact of science.</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <h5 className="font-semibold text-primary mb-2">Audience Response</h5>
                  <p className="text-sm md:text-base text-primary/80">Students showed strong interest and engagement, asking thoughtful questions at the end.</p>
                </div>
                
                <div>
                  <h5 className="font-semibold text-primary mb-2">Key Insights</h5>
                  <ul className="text-sm md:text-base text-primary/80 space-y-1">
                    <li>• Clinical understanding: Students gained insight into the critical role of pulmonary surfactant in respiration</li>
                    <li>• Biotechnological application: They learned how biotechnology enables the production of recombinant surfactant</li>
                    <li>• Medical and societal impact: They recognized the significance of this innovation</li>
                  </ul>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <img 
                  src="https://static.igem.wiki/teams/5575/wikisresource/humanpractices/presentaci-n-del-equipo-al-grupo-2.webp" 
                  alt="Team presentation to biotechnology students"
                  className="w-full rounded-lg border shadow-sm"
                />
                <img 
                  src="https://static.igem.wiki/teams/5575/wikisresource/humanpractices/img-9059.webp" 
                  alt="Team presentation activity"
                  className="w-full rounded-lg border shadow-sm"
                />
              </div>
            </div>

            {/* Activity 2 */}
            <div className="bg-white border border-gray-200 rounded-lg p-6 md:p-8 shadow-sm mb-8">
              <h4 className="text-xl md:text-2xl font-unbounded font-semibold text-primary mb-4 border-b border-primary/30 pb-2">
                The Pulmonary Surfactant, Our Intimate Friend
              </h4>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <h5 className="font-semibold text-primary mb-2">Participants:</h5>
                  <p className="text-sm md:text-base text-primary/80 mb-4">Mariana Hernandez Cruz, Leilani Morales Serrano, María Fernanda López Ramírez, Yoadid Altamirano Angeles</p>
                  
                  <h5 className="font-semibold text-primary mb-2">Audience:</h5>
                  <p className="text-sm md:text-base text-primary/80">7th-semester medical students (~20)</p>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <h5 className="font-semibold text-primary mb-2">Activity Summary</h5>
                    <p className="text-sm md:text-base text-primary/80 mb-2">Duration & Context: 30-minute lecture within Dr. Sergio Alonso Soriano's course "Nosology and Clinical Aspects of the Respiratory System."</p>
                    <ul className="text-sm md:text-base text-primary/80 space-y-1">
                      <li>• General concepts of the cell and levels of biological organization</li>
                      <li>• Introduction to biotechnology: definition and applications</li>
                      <li>• Pulmonary surfactant: composition, functions, and role in respiratory physiology</li>
                      <li>• Main pathologies: RDS 1 and ARDS, and the potential impact of synthetic surfactant</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <h5 className="font-semibold text-primary mb-2">Audience Response</h5>
                  <p className="text-sm md:text-base text-primary/80">Students demonstrated strong interest and engagement, asking questions and sharing comments. Dr. Soriano congratulated the team and encouraged continued effort.</p>
                </div>
                
                <div>
                  <h5 className="font-semibold text-primary mb-2">Key Insights</h5>
                  <ul className="text-sm md:text-base text-primary/80 space-y-1">
                    <li>• Students understood how pulmonary surfactant reduces surface tension in the lungs</li>
                    <li>• They recognized the consequences of surfactant deficiency</li>
                    <li>• They appreciated surfactant as a vital ally in sustaining life</li>
                  </ul>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <img 
                  src="https://static.igem.wiki/teams/5575/wikisresource/humanpractices/agregar-un-t-tulo-zip-11.webp" 
                  alt="Medical students presentation"
                  className="w-full rounded-lg border shadow-sm"
                />
                <img 
                  src="https://static.igem.wiki/teams/5575/wikisresource/humanpractices/agregar-un-t-tulo-zip-10.webp" 
                  alt="Medical students activity"
                  className="w-full rounded-lg border shadow-sm"
                />
              </div>
            </div>

            {/* Activity 3 */}
            <div className="bg-white border border-gray-200 rounded-lg p-6 md:p-8 shadow-sm mb-8">
              <h4 className="text-xl md:text-2xl font-unbounded font-semibold text-primary mb-4 border-b border-primary/30 pb-2">
                Presentation to 7th-Semester Biotechnology Students: "Pulmonary Surfactant: Genetic Engineering for Breathing"
              </h4>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <h5 className="font-semibold text-primary mb-2">Participants:</h5>
                  <p className="text-sm md:text-base text-primary/80 mb-4">Diana Belen Marcial Reyes, Lya Itzel Sánchez Torres, Mariana Hernandez Cruz, Leilani Morales Serrano</p>
                  
                  <h5 className="font-semibold text-primary mb-2">Target Audience:</h5>
                  <p className="text-sm md:text-base text-primary/80">7th-semester biotechnology students (~30 students)</p>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <h5 className="font-semibold text-primary mb-2">Activity Summary</h5>
                    <ul className="text-sm md:text-base text-primary/80 space-y-1">
                      <li>• Introduced the recombinant pulmonary surfactant project and the team's work</li>
                      <li>• Covered technical aspects: vector design, induction strategies, protein purification</li>
                      <li>• Discussed pulmonary surfactant from a medical perspective</li>
                      <li>• Highlighted challenges of biotechnological production and advantages of recombinant products</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <h5 className="font-semibold text-primary mb-2">Audience Response</h5>
                  <p className="text-sm md:text-base text-primary/80">Students showed strong interest in technical details, asking questions about purification protocols and research strategies. Active participation indicated their engagement with applying knowledge beyond the classroom.</p>
                </div>
                
                <div>
                  <h5 className="font-semibold text-primary mb-2">Key Insights</h5>
                  <ul className="text-sm md:text-base text-primary/80 space-y-1">
                    <li>• Students learned how genetic engineering enables the production of recombinant pulmonary surfactant</li>
                    <li>• They understood the impact of engineered surfactant in treating respiratory distress syndrome</li>
                    <li>• Integration of science and medicine: They appreciated how combining molecular biology leads to practical therapies</li>
                  </ul>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <img 
                  src="https://static.igem.wiki/teams/5575/wikisresource/humanpractices/agregar-un-t-tulo-zip-9.webp" 
                  alt="Biotechnology students presentation"
                  className="w-full rounded-lg border shadow-sm"
                />
                <img 
                  src="https://static.igem.wiki/teams/5575/wikisresource/humanpractices/img-9273.webp" 
                  alt="Biotechnology students activity"
                  className="w-full rounded-lg border shadow-sm"
                />
              </div>
            </div>
          </div>

          {/* Audiovisual Capsules subsection */}
          <div className="mb-12">
            <h3 className="text-2xl md:text-3xl font-unbounded font-semibold text-primary mb-6 border-b-2 border-primary pb-2">
              Audiovisual Capsules and Digital Material
            </h3>
            
            {/* Science Communication Through Social Media */}
            <div className="bg-white border border-gray-200 rounded-lg p-6 md:p-8 shadow-sm mb-8">
              <h4 className="text-xl md:text-2xl font-unbounded font-semibold text-primary mb-4 border-b border-primary/30 pb-2">
                Science Communication Through Social Media
              </h4>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <h5 className="font-semibold text-primary mb-2">Target Audience:</h5>
                  <p className="text-sm md:text-base text-primary/80 mb-4">The general population</p>
                  
                  <h5 className="font-semibold text-primary mb-2">Audience Reached:</h5>
                  <p className="text-sm md:text-base text-primary/80">511 people total (Instagram: 351, Facebook: 39, TikTok: 105, YouTube: 16)</p>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <h5 className="font-semibold text-primary mb-2">Activity Summary</h5>
                    <ul className="text-sm md:text-base text-primary/80 space-y-1">
                      <li>• Designed infographics and edited images to explain the iGEM competition</li>
                      <li>• Created short videos using simple analogies (e.g., kittens to explain surfactant deficiency)</li>
                      <li>• Leveraged social media to connect with international iGEM teams</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <h5 className="font-semibold text-primary mb-2">Audience Response</h5>
                  <p className="text-sm md:text-base text-primary/80">The audience responded positively, engaging with posts and maintaining ongoing interaction. Our growing online community motivates us to continue promoting science and inspiring younger generations.</p>
                </div>
                
                <div>
                  <h5 className="font-semibold text-primary mb-2">Key Insights</h5>
                  <ul className="text-sm md:text-base text-primary/80 space-y-1">
                    <li>• Mass media has a broad-reaching impact and is essential for science communication</li>
                    <li>• Gained valuable experience in managing online communities</li>
                    <li>• Sharing high-quality scientific content responsibly</li>
                  </ul>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <img 
                  src="https://static.igem.wiki/teams/5575/wikisresource/humanpractices/agregar-un-t-tulo-zip-15.webp" 
                  alt="Social media science communication"
                  className="w-full rounded-lg border shadow-sm"
                />
                <img 
                  src="https://static.igem.wiki/teams/5575/wikisresource/humanpractices/agregar-un-t-tulo-zip-14.webp" 
                  alt="Social media content"
                  className="w-full rounded-lg border shadow-sm"
                />
              </div>
            </div>

            {/* Why Yeasts Are Key in Synthetic Biology */}
            <div className="bg-white border border-gray-200 rounded-lg p-6 md:p-8 shadow-sm mb-8">
              <h4 className="text-xl md:text-2xl font-unbounded font-semibold text-primary mb-4 border-b border-primary/30 pb-2">
                Why Yeasts Are Key in Synthetic Biology: Interview with Dr. Norarizbeth Lara Flores
              </h4>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <h5 className="font-semibold text-primary mb-2">Participants:</h5>
                  <p className="text-sm md:text-base text-primary/80 mb-4">Mariana Hernandez Cruz, Leilani Morales Serrano</p>
                  
                  <h5 className="font-semibold text-primary mb-2">Target Audience:</h5>
                  <p className="text-sm md:text-base text-primary/80 mb-4">Students and individuals interested in synthetic biology, microbiology, biomedicine, medicine, biochemistry, microbial genetics, pharmaceutical applications, and human health. The general public with access to the digital platform was also welcome.</p>
                  
                  <h5 className="font-semibold text-primary mb-2">Audience Reached:</h5>
                  <p className="text-sm md:text-base text-primary/80">3,047 people total (YouTube: 157, Instagram: 2,890)</p>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <h5 className="font-semibold text-primary mb-2">Activity Summary</h5>
                    <p className="text-sm md:text-base text-primary/80 mb-2">Conducted an interview with Dr. Norarizbeth Lara Flores, expert in biochemistry and microbial genetics.</p>
                    <ul className="text-sm md:text-base text-primary/80 space-y-1">
                      <li>• Advantages of using yeasts for recombinant protein expression</li>
                      <li>• Ease of handling and mechanisms for therapeutic applications</li>
                      <li>• Applications of yeast in pharmaceutical, food, and environmental industries</li>
                      <li>• Challenges, parameters for research, and expert advice</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <h5 className="font-semibold text-primary mb-2">Audience Response</h5>
                  <p className="text-sm md:text-base text-primary/80">The interview received positive feedback, with the video reaching 2,890 views on social media and being widely shared.</p>
                </div>
                
                <div>
                  <h5 className="font-semibold text-primary mb-2">Key Insights</h5>
                  <ul className="text-sm md:text-base text-primary/80 space-y-1">
                    <li>• Medical advances: Yeast-based biotechnology enabled the production of safer and more effective recombinant insulin and vaccines</li>
                    <li>• Technical advantages: Yeasts reduce contamination risks and perform post-translational modifications</li>
                    <li>• Production challenges: Success relies on controlling physicochemical parameters and using cost-effective culture media</li>
                  </ul>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <img 
                  src="https://static.igem.wiki/teams/5575/wikisresource/humanpractices/img-3896.webp" 
                  alt="Dr. Norarizbeth Lara Flores interview"
                  className="w-full rounded-lg border shadow-sm"
                />
                <img 
                  src="https://static.igem.wiki/teams/5575/wikisresource/humanpractices/img-3897.webp" 
                  alt="Yeast interview activity"
                  className="w-full rounded-lg border shadow-sm"
                />
              </div>
            </div>

            {/* Overall Impact Summary */}
            <div className="bg-gradient-to-r from-green-50 to-blue-50 p-6 md:p-8 rounded-lg border-l-4 border-green-500 mb-8">
              <h3 className="text-2xl font-semibold text-gray-800 mb-4">Overall Impact</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Overall, our scientific outreach activities reached an estimated total of <strong>14,017 people</strong>.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                Through our outreach and Human Practices activities, we connected science with society, inspiring curiosity, understanding, and collaboration. By sharing our work on recombinant pulmonary surfactant we highlighted how biotechnology can address real health and biomanufacturing challenges, demonstrating that scientific knowledge has the power to transform lives.
              </p>
              <p className="text-xs md:text-sm text-gray-600 italic">
                <strong>Disclaimer:</strong> The total audience figure is based on typical ratings and engagement metrics, and should be considered indicative only, not an exact count.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <img 
                src="https://static.igem.wiki/teams/5575/wikisresource/humanpractices/agregar-un-t-tulo-zip-6.webp" 
                alt="Overall outreach activities"
                className="w-full rounded-lg border shadow-sm"
              />
              <img 
                src="https://static.igem.wiki/teams/5575/wikisresource/humanpractices/agregar-un-t-tulo-zip-5.webp" 
                alt="Education impact summary"
                className="w-full rounded-lg border shadow-sm"
              />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

import { Target } from "lucide-react";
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

        <div className="bg-white rounded-2xl p-6 md:p-8 shadow-2xl border border-gray-100">
          <p className="text-base md:text-lg leading-relaxed font-poppins text-primary/90">
            In response to the needs we identified through the surveys we conducted and our review of scientific literature, we decided to focus our medical and scientific outreach both on the general public and on healthcare professionals, encouraging them to learn more about neonatal respiratory distress syndrome, what synthetic biology is, and how it can help us address many of today's challenges. However, our purpose was not only to share what we had discovered, but also to learn from those unfamiliar with the topic and to understand how best to communicate this knowledge. At the same time, we sought to connect with those who live this reality firsthand: newborns requiring surfactant treatment, their families, and to better understand what daily life is like for them as they stay by their babies' side in the neonatal intensive care unit. We were deeply interested not only in the medical aspects of the condition, but also in the profoundly human experience of facing uncertainty, emotions, and the everyday challenges that come with caring for a child in such a fragile situation.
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

        {/* Cultural Activities subsection */}
        <div className="mb-12">
          <h3 className="text-xl md:text-2xl font-unbounded font-semibold text-primary mb-6 border-b-2 border-primary pb-2">
            CULTURAL ACTIVITIES
          </h3>
          
          <div className="bg-white border border-gray-200 rounded-lg p-6 md:p-8 shadow-sm">
            <h4 className="text-lg md:text-xl font-unbounded font-semibold text-primary mb-4 border-b border-primary/30 pb-2">
              Visit artisans in Talavera to learn about our cultural origins and what they mean to us.
            </h4>
            
            <div className="space-y-4 mb-6">
              <div>
                <span className="font-semibold text-primary">Participants:</span>
                <span className="text-gray-700 ml-2">Lya Itzel Sánchez Torres, Mariana Hernández Cruz, Ángel Yered Rodríguez Rojas and Vanessa López Navarro, Andrea Tenahua Sánchez.</span>
              </div>
              
              <div>
                <span className="font-semibold text-primary">Target audience:</span>
                <span className="text-gray-700 ml-2">The general population</span>
              </div>
            </div>
            
            <div className="mb-6">
              <h5 className="font-semibold text-primary mb-2">Activity summary:</h5>
              <p className="text-gray-700 leading-relaxed mb-4">
                When the team was founded, one of the initial challenges was finding inspiration for our logo and mascot. We chose Talavera Poblana, a hallmark of our home state of Puebla, as the emblem for our mascot, Tochtli the teporingo.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                Talavera Poblana, which dates back to the 16th century, is a type of glazed ceramic known for its curved designs and the use of cobalt blue alongside other colours. Artisans use it to depict scenes of everyday life, floral motifs and animals on items such as plates, glasses and bowls, which can be customised according to the customer's wishes. The delicate craftsmanship of Talavera Poblana has made it an internationally recognised symbol of Mexico. Although its exact origin is uncertain, it is believed to have emerged on the border between Puebla and Tlaxcala, where clay deposits are abundant.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                As a team of people from Puebla, we identify with our origins and understand the richness of our traditions. This motivates us to value, protect and share Puebla's cultural diversity with the world. For this reason, we visited the 'Taller de Talavera del Ángel' factory in San Pablo del Monte, Tlaxcala, and we had an interview with Prisculiano Porfirio Coyotl Temalatzin to gain an in-depth understanding of the methods and history behind this legacy.
              </p>
            </div>
            
            <div className="mb-6">
              <h5 className="font-semibold text-primary mb-2">Key insights:</h5>
              <p className="text-gray-700 leading-relaxed">
                We gained a deeper understanding of the step-by-step process behind the creation of Talavera pottery, guided by an artisan. We realised that our identity is linked to many generations of traditions that must be preserved. By learning about our roots, we honour those who came before us and gain a better understanding of the present day. We recognise its international cultural value, and by sharing it with the rest of the world, we can feel proud and promote cultural exchange.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="w-full h-[200px] md:h-[280px] lg:h-[350px] flex items-center justify-center bg-gray-50 rounded-lg border shadow-sm overflow-hidden">
                <img 
                  src="https://static.igem.wiki/teams/5575/wikisresource/humanpractices/img-20250423-111417.webp" 
                  alt="Talavera pottery workshop visit"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="w-full h-[200px] md:h-[280px] lg:h-[350px] flex items-center justify-center bg-gray-50 rounded-lg border shadow-sm overflow-hidden">
                <img 
                  src="https://static.igem.wiki/teams/5575/wikisresource/humanpractices/img-20250423-wa0064.webp" 
                  alt="Talavera artisan interview"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Talks and discussion panels subsection */}
        <div className="mb-12">
          <h3 className="text-xl md:text-2xl font-unbounded font-semibold text-primary mb-6 border-b-2 border-primary pb-2">
            Talks and discussion panels with high school and university students
          </h3>
          
          <div className="space-y-8">
            {/* Activity 1 */}
            <div className="bg-white border border-gray-200 rounded-lg p-6 md:p-8 shadow-sm">
              <h4 className="text-lg md:text-xl font-unbounded font-semibold text-primary mb-4 border-b border-primary/30 pb-2">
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
                    <li>• Clinical understanding: Students gained insight into the critical role of pulmonary surfactant in respiration and the severe consequences of its deficiency in premature infants.</li>
                    <li>• Biotechnological application: They learned how biotechnology enables the production of recombinant surfactant</li>
                    <li>• Medical and societal impact: They recognized the significance of this innovation, illustrating the link between basic science and public health benefits.</li>
                  </ul>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="w-full h-[200px] md:h-[280px] lg:h-[350px] flex items-center justify-center bg-gray-50 rounded-lg border shadow-sm overflow-hidden">
                  <img 
                    src="https://static.igem.wiki/teams/5575/wikisresource/humanpractices/presentaci-n-del-equipo-al-grupo-2.webp" 
                    alt="Team presentation to biotechnology students"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="w-full h-[200px] md:h-[280px] lg:h-[350px] flex items-center justify-center bg-gray-50 rounded-lg border shadow-sm overflow-hidden">
                  <img 
                    src="https://static.igem.wiki/teams/5575/wikisresource/humanpractices/img-2919.webp" 
                    alt="Team presentation activity"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Activity 2 */}
            <div className="bg-white border border-gray-200 rounded-lg p-6 md:p-8 shadow-sm">
              <h4 className="text-lg md:text-xl font-unbounded font-semibold text-primary mb-4 border-b border-primary/30 pb-2">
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
                    <p className="text-sm md:text-base text-primary/80 mb-2">Content Flow:</p>
                    <ul className="text-sm md:text-base text-primary/80 space-y-1">
                      <li>• General concepts of the cell and levels of biological organization.</li>
                      <li>• Introduction to biotechnology: definition and applications.</li>
                      <li>• Pulmonary surfactant: composition, functions, and role in respiratory physiology.</li>
                      <li>• Main pathologies: RDS 1 and ARDS, and the potential impact of synthetic surfactant on public health.</li>
                    </ul>
                    <p className="text-sm md:text-base text-primary/80 mt-2">Approach: Gradual, clear, and rigorous, linking biotechnology to medical practice.</p>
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
                    <li>• Students understood how pulmonary surfactant reduces surface tension in the lungs, enabling efficient gas exchange and normal breathing.</li>
                    <li>• They recognized the consequences of surfactant deficiency, particularly in neonatal respiratory distress syndrome and other pulmonary disorders.</li>
                    <li>• They appreciated surfactant not only as a molecular mechanism but also as a vital ally in sustaining life and guiding advances in respiratory medicine.</li>
                  </ul>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="w-full h-[200px] md:h-[280px] lg:h-[350px] flex items-center justify-center bg-gray-50 rounded-lg border shadow-sm overflow-hidden">
                  <img 
                    src="https://static.igem.wiki/teams/5575/wikisresource/humanpractices/agregar-un-t-tulo-zip-11.webp" 
                    alt="Medical students presentation"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="w-full h-[200px] md:h-[280px] lg:h-[350px] flex items-center justify-center bg-gray-50 rounded-lg border shadow-sm overflow-hidden">
                  <img 
                    src="https://static.igem.wiki/teams/5575/wikisresource/humanpractices/agregar-un-t-tulo-zip-10.webp" 
                    alt="Medical students activity"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Activity 3 */}
            <div className="bg-white border border-gray-200 rounded-lg p-6 md:p-8 shadow-sm">
              <h4 className="text-lg md:text-xl font-unbounded font-semibold text-primary mb-4 border-b border-primary/30 pb-2">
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
                      <li>• Introduced the recombinant pulmonary surfactant project and the team's work.</li>
                      <li>• Covered technical aspects: vector design, induction strategies, protein purification, and process optimization.</li>
                      <li>• Discussed pulmonary surfactant from a medical perspective, connecting biology to clinical relevance.</li>
                      <li>• Highlighted challenges of biotechnological production and advantages of recombinant versus animal-derived products.</li>
                      <li>• Emphasized how laboratory knowledge can have a tangible societal and industrial impact.</li>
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
                    <li>• Students learned how genetic engineering enables the production of recombinant pulmonary surfactant, providing a safer and more reliable alternative to animal-derived sources.</li>
                    <li>• They understood the impact of engineered surfactant in treating respiratory distress syndrome, especially in premature infants, improving survival and outcomes.</li>
                    <li>• Integration of science and medicine: They appreciated how combining molecular biology, genetics, and medicine leads to practical therapies that directly enhance human health.</li>
                  </ul>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="w-full h-[200px] md:h-[280px] lg:h-[350px] flex items-center justify-center bg-gray-50 rounded-lg border shadow-sm overflow-hidden">
                  <img 
                    src="https://static.igem.wiki/teams/5575/wikisresource/humanpractices/agregar-un-t-tulo-zip-9.webp" 
                    alt="Biotechnology students presentation"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="w-full h-[200px] md:h-[280px] lg:h-[350px] flex items-center justify-center bg-gray-50 rounded-lg border shadow-sm overflow-hidden">
                  <img 
                    src="https://static.igem.wiki/teams/5575/wikisresource/humanpractices/img-2918.webp" 
                    alt="Biotechnology students activity"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Audiovisual Capsules subsection */}
        <div className="mb-12">
          <h3 className="text-xl md:text-2xl font-unbounded font-semibold text-primary mb-6 border-b-2 border-primary pb-2">
            Audiovisual Capsules and Digital Material
          </h3>
          
          <div className="space-y-8">
            {/* Science Communication Through Social Media */}
            <div className="bg-white border border-gray-200 rounded-lg p-6 md:p-8 shadow-sm">
              <h4 className="text-lg md:text-xl font-unbounded font-semibold text-primary mb-4 border-b border-primary/30 pb-2">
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
                      <li>• Designed infographics and edited images to explain the iGEM competition, its scope, and our activities (e.g., school lectures, media appearances).</li>
                      <li>• Created short videos using simple analogies (e.g., kittens to explain surfactant deficiency) to make scientific content engaging and accessible.</li>
                      <li>• Leveraged social media to connect with international iGEM teams, facilitating joint activities and experience exchange.</li>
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
                    <li>• Mass media has a broad-reaching impact and is essential for science communication.</li>
                    <li>• Gained valuable experience in managing online communities and sharing high-quality scientific content responsibly.</li>
                  </ul>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="w-full h-[200px] md:h-[280px] lg:h-[350px] flex items-center justify-center bg-gray-50 rounded-lg border shadow-sm overflow-hidden">
                  <img 
                    src="https://static.igem.wiki/teams/5575/wikisresource/humanpractices/agregar-un-t-tulo-zip-15.webp" 
                    alt="Social media science communication"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="w-full h-[200px] md:h-[280px] lg:h-[350px] flex items-center justify-center bg-gray-50 rounded-lg border shadow-sm overflow-hidden">
                  <img 
                    src="https://static.igem.wiki/teams/5575/wikisresource/humanpractices/agregar-un-t-tulo-zip-14.webp" 
                    alt="Social media content"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Why Yeasts Are Key in Synthetic Biology */}
            <div className="bg-white border border-gray-200 rounded-lg p-6 md:p-8 shadow-sm">
              <h4 className="text-lg md:text-xl font-unbounded font-semibold text-primary mb-4 border-b border-primary/30 pb-2">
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
                    <p className="text-sm md:text-base text-primary/80 mb-2">Covered topics including:</p>
                    <ul className="text-sm md:text-base text-primary/80 space-y-1">
                      <li>• Advantages of using yeasts for recombinant protein expression.</li>
                      <li>• Ease of handling and mechanisms for therapeutic applications.</li>
                      <li>• Applications of yeast in pharmaceutical, food, and environmental industries.</li>
                      <li>• Challenges, parameters for research, and expert advice.</li>
                    </ul>
                    <p className="text-sm md:text-base text-primary/80 mt-2">Ensured the content was accurate, evidence-based, and accessible to a wide audience.</p>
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
                    <li>• Medical advances: Yeast-based biotechnology enabled the production of safer and more effective recombinant insulin and vaccines, replacing older, riskier methods.</li>
                    <li>• Technical advantages: Yeasts reduce contamination risks and perform post-translational modifications, producing proteins more similar to human ones for medical use.</li>
                    <li>• Production challenges: Success relies on controlling physicochemical parameters and using cost-effective culture media to ensure stability, productivity, and commercial viability.</li>
                  </ul>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="w-full h-[200px] md:h-[280px] lg:h-[350px] flex items-center justify-center bg-gray-50 rounded-lg border shadow-sm overflow-hidden">
                  <img 
                    src="https://static.igem.wiki/teams/5575/wikisresource/humanpractices/img-3896.webp" 
                    alt="Dr. Norarizbeth Lara Flores interview"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="w-full h-[200px] md:h-[280px] lg:h-[350px] flex items-center justify-center bg-gray-50 rounded-lg border shadow-sm overflow-hidden">
                  <img 
                    src="https://static.igem.wiki/teams/5575/wikisresource/humanpractices/img-3897.webp" 
                    alt="Yeast interview activity"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Talk on SICOMPUEBLA MX Radio Station */}
            <div className="bg-white border border-gray-200 rounded-lg p-6 md:p-8 shadow-sm">
              <h4 className="text-lg md:text-xl font-unbounded font-semibold text-primary mb-4 border-b border-primary/30 pb-2">
                Talk on SICOMPUEBLA MX Radio Station
              </h4>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <h5 className="font-semibold text-primary mb-2">Participants:</h5>
                  <p className="text-sm md:text-base text-primary/80 mb-4">Aide Michelle Cuellar Huerta, Lya Itzel Sánchez Torres</p>
                  
                  <h5 className="font-semibold text-primary mb-2">Target Audience:</h5>
                  <p className="text-sm md:text-base text-primary/80 mb-4">Listeners of the Puebla State Information and Communication System (SICOMPUEBLA) radio station</p>
                  
                  <h5 className="font-semibold text-primary mb-2">Audience Reached:</h5>
                  <p className="text-sm md:text-base text-primary/80">Estimated over 10,000 people (plus 714 views and 11 shares on Instagram)</p>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <h5 className="font-semibold text-primary mb-2">Activity Summary</h5>
                    <ul className="text-sm md:text-base text-primary/80 space-y-1">
                      <li>• Live interview at SICOM, a state-run public organisation broadcasting cultural and educational content.</li>
                      <li>• Explained the importance of pulmonary surfactant in newborns with immature lungs and the public health issue caused by the high cost of exogenous, animal-derived surfactants.</li>
                      <li>• Used clear and simple language to reach a broad audience, including students, parents, and the general public.</li>
                      <li>• Shared the interview on Instagram, extending reach and engagement.</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <h5 className="font-semibold text-primary mb-2">Audience Response</h5>
                  <p className="text-sm md:text-base text-primary/80">The presenters showed genuine interest in the topic, which conveyed enthusiasm to the audience. Social media shares and views further confirmed positive engagement.</p>
                </div>
                
                <div>
                  <h5 className="font-semibold text-primary mb-2">Key Insights</h5>
                  <ul className="text-sm md:text-base text-primary/80 space-y-1">
                    <li>• Radio is a powerful tool for disseminating science to diverse audiences, including those without regular access to digital platforms.</li>
                    <li>• We explained that Neonatal Respiratory Distress Syndrome is a lung disorder in newborns caused by surfactant deficiency, which makes breathing difficult and reduces oxygen exchange.</li>
                    <li>• We highlighted that the condition mainly affects premature babies, while also noting that some full-term infants with certain risk factors can be vulnerable.</li>
                    <li>• We discussed practical strategies, including the importance of prenatal care, the use of medications to help lung maturation when needed, and seeking timely medical attention to improve newborn health outcomes.</li>
                  </ul>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="w-full h-[200px] md:h-[280px] lg:h-[350px] flex items-center justify-center bg-gray-50 rounded-lg border shadow-sm overflow-hidden">
                  <img 
                    src="https://static.igem.wiki/teams/5575/wikisresource/humanpractices/agregar-un-t-tulo-zip-16.webp" 
                    alt="SICOMPUEBLA radio interview"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="w-full h-[200px] md:h-[280px] lg:h-[350px] flex items-center justify-center bg-gray-50 rounded-lg border shadow-sm overflow-hidden">
                  <img 
                    src="https://static.igem.wiki/teams/5575/wikisresource/humanpractices/img-2781.webp" 
                    alt="Radio station activity"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Interview for the TV BUAP Broadcasting Network */}
            <div className="bg-white border border-gray-200 rounded-lg p-6 md:p-8 shadow-sm">
              <h4 className="text-lg md:text-xl font-unbounded font-semibold text-primary mb-4 border-b border-primary/30 pb-2">
                Interview for the TV BUAP Broadcasting Network
              </h4>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <h5 className="font-semibold text-primary mb-2">Participants:</h5>
                  <p className="text-sm md:text-base text-primary/80 mb-4">Aide Michelle Cuellar Huerta, Enya Paola Guzmán Rosas, Lidia Gómez Patiño, Lya Itzel Sánchez Torres, Diana Rosalba Sánchez Hernández.</p>
                  
                  <h5 className="font-semibold text-primary mb-2">Target Audience:</h5>
                  <p className="text-sm md:text-base text-primary/80">BUAP students and the general public with access to social media</p>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <h5 className="font-semibold text-primary mb-2">Activity Summary</h5>
                    <ul className="text-sm md:text-base text-primary/80 space-y-1">
                      <li>• Conducted an interview presenting the context of respiratory diseases in Mexico and the limitations of current treatments.</li>
                      <li>• Explained the step-by-step development of bacterial pulmonary surfactant, highlighting the collaborative work of the Wet Lab and contributions of all four project components.</li>
                      <li>• Introduced our innovative approach using genetic engineering tools to create a feasible and accessible solution.</li>
                      <li>• Encouraged the BUAP community to generate ideas with societal and environmental impact, emphasizing that anyone can contribute to science by turning ideas into reality.</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="mb-6">
                <h5 className="font-semibold text-primary mb-2">Key Insights</h5>
                <ul className="text-sm md:text-base text-primary/80 space-y-1">
                  <li>• Science advances through multidisciplinary collaboration, not in isolation.</li>
                  <li>• Communicating research in clear, accessible language is essential for sharing progress and engaging audiences outside the scientific community.</li>
                  <li>• Showcasing the project reinforces its relevance and inspires others to participate in innovative initiatives.</li>
                </ul>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="w-full h-[200px] md:h-[280px] lg:h-[350px] flex items-center justify-center bg-gray-50 rounded-lg border shadow-sm overflow-hidden">
                  <img 
                    src="https://static.igem.wiki/teams/5575/wikisresource/humanpractices/agregar-un-t-tulo-zip-18.webp" 
                    alt="TV BUAP interview"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="w-full h-[200px] md:h-[280px] lg:h-[350px] flex items-center justify-center bg-gray-50 rounded-lg border shadow-sm overflow-hidden">
                  <img 
                    src="https://static.igem.wiki/teams/5575/wikisresource/humanpractices/agregar-un-t-tulo-zip-17.webp" 
                    alt="TV BUAP broadcasting"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Interview with Colombian Doctor Eulalia Amador */}
            <div className="bg-white border border-gray-200 rounded-lg p-6 md:p-8 shadow-sm">
              <h4 className="text-lg md:text-xl font-unbounded font-semibold text-primary mb-4 border-b border-primary/30 pb-2">
                Interview with Colombian Doctor Eulalia Amador
              </h4>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <h5 className="font-semibold text-primary mb-2">Participants:</h5>
                  <p className="text-sm md:text-base text-primary/80 mb-4">Aide Michelle Cuellar Huerta</p>
                  
                  <h5 className="font-semibold text-primary mb-2">Target Audience:</h5>
                  <p className="text-sm md:text-base text-primary/80">Students and individuals interested in synthetic biology, biomedicine, medicine, microbial genetics, as well as families of SDR1 patients seeking accessible treatments; general public interested in recombinant pulmonary surfactant</p>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <h5 className="font-semibold text-primary mb-2">Activity Summary</h5>
                    <ul className="text-sm md:text-base text-primary/80 space-y-1">
                      <li>• Conducted an interview with Dr. Eulalia Maria Amador Rodero, a physiotherapist specializing in neuroscience research, who chose to explore the topic from an external, non-medical perspective.</li>
                      <li>• Discussed the context of pulmonary surfactant deficiency and the limitations of current treatments due to low availability and high costs.</li>
                      <li>• Explored the potential advantages of recombinant pulmonary surfactant and received expert recommendations regarding biosafety, feasibility, viability, and efficacy tests.</li>
                      <li>• Highlighted future challenges, including public misconceptions and myths about new technologies.</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="mb-6">
                <h5 className="font-semibold text-primary mb-2">Key Insights</h5>
                <ul className="text-sm md:text-base text-primary/80 space-y-1">
                  <li>• Expert perspectives helped identify critical areas for project development and improvement.</li>
                  <li>• Understanding both expert and patient needs guided tests for project feasibility and viability.</li>
                  <li>• Emphasized the importance of clear communication to the general public to build trust and understanding around innovative scientific solutions.</li>
                </ul>
              </div>

              <div className="flex justify-center">
                <div className="w-full max-w-2xl h-[250px] md:h-[350px] lg:h-[400px] flex items-center justify-center bg-gray-50 rounded-lg border shadow-sm overflow-hidden">
                  <img 
                    src="https://static.igem.wiki/teams/5575/wikisresource/humanpractices/img-3915.webp" 
                    alt="Interview with Colombian Doctor Eulalia Amador"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* UNDERSTANDING DISTRESS RESPIRATORY SYNDROME IN NICU */}
        <div className="mb-12">
          <h3 className="text-xl md:text-2xl font-unbounded font-semibold text-primary mb-6 border-b-2 border-primary pb-2">
            Understanding Distress Respiratory Syndrome in NICU
          </h3>
          
          <div className="space-y-8">
            {/* Visit to the Pediatrics Department */}
            <div className="bg-white border border-gray-200 rounded-lg p-6 md:p-8 shadow-sm">
              <h4 className="text-lg md:text-xl font-unbounded font-semibold text-primary mb-4 border-b border-primary/30 pb-2">
                Visit to the Pediatrics Department at a public hospital in Puebla
              </h4>
              
              <div className="mb-6">
                <h5 className="font-semibold text-primary mb-2">Target Population:</h5>
                <p className="text-sm md:text-base text-primary/80 mb-4">Families of patients with pulmonary conditions, specifically Neonatal Respiratory Distress Syndrome type 1 (RDS 1)</p>
              </div>

              <div className="mb-6">
                <h5 className="font-semibold text-primary mb-2">Activity Summary</h5>
                <ul className="text-sm md:text-base text-primary/80 space-y-1">
                  <li>• We visited a Neonatal Intensive Care Unit (NICU) to understand the impact of RDS 1 on preterm newborns and their families.</li>
                  <li>• Observed the challenges faced by parents during their child's stay.</li>
                  <li>• Gained insight into the daily realities of the NICU, including the limitations of resources and access to surfactant treatment.</li>
                </ul>
              </div>

              <div className="mb-6">
                <h5 className="font-semibold text-primary mb-2">Key Insights</h5>
                <ul className="text-sm md:text-base text-primary/80 space-y-1">
                  <li>• Public hospital resource limitations often restrict access to life-saving surfactant treatments.</li>
                  <li>• Direct interaction with families helped the team identify the main problem: a shortage of pulmonary surfactant and hospital resources.</li>
                  <li>• This understanding informed the project's design, emphasizing practical solutions and multidisciplinary collaboration.</li>
                </ul>
              </div>

              <div className="bg-yellow-50 p-4 rounded-lg mb-6">
                <p className="text-xs md:text-sm text-primary/80 italic">
                  <strong>Disclaimer:</strong> This photograph was taken and published with the informed, voluntary, written consent of the child's mother, in accordance with iGEM's ethics and privacy policies; the consent is on file with the team and available for review upon request by the iGEM committee, and personal identifiers such as faces were censored to preserve the identity of the individuals.
                </p>
              </div>

              <div className="flex justify-center">
                <div className="w-full max-w-3xl h-[250px] md:h-[350px] lg:h-[400px] flex items-center justify-center bg-gray-50 rounded-lg border shadow-sm overflow-hidden">
                  <img 
                    src="https://static.igem.wiki/teams/5575/wikisresource/humanpractices/agregar-un-t-tulo.webp" 
                    alt="Visit to NICU - Pediatrics Department"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive workshops in schools */}
        <div className="mb-12">
          <h3 className="text-xl md:text-2xl font-unbounded font-semibold text-primary mb-6 border-b-2 border-primary pb-2">
            Interactive workshops in schools (elementary to high school)
          </h3>
          
          <div className="space-y-8">
            {/* Workshop at Elementary Schools */}
            <div className="bg-white border border-gray-200 rounded-lg p-6 md:p-8 shadow-sm">
              <h4 className="text-lg md:text-xl font-unbounded font-semibold text-primary mb-4 border-b border-primary/30 pb-2">
                Workshop at Elementary School "Centro Escolar Emperador Cuauhtémoc," Tepexi de Rodríguez and at Elementary School "Miguel Hidalgo y Costilla," Tepeaca, Puebla
              </h4>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <h5 className="font-semibold text-primary mb-2">Participants:</h5>
                  <p className="text-sm md:text-base text-primary/80 mb-4">Valeria Helena Loza Gaspar, Ariadna Aurora Rodríguez Santiag, Diana Rosalba Sánchez Hernández</p>
                  
                  <h5 className="font-semibold text-primary mb-2">Target Audience:</h5>
                  <p className="text-sm md:text-base text-primary/80 mb-4">Children aged 8–12 and their teachers</p>
                  
                  <h5 className="font-semibold text-primary mb-2">Audience Reached:</h5>
                  <p className="text-sm md:text-base text-primary/80">80 students (3rd–6th grade, 20 per grade) in Tepexi and 240 elementary school students</p>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <h5 className="font-semibold text-primary mb-2">Activity Summary</h5>
                    <div className="text-sm md:text-base text-primary/80 space-y-2">
                      <p><strong>Activity 1: Breathing like a tree</strong><br/>
                      Guided breathing exercise imagining being trees inhaling and exhaling, introducing the concept of discovering "something tiny and magical" inside us: cells.</p>
                      
                      <p><strong>Activity 2: What is a cell?</strong><br/>
                      School-to-cell analogy assigning roles: nucleus as principal's office, DNA as principal, mitochondria as cafeteria, etc. Visual materials (posters, cutouts) supported understanding. Followed by a cell bingo game to reinforce functions of each part.</p>
                      
                      <p><strong>Activity 3: Importance of lungs and pulmonary surfactant</strong><br/>
                      Explained lung function and what happens if alveoli stick together. Introduced pulmonary surfactant and its role. Presented the iGEM project as an example of using bacteria and yeast to produce surfactant and save lives.</p>
                      
                      <p><strong>Activity 4: "If I were a scientist…"</strong><br/>
                      Children drew inventions they would create as scientists, focusing on solutions for families, communities, or the environment.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mb-6">
                <h5 className="font-semibold text-primary mb-2">Results and Observations</h5>
                <ul className="text-sm md:text-base text-primary/80 space-y-1">
                  <li>• Children showed high interest and enthusiasm.</li>
                  <li>• Achieved the goal of teaching basic cell biology concepts.</li>
                  <li>• Workshop ended positively, with children feeling motivated and excited about science.</li>
                </ul>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="w-full h-[200px] md:h-[280px] lg:h-[350px] flex items-center justify-center bg-gray-50 rounded-lg border shadow-sm overflow-hidden">
                  <img 
                    src="https://static.igem.wiki/teams/5575/wikisresource/humanpractices/agregar-un-t-tulo-zip-1.webp" 
                    alt="Elementary school workshop activities"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="w-full h-[200px] md:h-[280px] lg:h-[350px] flex items-center justify-center bg-gray-50 rounded-lg border shadow-sm overflow-hidden">
                  <img 
                    src="https://static.igem.wiki/teams/5575/wikisresource/humanpractices/agregar-un-t-tulo-zip-7.webp" 
                    alt="Elementary school students engagement"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Talk at Instituto Pedagógico José Vasconcelos */}
            <div className="bg-white border border-gray-200 rounded-lg p-6 md:p-8 shadow-sm">
              <h4 className="text-lg md:text-xl font-unbounded font-semibold text-primary mb-4 border-b border-primary/30 pb-2">
                Talk at Instituto Pedagógico José Vasconcelos, San Matías Tlalancaleca
              </h4>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <h5 className="font-semibold text-primary mb-2">Participants:</h5>
                  <p className="text-sm md:text-base text-primary/80 mb-4">Lucina del Carmen Tecuapetla Medina, María Elena Astorga Huerta</p>
                  
                  <h5 className="font-semibold text-primary mb-2">Target Audience:</h5>
                  <p className="text-sm md:text-base text-primary/80">50 elementary school students and 4 teachers/administrative staff</p>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <h5 className="font-semibold text-primary mb-2">Activity Summary</h5>
                    <div className="text-sm md:text-base text-primary/80 space-y-2">
                      <p><strong>a) Explanation of biotechnology and its applications</strong><br/>
                      Introductory talk using simple, everyday examples. Covered biotechnology areas: health, food, environment. Shared examples of products obtained through biotechnology.</p>
                      
                      <p><strong>b) Presentation of the iGEM BUAP – Surfactant project</strong><br/>
                      Presented project objectives and relevance in an educational way. Highlighted how biotechnology can solve real-world problems.</p>
                      
                      <p><strong>c) Observation of yeast fermentation</strong><br/>
                      Experiments with yeast with and without sugar to demonstrate metabolic activity and fermentation requirements.</p>
                      
                      <p><strong>d) Drawing biotechnology proposals</strong><br/>
                      Students drew ideas for potential biotechnology applications, encouraging creativity and concept appropriation.</p>
                      
                      <p><strong>e) Observation of microorganisms in yogurt under a microscope</strong><br/>
                      Showed microbial diversity in fermented foods and connected it to everyday biotechnological processes.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mb-6">
                <h5 className="font-semibold text-primary mb-2">Results and Observations</h5>
                <ul className="text-sm md:text-base text-primary/80 space-y-1">
                  <li>• Students recognized biotechnological processes in their environment.</li>
                  <li>• Demonstrated curiosity and critical thinking through questions about experiments.</li>
                  <li>• Proposed creative solutions through drawings and discussion.</li>
                  <li>• Understood the link between observed microorganisms and fermentation.</li>
                </ul>
              </div>

              <div className="mb-12">
          <div className="">
         
            

            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="w-full h-[200px] md:h-[280px] lg:h-[350px] flex items-center justify-center bg-gray-50 rounded-lg border shadow-sm overflow-hidden">
                <img 
                  src="https://static.igem.wiki/teams/5575/wikisresource/humanpractices/agregar-un-t-tulo-zip-6.webp" 
                  alt="Overall outreach activities"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="w-full h-[200px] md:h-[280px] lg:h-[350px] flex items-center justify-center bg-gray-50 rounded-lg border shadow-sm overflow-hidden">
                <img 
                  src="https://static.igem.wiki/teams/5575/wikisresource/humanpractices/agregar-un-t-tulo-zip-5.webp" 
                  alt="Education impact summary"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Overall Impact Summary */}
 

            </div>
          </div>
        </div>

        <h2 className="text-2xl md:text-3xl lg:text-4xl text-center font-unbounded font-bold text-primary mb-8 md:mb-10">
        Take a look to our cutest biotechnology proposals!
          </h2>
        <div className="grid grid-cols-2 gap-0 md:gap-1 lg:gap-1.5 mb-6 max-w-3xl mx-auto">
              <div className="w-full h-[180px] md:h-[250px] lg:h-[300px] flex items-center justify-center overflow-hidden rounded-2xl">
                <img 
                  src="https://static.igem.wiki/teams/5575/wikisresource/humanpractices/lemo-bacteria.webp" 
                  alt="Student biotechnology proposal - bacteria"
                  className="w-full h-full object-contain rounded-2xl"
                />
              </div>
              <div className="w-full h-[180px] md:h-[250px] lg:h-[300px] flex items-center justify-center overflow-hidden rounded-2xl">
                <img 
                  src="https://static.igem.wiki/teams/5575/wikisresource/humanpractices/flowerr.webp" 
                  alt="Student biotechnology proposal - flower"
                  className="w-full h-full object-contain rounded-2xl"
                />
              </div>
              <div className="w-full h-[180px] md:h-[250px] lg:h-[300px] flex items-center justify-center overflow-hidden rounded-2xl">
                <img 
                  src="https://static.igem.wiki/teams/5575/wikisresource/humanpractices/hair-dye.webp" 
                  alt="Student biotechnology proposal - hair dye"
                  className="w-full h-full object-contain rounded-2xl"
                />
              </div>
              <div className="w-full h-[180px] md:h-[250px] lg:h-[300px] flex items-center justify-center overflow-hidden rounded-2xl">
                <img 
                  src="https://static.igem.wiki/teams/5575/wikisresource/humanpractices/yogurr.webp" 
                  alt="Student biotechnology proposal - yogurt"
                  className="w-full h-full object-contain rounded-2xl"
                />
              </div>
            </div>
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

     

        {/* AND REMEMBER Section */}
        <div className="text-center py-16 md:py-20 lg:py-24">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-unbounded font-bold text-primary mb-8 md:mb-12">
            AND REMEMBER…
          </h2>
          <div className="max-w-5xl mx-auto">
            <div className="w-full h-[300px] md:h-[450px] lg:h-[550px] flex items-center justify-center bg-gray-50 rounded-lg shadow-xl overflow-hidden">
              <img 
                src="https://static.igem.wiki/teams/5575/wikisresource/humanpractices/researchfor.webp" 
                alt="Research for the future"
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>

        {/* Fun Section - Take a Look to our Cutest Biotechnology Proposals */}
       

      
      </div>
    </div>
  );
};

export { Education };

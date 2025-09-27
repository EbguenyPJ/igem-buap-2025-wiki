import React from 'react';

const ProjectDescription: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto mt-24 mb-20">
      <h1 className="font-Poppins mb-6 text-center text-4xl font-bold text-primary">Project Description</h1>
      
      <div className="space-y-8">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-lg border-l-4 border-blue-500">
        <p className="text-lg text-gray-600">Understanding pulmonary surfactant and its market implications</p>
      </div>

      {/* What is Pulmonary Surfactant */}
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <h3 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
          <span className="w-2 h-8 bg-blue-500 rounded-full mr-3"></span>
          What is Pulmonary Surfactant?
        </h3>
        
        <div className="prose max-w-none">
          <p className="text-gray-700 leading-relaxed mb-4">
            Pulmonary surfactant is a surface-active substance composed of phospholipids and proteins, which coats the alveolus to prevent its collapse. This substance is produced by type II pneumocytes. However, this is not its only role, as it also plays a fundamental part in the body's immune protection. Recently, it has been identified as a protective factor, and it has been observed that alterations in its homeostasis can be triggered by pathogens such as S. aureus, especially in children (1,2).
          </p>
          
          <p className="text-gray-700 leading-relaxed mb-4">
            Its importance lies mainly in the treatment of neonatal respiratory distress syndrome, particularly in premature infants, where even the application of the pulmonary maturation protocol with glucocorticoids is sometimes insufficient, making the administration of exogenous surfactant necessary to ensure adequate oxygenation of the newborn (3).
          </p>
          
          <p className="text-gray-700 leading-relaxed">
            Other conditions, less explored but with great potential, include asthma, in which improvement has been reported in patients with acute attacks, and idiopathic pulmonary fibrosis, where dysregulation of pulmonary surfactant could be associated with the origin of the disease (2).
          </p>
        </div>
      </div>

      {/* Market Size */}
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <h3 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
          <span className="w-2 h-8 bg-green-500 rounded-full mr-3"></span>
          Market Size of Pulmonary Surfactant
        </h3>
        
        <div className="prose max-w-none">
          <p className="text-gray-700 leading-relaxed mb-4">
            An important aspect to consider regarding pulmonary surfactant is the market. There are different classifications according to the route of administration (intratracheal or injectable), the source (synthetic or animal-derived), or the drug type (poractant alfa, lucinactant, calfactant). By 2021, the pulmonary surfactant market was valued at 159.656 billion USD, and it is estimated to reach 260.073 billion by 2033. In 2025, the market has recorded a value of 187.854 billion USD (4).
          </p>
          
          <p className="text-gray-700 leading-relaxed mb-6">
            The North American pulmonary surfactant industry grew from 54.922 billion USD in 2021 to 63.669 billion USD in 2025, with an increase of 86.26%, according to data from Cognitive Market Research (4).
          </p>
          
          {/* Market Map Image */}
          <div className="mb-4">
            <img 
              src="https://static.igem.wiki/teams/5575/wikisresource/project/mapa.webp" 
              alt="Pulmonary Surfactant Market Map"
              className="w-full max-w-4xl mx-auto rounded-lg border shadow-sm"
            />
          </div>
          
          <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-400">
            <p className="text-sm text-blue-800">
              <strong>Reference:</strong> Image from Bali Vinayak. Lung Surfactants Market Report 2025 (Global Edition). India: Cognitive Market Research; 2021. (Pharma & Healthcare). Report No.: 8th edition. Available at: https://www.cognitivemarketresearch.com/lung-surfactants-market-report
            </p>
          </div>
        </div>
      </div>

      {/* Accessibility */}
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <h3 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
          <span className="w-2 h-8 bg-orange-500 rounded-full mr-3"></span>
          How Accessible is the Pulmonary Surfactant?
        </h3>
        
        <div className="prose max-w-none">
          <p className="text-gray-700 leading-relaxed mb-4">
            The average cost per unit is estimated between 400 and 800 USD per dose of approximately 120 mg. However, this price varies significantly depending on factors such as bulk purchases by public institutions or single-unit acquisition, which raises the cost. This situation means that in places with limited access to healthcare systems or in marginalized communities, providing this drug to newborns is extremely difficult, either due to scarcity or the high cost that low-income families can hardly afford.
          </p>
          
          <p className="text-gray-700 leading-relaxed mb-4">
            For public health systems, a treatment is considered cost-effective if its investment is less than three times the country's per capita GDP, according to WHO. This measure seeks to ensure that resources allocated to an intervention are not only clinically effective but also economically sustainable (5).
          </p>
          
          <p className="text-gray-700 leading-relaxed mb-4">
            Cost-effectiveness can be calculated in terms of QALY (Quality-Adjusted Life Year), an indicator that combines both the quantity and quality of life gained through a treatment. Thus, one year of life in full health equals one QALY, while a year lived with limitations or disease represents only a fraction of it. These metrics allow governments to compare different health interventions such as medications, prevention programs, or medical technologies, and prioritize those that generate the greatest health benefits per unit of investment (5,6).
          </p>
          
          <div className="bg-yellow-50 p-4 rounded-lg border-l-4 border-yellow-400 mb-4">
            <h4 className="text-lg font-semibold text-yellow-800 mb-2">Economic Studies</h4>
            <p className="text-yellow-700 text-sm mb-2">
              A study conducted in Mexico in 2012 economically evaluated the use of exogenous pulmonary surfactant in preterm newborns. Among its main findings, it concluded that this treatment increases the total cost per patient but generates significantly more years of life with better quality, with a QALY of 125,250 MXN compared to a GDP of 327,666 MXN. This shows that pulmonary surfactant is particularly efficient in the studied population (7).
            </p>
            <p className="text-yellow-700 text-sm">
              A similar study carried out in Colombia, a country with a comparable economic and social context to Mexico, reached similar conclusions, highlighting that the use of pulmonary surfactant in infants with severe bronchiolitis requiring urgent mechanical ventilation generated an estimated saving of 783,950 USD (8).
            </p>
          </div>
          
          <p className="text-gray-700 leading-relaxed mb-4">
            Other studies have also reached similar conclusions, noting that the early use of surfactant in respiratory distress syndrome is clinically more effective and far more cost-effective than late or prolonged treatment. In addition, it reduces overall treatment costs (e.g., ventilator use) and complications arising from the disease or from other treatments. Although it represents a high annual expense, it generates global savings by reducing the healthcare burden associated with premature infants. Thus, the increase in drug cost is offset by the reduction in overall healthcare expenditure (9,10).
          </p>
          
          <div className="bg-red-50 p-4 rounded-lg border-l-4 border-red-400">
            <p className="text-red-800 font-medium">
              Nevertheless, despite the cost-effectiveness of pulmonary surfactant, not everyone has access to this treatment, nor can all public healthcare systems afford it, which exposes certain sectors of the population to shortages and lack of supply.
            </p>
          </div>
        </div>
      </div>

      {/* Importance of New Perspective */}
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <h3 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
          <span className="w-2 h-8 bg-purple-500 rounded-full mr-3"></span>
          Importance of a New Perspective
        </h3>
        
        <div className="prose max-w-none">
          <p className="text-gray-700 leading-relaxed mb-4">
            In addition, more than 50 years ago the definition of the 3Rs (Reduce, Refine, Replace) was established, and although these trends have been progressively implemented, the use of animals in basic research remains widespread. This includes not only in vivo experiments, but also the production of supplements and animal-derived products intended for human use. For many communities, the use of pigs or cattle represents an ethical dilemma; therefore, it is crucial for the scientific community to also address this issue, as it may put many lives at risk (11).
          </p>
          
          <div className="bg-gradient-to-r from-purple-50 to-blue-50 p-6 rounded-lg border border-purple-200 mb-4">
            <p className="text-gray-700 leading-relaxed mb-4">
              It is from all the above that our project finds its origin, seeking to address both the environmental and animal concerns, as well as the production of a more economical, efficient, and ethical alternative through synthetic biology.
            </p>
            
            <p className="text-xl font-semibold text-purple-800 text-center">
              This is the story of how SurFactory came to be, with a humanitarian, environmental, and ethical perspective.
            </p>
            
            <p className="text-gray-700 leading-relaxed mt-4">
              Our project seeks to establish the foundation for producing a biosynthetic pulmonary surfactant using Pichia pastoris strains X-33 and KM-71. These yeast systems are well suited for recombinant protein expression, offering high yields, proper post-translational modifications, and scalability. X-33 provides robust productivity, while KM-71 allows tighter regulation of expression, making their combined use a powerful platform. By leveraging these advantages, we aim to create a sustainable, efficient, and scalable pathway for producing functional surfactant proteins.
            </p>
          </div>
          
          {/* Tochtli Reading Image */}
          <div className="mb-4 flex justify-center">
            <img 
              src="https://static.igem.wiki/teams/5575/wikisresource/tochtli-reading-book.webp" 
              alt="Tochtli Reading Story"
              className="w-32 h-auto mx-auto rounded-lg"
            />
          </div>
        </div>
      </div>

      {/* References */}
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <h3 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
          <span className="w-2 h-8 bg-gray-500 rounded-full mr-3"></span>
          References
        </h3>
        
        <div className="space-y-3 text-sm text-gray-700">
          <p className="leading-relaxed">
            <span className="font-semibold">1.</span> Hall SB, Zuo YY. The biophysical function of pulmonary surfactant. Biophys J. June 2024;123(12):1519-30.
          </p>
          
          <p className="leading-relaxed">
            <span className="font-semibold">2.</span> Milad N, Morissette MC. Revisiting the role of pulmonary surfactant in chronic inflammatory lung diseases and environmental exposure. Eur Respir Rev. December 31, 2021;30(162):210077.
          </p>
          
          <p className="leading-relaxed">
            <span className="font-semibold">3.</span> Aziz A, Ohlsson A. Surfactant for pulmonary haemorrhage in neonates. Cochrane Neonatal Group, editor. Cochrane Database Syst Rev [Internet]. February 3, 2020 [cited September 12, 2025];2020(2). Available at: http://doi.wiley.com/10.1002/14651858.CD005254.pub4
          </p>
          
          <p className="leading-relaxed">
            <span className="font-semibold">4.</span> Bali Vinayak. Lung Surfactants Market Report 2025 (Global Edition) [Internet]. India: Cognitive Market Research; 2021. (Pharma & Healthcare). Report No.: 8th edition. Available at: https://www.cognitivemarketresearch.com/lung-surfactants-market-report
          </p>
          
          <p className="leading-relaxed">
            <span className="font-semibold">5.</span> Alvis N, Valenzuela MT. Los QALYs y DALYs como indicadores sintéticos de salud. Rev Médica Chile [Internet]. September 2010 [cited September 12, 2025];138. Available at: http://www.scielo.cl/scielo.php?script=sci_arttext&pid=S0034-98872010001000005&lng=en&nrm=iso&tlng=en
          </p>
          
          <p className="leading-relaxed">
            <span className="font-semibold">6.</span> De Silva S, Higgins AM. Clinimetrics: The quality adjusted life year. J Physiother. January 2023;69(1):58-9.
          </p>
          
          <p className="leading-relaxed">
            <span className="font-semibold">7.</span> Guillermo Salinas-Escudero, et al. Economic evaluation of the use of exogenous pulmonary surfactants in preterm newborns in a Mexican population. Available at: https://www.scielo.org.mx/scielo.php?script=sci_arttext&pid=S0036-36342012000700010
          </p>
          
          <p className="leading-relaxed">
            <span className="font-semibold">8.</span> Buendia J, Patiño DG. Budget Impact Analysis of Surfactant Therapy for Bronchiolitis In Critically Ill Infants: The Colombian National Health System Perspective [Internet]. In Review; 2021 [cited September 12, 2025]. Available at: https://www.researchsquare.com/article/rs-154452/v1
          </p>
          
          <p className="leading-relaxed">
            <span className="font-semibold">9.</span> Magni T, Ragni C, Pelizzi N, Sharma S, Perez-Kempner L, Turkstra E, et al. Health Economic Studies of Surfactant Replacement Therapy in Neonates with Respiratory Distress Syndrome: A Systematic Literature Review. PharmacoEconomics - Open. May 2023;7(3):359-71.
          </p>
          
          <p className="leading-relaxed">
            <span className="font-semibold">10.</span> Yao W, Jensen I, Claussen M, Dandurand K, Buffington B, Fuentes D, et al. Health Economics of Selective Early Rescue Surfactant Administration and Standard Surfactant Administration for Newborns With Respiratory Distress Syndrome. J Pediatr Pharmacol Ther. December 1, 2022;27(8):695-702.
          </p>
          
          <p className="leading-relaxed">
            <span className="font-semibold">11.</span> Duarte AC, Costa EC, Filipe HAL, Saraiva SM, Jacinto T, Miguel SP, et al. Animal-derived products in science and current alternatives. Biomater Adv. August 2023;151:213428.
          </p>
        </div>
      </div>
      </div>
    </div>
  );
};

export default ProjectDescription;

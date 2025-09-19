import React from 'react';

const Entrepreneurship: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto mt-24 mb-20">
      <h1 className="font-Poppins mb-6 text-center text-4xl font-bold text-primary">Entrepreneurship</h1>
      
      <div className="space-y-8">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-lg border-l-4 border-green-500">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Entrepreneurship</h2>
        <p className="text-lg text-gray-600">Transforming healthcare through synthetic biology innovation</p>
      </div>

      {/* Introduction */}
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <div className="prose max-w-none">
          <p className="text-gray-700 leading-relaxed text-lg">
            The global market for pulmonary surfactants exceeds 180 billion dollars and continues to experience accelerated growth. However, its high cost, dependence on animal sources, and limited accessibility within healthcare systems prevent thousands of premature newborns from benefiting from this essential treatment.
          </p>
        </div>
      </div>

      {/* Our Project Vision */}
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <h3 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
          <span className="w-2 h-8 bg-blue-500 rounded-full mr-3"></span>
          Our Project Vision
        </h3>
        
        <div className="prose max-w-none">
          <p className="text-gray-700 leading-relaxed">
            Our project aims to transform this reality through synthetic biology, developing a pulmonary surfactant alternative that is more affordable, accessible, and ethical. By eliminating animal-derived ingredients, we offer a product aligned with sustainability principles and the growing global demand for responsible biotechnologies.
          </p>
        </div>
      </div>

      {/* Business Opportunity */}
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <h3 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
          <span className="w-2 h-8 bg-green-500 rounded-full mr-3"></span>
          Business Opportunity
        </h3>
        
        <div className="prose max-w-none">
          <p className="text-gray-700 leading-relaxed mb-4">
            The business opportunity is supported by three key advantages:
          </p>
          
          <div className="grid md:grid-cols-3 gap-6 mb-6">
            <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-400">
              <h4 className="text-lg font-semibold text-blue-800 mb-2">Cost Reduction</h4>
              <p className="text-blue-700 text-sm">
                An optimized production process using synthetic biology lowers the cost per dose, facilitating bulk purchasing by healthcare systems and expanding coverage in underserved communities.
              </p>
            </div>
            
            <div className="bg-green-50 p-4 rounded-lg border-l-4 border-green-400">
              <h4 className="text-lg font-semibold text-green-800 mb-2">Sustainability and Ethics</h4>
              <p className="text-green-700 text-sm">
                We eliminate dependence on animal-based production, aligning with global trends in animal welfare and environmental responsibility.
              </p>
            </div>
            
            <div className="bg-purple-50 p-4 rounded-lg border-l-4 border-purple-400">
              <h4 className="text-lg font-semibold text-purple-800 mb-2">Global Scalability</h4>
              <p className="text-purple-700 text-sm">
                The market's size and projected growth make our proposal a competitive solution with potential for international expansion.
              </p>
            </div>
          </div>
          
          <div className="bg-gradient-to-r from-green-50 to-blue-50 p-6 rounded-lg border border-green-200">
            <p className="text-gray-700 leading-relaxed text-center font-medium">
              With this approach, our venture not only addresses an urgent medical need but also paves the way for a new generation of biotechnological treatments: fairer, more accessible, and more humane.
            </p>
          </div>
        </div>
      </div>

      {/* Environmental Impact */}
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <h3 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
          <span className="w-2 h-8 bg-orange-500 rounded-full mr-3"></span>
          Our Perspective on Environmental Impact
        </h3>
        
        <div className="prose max-w-none">
          <p className="text-gray-700 leading-relaxed mb-4">
            One of today's main societal concerns is the environmental impact of human activities, along with the need to raise awareness about animal welfare and the reduction of biomodel use for scientific purposes. In this context, synthetic biology represents a valuable area of opportunity, as it opens the possibility of developing alternatives that could significantly reduce the reliance on animals in pharmaceutical production.
          </p>
          
          <p className="text-gray-700 leading-relaxed mb-4">
            Pulmonary surfactant, an essential drug in the treatment of various respiratory diseases, is traditionally obtained from bovine or porcine extracts. This method involves important ethical implications related to animal use, as well as high economic costs and a considerable environmental impact.
          </p>
          
          <div className="bg-orange-50 p-4 rounded-lg border-l-4 border-orange-400 mb-4">
            <h4 className="text-lg font-semibold text-orange-800 mb-2">Biomanufacturing Alternative</h4>
            <p className="text-orange-700 text-sm">
              Given this scenario, biomanufacturing through microorganisms such as Pichia pastoris could become a strategic alternative. Although still a hypothetical approach, its implementation has the potential to reduce the ecological footprint by decreasing livestock exploitation associated with surfactant extraction, as well as the resources required for its processing.
            </p>
          </div>
          
          <p className="text-gray-700 leading-relaxed">
            Furthermore, it could contribute to diversifying drug production sources, ensuring greater sustainability in the long term. Investing in such technologies not only paves the way for a more ethical and environmentally responsible model but also raises the possibility of lowering costs and expanding access to critical treatments for human health.
          </p>
        </div>
      </div>

      {/* Lean Model Canvas */}
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <h3 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
          <span className="w-2 h-8 bg-purple-500 rounded-full mr-3"></span>
          Lean Model Canvas
        </h3>
        
        <div className="prose max-w-none">
          <p className="text-gray-700 leading-relaxed mb-6">
            In the following section, we present the Lean Model Canvas for our project. This strategic management tool has been selected to provide a concise and powerful overview of our venture's core elements, effectively translating our complex biotechnological solution into a clear business model. It allows us to demonstrate, in a single page, a validated and iterative plan that addresses the critical problem of pulmonary surfactant accessibility, outlines our unique value proposition, and details our key metrics for success, thereby offering a transparent and focused roadmap for potential investors and stakeholders.
          </p>
          
          {/* Lean Model Canvas Image */}
          <div className="mb-4">
            <img 
              src="https://static.igem.wiki/teams/5575/wikisresource/entrepreneurship/lean-model-canvas.webp" 
              alt="Lean Model Canvas for SurFactory Project"
              className="w-full max-w-4xl mx-auto rounded-lg border shadow-sm"
            />
          </div>
        </div>
      </div>

      {/* Happy Tochtli */}
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <div className="text-center">
          <div className="mb-4">
            <img 
              src="https://static.igem.wiki/teams/5575/wikisresource/tochtli-reading-book.webp" 
              alt="Happy Tochtli Reading"
              className="w-full max-w-md mx-auto rounded-lg border shadow-sm"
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
            <span className="font-semibold">1.</span> Bali Vinayak. Lung Surfactants Market Report 2025 (Global Edition) [Internet]. India: Cognitive Market Research; 2021. (Pharma & Healthcare). Report No.: 8th edition. Available in: https://www.cognitivemarketresearch.com/lung-surfactants-market-report
          </p>
          
          <p className="leading-relaxed">
            <span className="font-semibold">2.</span> Magni T, Ragni C, Pelizzi N, Sharma S, Perez-Kempner L, Turkstra E, et al. Health Economic Studies of Surfactant Replacement Therapy in Neonates with Respiratory Distress Syndrome: A Systematic Literature Review. PharmacoEconomics - Open. may 2023;7(3):359-71.
          </p>
          
          <p className="leading-relaxed">
            <span className="font-semibold">3.</span> Walther FJ, Waring AJ. Moving on from clinical animal-derived surfactants to peptide-based synthetic pulmonary surfactant. Am J Physiol Lung Cell Mol Physiol. 2024 Dec 1;327(6):L883-L889. doi: 10.1152/ajplung.00186.2024. Epub 2024 Oct 15. PMID: 39404798; PMCID: PMC12006848.
          </p>
        </div>
      </div>
      </div>
    </div>
  );
};

export default Entrepreneurship;

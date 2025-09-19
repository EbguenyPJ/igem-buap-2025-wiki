import React from 'react';

const IntegratedHumanPractices: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto mt-24 mb-20">
      <h1 className="font-Poppins mb-6 text-center text-4xl font-bold text-primary">Integrated Human Practices</h1>
      
      <div className="space-y-8">
        {/* Header Section */}
        <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg border-l-4 border-purple-500">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">The Paradox of Neonatal Health</h2>
          <p className="text-lg text-gray-600">Survey insights on pulmonary surfactant awareness and healthcare challenges</p>
        </div>

        {/* Introduction */}
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="prose max-w-none">
            <p className="text-gray-700 leading-relaxed text-lg mb-4">
              A central challenge of this project was the significant lack of public awareness about pulmonary surfactant.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              To investigate this, we conducted a survey with 218 participants, split between the general population (n=153) and healthcare professionals (n=65). This exploratory study has an overall margin of error of ±6.6%, suitable for identifying clear trends. The results from the smaller healthcare subgroup (margin of error ≈±12%) should be considered indicative.
            </p>
            
            {/* Study Image */}
            <div className="mb-6">
              <img 
                src="https://static.igem.wiki/teams/5575/wikisresource/integratedhp/study.webp" 
                alt="Study Overview"
                className="w-full max-w-4xl mx-auto rounded-lg border shadow-sm"
              />
            </div>
          </div>
        </div>

        {/* Demographics */}
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h3 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
            <span className="w-2 h-8 bg-blue-500 rounded-full mr-3"></span>
            Demographic Profile
          </h3>
          
          <div className="prose max-w-none">
            <p className="text-gray-700 leading-relaxed mb-4">
              The demographic profile of all respondents showed a majority were female (64.2%) and highly educated, with 67.4% holding a university degree and 16.5% a postgraduate degree.
            </p>
            
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <img 
                  src="https://static.igem.wiki/teams/5575/wikisresource/integratedhp/gender.webp" 
                  alt="Gender Distribution"
                  className="w-full rounded-lg border shadow-sm"
                />
              </div>
              <div>
                <img 
                  src="https://static.igem.wiki/teams/5575/wikisresource/integratedhp/educational-level.webp" 
                  alt="Educational Level Distribution"
                  className="w-full rounded-lg border shadow-sm"
                />
              </div>
            </div>
          </div>
        </div>

        {/* General Population Survey */}
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h3 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
            <span className="w-2 h-8 bg-green-500 rounded-full mr-3"></span>
            General Population Survey Results (n=153)
          </h3>
          
          <div className="prose max-w-none">
            <p className="text-gray-700 leading-relaxed mb-6">
              The survey for the general population revealed critical insights about awareness and understanding of pulmonary surfactant.
            </p>
            
            <div className="space-y-8">
              {/* Question 1 */}
              <div>
                <h4 className="text-lg font-semibold text-gray-800 mb-3">Respiratory Health Importance</h4>
                <p className="text-gray-700 leading-relaxed mb-4">
                  An overwhelming 98.7% of the general public believes respiratory health in a newborn's first days is "Very important."
                </p>
                <img 
                  src="https://static.igem.wiki/teams/5575/wikisresource/integratedhp/in-your-opinion.webp" 
                  alt="Respiratory Health Importance"
                  className="w-full max-w-2xl mx-auto rounded-lg border shadow-sm"
                />
              </div>

              {/* Question 2 */}
              <div>
                <h4 className="text-lg font-semibold text-gray-800 mb-3">Awareness of Pulmonary Surfactant</h4>
                <p className="text-gray-700 leading-relaxed mb-4">
                  60% had not heard of "pulmonary surfactant," and another 14.1% were unsure, highlighting a stark disconnect.
                </p>
                <img 
                  src="https://static.igem.wiki/teams/5575/wikisresource/integratedhp/have-you-heard.webp" 
                  alt="Pulmonary Surfactant Awareness"
                  className="w-full max-w-2xl mx-auto rounded-lg border shadow-sm"
                />
              </div>

              {/* Question 3 */}
              <div>
                <h4 className="text-lg font-semibold text-gray-800 mb-3">Understanding Breathing Difficulties</h4>
                <p className="text-gray-700 leading-relaxed mb-4">
                  When the concept was explained in plain language asking if they knew a lack of a "natural substance" causes breathing difficulties, 59.5% said yes, proving the barrier is inaccessible information, not a lack of interest.
                </p>
                <img 
                  src="https://static.igem.wiki/teams/5575/wikisresource/integratedhp/did-you-know.webp" 
                  alt="Understanding Breathing Difficulties"
                  className="w-full max-w-2xl mx-auto rounded-lg border shadow-sm"
                />
              </div>

              {/* Question 4 */}
              <div>
                <h4 className="text-lg font-semibold text-gray-800 mb-3">Medical Advances Trust</h4>
                <p className="text-gray-700 leading-relaxed mb-4">
                  A solid majority (71.2%) believes treatments like surfactant improve survival chances for premature newborns, showing high confidence in neonatal medicine.
                </p>
                <img 
                  src="https://static.igem.wiki/teams/5575/wikisresource/integratedhp/do-you-believe.webp" 
                  alt="Medical Advances Trust"
                  className="w-full max-w-2xl mx-auto rounded-lg border shadow-sm"
                />
              </div>

              {/* Question 5 */}
              <div>
                <h4 className="text-lg font-semibold text-gray-800 mb-3">Public Awareness Assessment</h4>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Crucially, 73.2% of respondents acknowledged that the general public is not well-informed about premature baby health risks, confirming a widespread awareness of this knowledge gap.
                </p>
                <img 
                  src="https://static.igem.wiki/teams/5575/wikisresource/integratedhp/do-you-think.webp" 
                  alt="Public Awareness Assessment"
                  className="w-full max-w-2xl mx-auto rounded-lg border shadow-sm"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Key Findings */}
        <div className="bg-gradient-to-r from-yellow-50 to-orange-50 p-6 rounded-lg border-l-4 border-yellow-500">
          <h3 className="text-2xl font-semibold text-gray-800 mb-4">Key Findings from General Population</h3>
          <p className="text-gray-700 leading-relaxed">
            These results demonstrate a critical paradox: while the public recognizes the importance of neonatal respiratory health (98.7%) and trusts medical advances (71.2%), there exists a significant knowledge gap about pulmonary surfactant (74.1% unfamiliar with the term). However, when explained in accessible language, understanding improves significantly (59.5%). Most importantly, the public recognizes their own lack of information (73.2%), highlighting both the need for and potential receptivity to educational initiatives about this crucial medical topic.
          </p>
        </div>

        {/* Healthcare Professionals Survey */}
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h3 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
            <span className="w-2 h-8 bg-red-500 rounded-full mr-3"></span>
            Healthcare Professionals Survey Results (n=65)
          </h3>
          
          <div className="prose max-w-none">
            <p className="text-gray-700 leading-relaxed mb-6">
              The survey administered to healthcare professionals had a different focus, aimed at exploring their clinical experience and general knowledge regarding this issue.
            </p>
            
            <div className="space-y-8">
              {/* Question 1 */}
              <div>
                <h4 className="text-lg font-semibold text-gray-800 mb-3">Clinical Experience</h4>
                <p className="text-gray-700 leading-relaxed mb-4">
                  18.5% responded yes, frequently; 36.9% responded yes, on a few occasions; and 44.6% responded no. Most have had at least one contact with a newborn who has suffered from respiratory distress syndrome.
                </p>
                <img 
                  src="https://static.igem.wiki/teams/5575/wikisresource/integratedhp/have-you-cared.webp" 
                  alt="Clinical Experience with Respiratory Distress"
                  className="w-full max-w-2xl mx-auto rounded-lg border shadow-sm"
                />
              </div>

              {/* Question 2 */}
              <div>
                <h4 className="text-lg font-semibold text-gray-800 mb-3">Protocol Knowledge</h4>
                <p className="text-gray-700 leading-relaxed mb-4">
                  18.5% responded yes, completely; 40% responded partially; and 41.5% responded no. Most respondents do not have clear knowledge about the use of pulmonary surfactant.
                </p>
                <img 
                  src="https://static.igem.wiki/teams/5575/wikisresource/integratedhp/current-protocols.webp" 
                  alt="Current Protocols Knowledge"
                  className="w-full max-w-2xl mx-auto rounded-lg border shadow-sm"
                />
              </div>

              {/* Question 3 */}
              <div>
                <h4 className="text-lg font-semibold text-gray-800 mb-3">Impact on Mortality</h4>
                <p className="text-gray-700 leading-relaxed mb-4">
                  73.8% responded significantly decreases; 7.7% responded moderately decreases; and 18.5% responded I am not sure. The numbers demonstrate a majority consensus on its efficacy, but nearly 20% are unaware of its impact, reinforcing the need to educate even professionals with occasional experience.
                </p>
                <img 
                  src="https://static.igem.wiki/teams/5575/wikisresource/integratedhp/mortality.webp" 
                  alt="Impact on Neonatal Mortality"
                  className="w-full max-w-2xl mx-auto rounded-lg border shadow-sm"
                />
              </div>

              {/* Question 4 */}
              <div>
                <h4 className="text-lg font-semibold text-gray-800 mb-3">Clinical Challenges</h4>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Most responses concentrated on: Limited access to the drug (n=37), insufficient hospital resources (n=36), high costs (n=32), lack of staff training (n=26), pharmaceutical procurement policies (n=5), and 12 responded I don't know. Practical barriers (access, costs, resources) are predominant, highlighting that clinical implementation faces structural rather than technical obstacles.
                </p>
                <img 
                  src="https://static.igem.wiki/teams/5575/wikisresource/integratedhp/challenges.webp" 
                  alt="Clinical Challenges"
                  className="w-full max-w-2xl mx-auto rounded-lg border shadow-sm"
                />
              </div>

              {/* Question 5 */}
              <div>
                <h4 className="text-lg font-semibold text-gray-800 mb-3">Biotechnology Potential</h4>
                <p className="text-gray-700 leading-relaxed mb-4">
                  50.8% responded Yes; 35.4% responded Probably; 12.3% responded I don't know; and 1.5% responded No. The majority (86.2%) see potential in biotechnology to address the challenges, especially in reducing costs and improving access, validating the relevance of exploring innovative alternatives.
                </p>
                <img 
                  src="https://static.igem.wiki/teams/5575/wikisresource/integratedhp/producing.webp" 
                  alt="Biotechnology Potential"
                  className="w-full max-w-2xl mx-auto rounded-lg border shadow-sm"
                />
              </div>

              {/* Question 6 */}
              <div>
                <h4 className="text-lg font-semibold text-gray-800 mb-3">Improvement Areas</h4>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Public policies and funding (n=45), Medical training and continuing education (n=38), Greater availability of the drug (n=34), Research and dissemination of results (n=31), and I don't know (n=3). Professionals identify that solutions require a systemic approach, prioritizing state investment, education, and equitable access to treatment.
                </p>
                <img 
                  src="https://static.igem.wiki/teams/5575/wikisresource/integratedhp/improve-the-use.webp" 
                  alt="Areas for Improvement"
                  className="w-full max-w-2xl mx-auto rounded-lg border shadow-sm"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Methodology and Dataset */}
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h3 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
            <span className="w-2 h-8 bg-purple-500 rounded-full mr-3"></span>
            Methodology and Complete Dataset
          </h3>
          
          <div className="prose max-w-none">
            <p className="text-gray-700 leading-relaxed mb-4">
              Based on the survey results, we were able to identify a clear trend of limited awareness regarding this health issue among both the general public and healthcare professionals. Methodologically, the study included participants from three countries (Mexico, Colombia, and the United States) and initially featured a broader questionnaire; however, for the purpose of this report, we prioritized the most relevant questions.
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              It is important to note that these findings should be interpreted as indicative rather than conclusive due to the limited sample size. The complete dataset, including all responses, is available in the Excel file provided below.
            </p>
            
            {/* Excel Download */}
            <div className="bg-blue-50 p-6 rounded-lg border-l-4 border-blue-400">
              <h4 className="text-lg font-semibold text-blue-800 mb-3">Complete Survey Dataset</h4>
              <p className="text-blue-700 mb-4">
                Download the complete Excel file with all survey responses and detailed analysis.
              </p>
              <a 
                href="https://docs.google.com/spreadsheets/d/1oSWKM7RTZJqtTgV2bqLOabOWXLEAuqTQ/edit?usp=sharing&ouid=110618481115229560919&rtpof=true&sd=true"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
              >
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
                Download Complete Dataset
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IntegratedHumanPractices;

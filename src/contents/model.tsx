export function Model() {
  return (
    <div className="mx-auto mt-16 md:mt-24 mb-16 md:mb-20 max-w-6xl px-4 md:px-8">
      {/* PAGE TITLE */}
      <h1 className="font-Poppins mb-6 md:mb-10 text-center text-2xl md:text-4xl font-bold text-primary">
        Mathematical Model
      </h1>

      {/* SECTION 1: THEORETICAL GLUCOSE CONSUMPTION */}
      <div className="mb-8 md:mb-12">
        <section className="mb-4 md:mb-6 border-b-2 border-primary">
          <h2 className="font-poppins pb-2 text-xl md:text-3xl font-semibold text-primary">
            Theoretical Glucose Consumption in <i>Pichia pastoris</i> Culture
          </h2>
        </section>

        {/* Abstract */}
        <div className="mb-6 bg-blue-50 border-l-4 border-primary p-4 md:p-6 rounded-r-lg">
          <h3 className="text-lg md:text-xl font-semibold text-primary mb-3">Abstract</h3>
          <p className="text-gray-700 leading-relaxed">
            This report presents a theoretical estimate of glucose consumption by the <i>Pichia pastoris</i> KM71 
            and X-33 strains in a 46-hour culture. The analysis is based on actual optical density (OD<sub>600</sub>) 
            data taken from a laboratory logbook and on standard kinetic modeling assumptions for microorganisms. 
            The specific growth rate of each strain was calculated and used to simulate substrate depletion.
          </p>
        </div>

        {/* 1. Actual Log Data */}
        <div className="mb-6">
          <h3 className="text-lg md:text-xl font-semibold text-gray-800 mb-4">1. Actual Log Data</h3>
          <p className="text-gray-700 mb-4">
            <strong>Medium composition:</strong> YPD culture medium was prepared with an initial concentration 
            of 20 g/L dextrose (glucose).
          </p>

          {/* KM71 Table */}
          <div className="mb-6">
            <p className="text-gray-800 font-semibold mb-3">Growth of strain <i>P. pastoris</i> KM71</p>
            <div className="overflow-x-auto">
              <table className="min-w-full border-collapse border border-gray-300">
                <thead className="bg-primary/10">
                  <tr>
                    <th className="border border-gray-300 px-4 py-2 text-left text-gray-800">Time (h)</th>
                    <th className="border border-gray-300 px-4 py-2 text-left text-gray-800">OD<sub>600</sub></th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="hover:bg-gray-50">
                    <td className="border border-gray-300 px-4 py-2">13</td>
                    <td className="border border-gray-300 px-4 py-2">0.18</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="border border-gray-300 px-4 py-2">14</td>
                    <td className="border border-gray-300 px-4 py-2">0.55</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-sm text-gray-600 mt-2 italic">Table 1. Experimental growth data for strain KM71</p>
          </div>

          {/* X-33 Table */}
          <div className="mb-6">
            <p className="text-gray-800 font-semibold mb-3">Growth of strain <i>P. pastoris</i> X-33</p>
            <div className="overflow-x-auto">
              <table className="min-w-full border-collapse border border-gray-300">
                <thead className="bg-primary/10">
                  <tr>
                    <th className="border border-gray-300 px-4 py-2 text-left text-gray-800">Time (h)</th>
                    <th className="border border-gray-300 px-4 py-2 text-left text-gray-800">OD<sub>600</sub></th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="hover:bg-gray-50">
                    <td className="border border-gray-300 px-4 py-2">13</td>
                    <td className="border border-gray-300 px-4 py-2">0.18</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="border border-gray-300 px-4 py-2">14</td>
                    <td className="border border-gray-300 px-4 py-2">0.55</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-sm text-gray-600 mt-2 italic">Table 2. Experimental growth data for strain X-33</p>
          </div>
        </div>

        {/* 2. Model Assumptions */}
        <div className="mb-6">
          <h3 className="text-lg md:text-xl font-semibold text-gray-800 mb-4">2. Model Assumptions</h3>
          <ul className="list-disc ml-6 space-y-2 text-gray-700">
            <li>
              <strong>Growth model:</strong> Exponential biomass growth is assumed in the initial phase of cultivation.
            </li>
            <li>
              <strong>Conversion factor:</strong> A conversion factor of 1 OD<sub>600</sub> = 0.72 g/L is used 
              to estimate biomass concentration.
            </li>
            <li>
              <strong>Yield coefficient (Y<sub>X/S</sub>):</strong> According to Lopez Perez and Viniegra (2022), 
              the following expression is used to calculate the glucose (dextrose) yield coefficient:
              <div className="my-4 flex justify-center">
                <img 
                  src="https://static.igem.wiki/teams/5575/wikisresource/humanpractices/model2/img-2965.webp"
                  alt="Yield coefficient equation"
                  className="w-full max-w-xs md:max-w-md lg:max-w-lg h-auto object-contain"
                />
              </div>
           
            </li>
            <li>
              <strong>Limiting substrate:</strong> Glucose is the only substrate consumed significantly in this phase.
            </li>
          </ul>
        </div>

        {/* 3. Calculations and Simulation */}
        <div className="mb-6">
          <h3 className="text-lg md:text-xl font-semibold text-gray-800 mb-4">3. Calculations and Simulation</h3>
          
          {/* 3.1 KM71 */}
          <div className="mb-4">
            <h4 className="text-md md:text-lg font-semibold text-gray-800 mb-3">3.1 Strain KM71</h4>
            <p className="text-gray-700 mb-2">Specific growth rate (µ):</p>
            <div className="bg-gray-50 p-4 rounded-lg mb-2">
              <div className="flex justify-center items-center gap-x-2">
                <img 
                  src="https://static.igem.wiki/teams/5575/wikisresource/humanpractices/model2/img-2966.webp"
                  alt="KM71 growth rate equation"
                  className="w-full max-w-xs md:max-w-md lg:max-w-lg h-auto object-contain"
                />
                <span className="text-sm md:text-base">(1)</span>
              </div>
            </div>
            
          </div>

          {/* 3.2 X-33 */}
          <div className="mb-4">
            <h4 className="text-md md:text-lg font-semibold text-gray-800 mb-3">3.2 Strain X-33</h4>
            <p className="text-gray-700 mb-2">Specific growth rate (µ):</p>
            <div className="bg-gray-50 p-4 rounded-lg mb-2">
              <div className="flex justify-center items-center gap-x-2">
                <img 
                  src="https://static.igem.wiki/teams/5575/wikisresource/humanpractices/model2/img-2967.webp"
                  alt="X-33 growth rate equation"
                  className="w-full max-w-xs md:max-w-md lg:max-w-lg h-auto object-contain"
                />
                <span className="text-sm md:text-base">(2)</span>
              </div>
            </div>
      
          </div>

          {/* 3.3 Modeling Equations */}
          <div className="mb-4">
            <h4 className="text-md md:text-lg font-semibold text-gray-800 mb-3">3.3 Modeling Equations</h4>
            <p className="text-gray-700 mb-4">
              With the calculated growth rate and assumptions, the equations of exponential growth and 
              substrate consumption are applied to simulate crop dynamics.
            </p>
            <div className="bg-gray-50 p-4 rounded-lg mb-4">
              <div className="flex justify-center items-center gap-x-2">
                <img 
                  src="https://static.igem.wiki/teams/5575/wikisresource/humanpractices/model2/img-2968.webp"
                  alt="Growth and substrate equations"
                  className="w-full max-w-xs md:max-w-md lg:max-w-lg h-auto object-contain"
                />
                <span className="text-sm md:text-base">(3)</span>
              </div>
            </div>
         
            <p className="text-gray-700 mt-4">
              The simulation predicts that the glucose will be completely consumed in approximately 22 hours, 
              assuming constant exponential growth.
            </p>
          </div>
        </div>

        {/* 4. Glucose Consumption Simulation */}
        <div className="mb-6">
          <h3 className="text-lg md:text-xl font-semibold text-gray-800 mb-4">4. Glucose Consumption Simulation</h3>
          <p className="text-gray-700 mb-4">The simulation with both strains shows that:</p>
          <ul className="list-disc ml-6 space-y-2 text-gray-700 mb-6">
            <li>
              The KM71 strain has a high growth rate, with estimated glucose depletion in ∼ 22 h.
            </li>
            <li>
              Strain X-33 grows faster (<p>&mu; ≈ 1.22 h<sup>-1</sup></p>), so it is projected to deplete glucose in less time (∼ 20 h), 
              under the same model assumptions.
            </li>
          </ul>

          {/* Figures */}
          <div className="space-y-4 md:space-y-6 mb-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              <div className="bg-white border border-gray-200 rounded-lg p-3 md:p-4 shadow-sm">
                <div className="w-full h-[180px] md:h-[250px] lg:h-[300px] flex items-center justify-center">
                  <img 
                    src="https://static.igem.wiki/teams/5575/wikisresource/model/figure1.webp"
                    alt="KM71 simulation figure 1"
                    className="w-full h-full rounded-lg object-contain"
                  />
                </div>
                <p className="text-xs md:text-sm text-gray-600 mt-2 text-center italic">Figure 1: KM71 glucose consumption</p>
              </div>
              <div className="bg-white border border-gray-200 rounded-lg p-3 md:p-4 shadow-sm">
                <div className="w-full h-[180px] md:h-[250px] lg:h-[300px] flex items-center justify-center">
                  <img 
                    src="https://static.igem.wiki/teams/5575/wikisresource/model/figure2.webp"
                    alt="KM71 simulation figure 2"
                    className="w-full h-full rounded-lg object-contain"
                  />
                </div>
                <p className="text-xs md:text-sm text-gray-600 mt-2 text-center italic">Figure 2: KM71 biomass growth</p>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              <div className="bg-white border border-gray-200 rounded-lg p-3 md:p-4 shadow-sm">
                <div className="w-full h-[180px] md:h-[250px] lg:h-[300px] flex items-center justify-center">
                  <img 
                    src="https://static.igem.wiki/teams/5575/wikisresource/model/figure3.webp"
                    alt="X-33 simulation figure 3"
                    className="w-full h-full rounded-lg object-contain"
                  />
                </div>
                <p className="text-xs md:text-sm text-gray-600 mt-2 text-center italic">Figure 3: X-33 glucose consumption</p>
              </div>
              <div className="bg-white border border-gray-200 rounded-lg p-3 md:p-4 shadow-sm">
                <div className="w-full h-[180px] md:h-[250px] lg:h-[300px] flex items-center justify-center">
                  <img 
                    src="https://static.igem.wiki/teams/5575/wikisresource/model/figure4.webp"
                    alt="X-33 simulation figure 4"
                    className="w-full h-full rounded-lg object-contain"
                  />
                </div>
                <p className="text-xs md:text-sm text-gray-600 mt-2 text-center italic">Figure 4: X-33 biomass growth</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              <div className="bg-white border border-gray-200 rounded-lg p-3 md:p-4 shadow-sm">
                <div className="w-full h-[180px] md:h-[250px] lg:h-[300px] flex items-center justify-center">
                  <img 
                    src="https://static.igem.wiki/teams/5575/wikisresource/model/figure-5.webp"
                    alt="Simulation figure 5"
                    className="w-full h-full rounded-lg object-contain"
                  />
                </div>
                <p className="text-xs md:text-sm text-gray-600 mt-2 text-center italic">Figure 5: Combined analysis</p>
              </div>
              <div className="bg-white border border-gray-200 rounded-lg p-3 md:p-4 shadow-sm">
                <div className="w-full h-[180px] md:h-[250px] lg:h-[300px] flex items-center justify-center">
                  <img 
                    src="https://static.igem.wiki/teams/5575/wikisresource/model/figure6.webp"
                    alt="Simulation figure 6"
                    className="w-full h-full rounded-lg object-contain"
                  />
                </div>
                <p className="text-xs md:text-sm text-gray-600 mt-2 text-center italic">Figure 6: Growth dynamics</p>
              </div>
            </div>
          </div>
        </div>

        {/* 5. Comparison between strains */}
        <div className="mb-6">
          <h3 className="text-lg md:text-xl font-semibold text-gray-800 mb-4">5. Comparison Between Strains</h3>
          <p className="text-gray-700 mb-4">
            Strain X-33 shows a higher growth rate than KM71, reflected in faster substrate depletion.
          </p>
          <div className="bg-white border border-gray-200 rounded-lg p-3 md:p-4 shadow-sm mb-6">
            <div className="w-full h-[220px] md:h-[300px] lg:h-[400px] flex items-center justify-center">
              <img 
                src="https://static.igem.wiki/teams/5575/wikisresource/model/figure7.webp"
                alt="Strain comparison"
                className="w-full h-full rounded-lg object-contain"
              />
            </div>
            <p className="text-xs md:text-sm text-gray-600 mt-2 text-center italic">Figure 7: Comparison between KM71 and X-33 strains</p>
          </div>

          <div className="bg-blue-50 border-l-4 border-primary p-4 rounded-r-lg">
            <h4 className="text-md font-semibold text-gray-800 mb-2">Biomass Equations</h4>
         
            <div className="mt-4 flex justify-center">
              <img 
                src="https://static.igem.wiki/teams/5575/wikisresource/humanpractices/model2/img-2976.webp"
                alt="Biomass equations"
                className="w-full max-w-xs md:max-w-md lg:max-w-lg h-auto object-contain"
              />
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 2: KINETIC MODELING */}
      <div className="mb-8 md:mb-12">
        <section className="mb-4 md:mb-6 border-b-2 border-primary">
          <h2 className="font-poppins pb-2 text-xl md:text-3xl font-semibold text-primary">
            Kinetic Modeling of <i>Pichia pastoris</i> Cultivation
          </h2>
        </section>

        {/* Abstract */}
        <div className="mb-6 bg-blue-50 border-l-4 border-primary p-4 md:p-6 rounded-r-lg">
          <h3 className="text-lg md:text-xl font-semibold text-primary mb-3">Abstract</h3>
          <p className="text-gray-700 leading-relaxed">
            This report presents a complete kinetic model for the cultivation of <i>Pichia pastoris</i> KM71, 
            integrating differential equations for biomass, glucose, and volume in three different scenarios: 
            batch culture, with evaporation, and fed-batch. The model is based on experimental data and kinetic 
            parameters established in the previous report.
          </p>
        </div>

        {/* Introduction */}
        <div className="mb-6">
          <h3 className="text-lg md:text-xl font-semibold text-gray-800 mb-4">Introduction</h3>
          <p className="text-gray-700">
            The kinetic modeling of microbial cultures is essential for optimizing biotechnological processes. 
            In this work, a system of differential equations is developed to describe the dynamics of 
            <i>P. pastoris</i> cultivation under different operating conditions.
          </p>
        </div>

        {/* 6. Parameters and Initial Conditions */}
        <div className="mb-6">
          <h3 className="text-lg md:text-xl font-semibold text-gray-800 mb-4">6. Parameters and Initial Conditions</h3>
          
          {/* 6.1 Kinetic Parameters */}
          <div className="mb-4">
            <h4 className="text-md md:text-lg font-semibold text-gray-800 mb-3">6.1 Kinetic Parameters</h4>
            <div className="bg-white border border-gray-200 rounded-lg p-3 md:p-4 shadow-sm">
              <div className="w-full overflow-x-auto">
                <img 
                  src="https://static.igem.wiki/teams/5575/wikisresource/humanpractices/model2/img-3015.webp"
                  alt="Kinetic parameters table"
                  className="w-full h-auto rounded-lg object-contain"
                />
              </div>
              <p className="text-xs md:text-sm text-gray-600 mt-2 text-center italic">Table 3. Kinetic parameters and initial conditions</p>
            </div>
          </div>

          {/* 6.2 Considered Scenarios */}
          <div className="mb-4">
            <h4 className="text-md md:text-lg font-semibold text-gray-800 mb-3">6.2 Considered Scenarios</h4>
            <ul className="list-disc ml-6 space-y-2 text-gray-700">
              <li><strong>Scenario 1:</strong> Batch culture (constant volume)</li>
              <li><strong>Scenario 2:</strong> Culture with evaporation (k<sub>evap</sub> = 0.0002 L/h)</li>
              <li><strong>Scenario 3:</strong> Fed-batch culture (F<sub>in</sub> = 0.01 L/h, S<sub>in</sub> = 100 g/L)</li>
            </ul>
          </div>
        </div>

        {/* 7. Mathematical Model Development */}
        <div className="mb-6">
          <h3 className="text-lg md:text-xl font-semibold text-gray-800 mb-4">7. Mathematical Model Development</h3>
          
          <div className="space-y-6">
            {/* 7.1 General System */}
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="text-md font-semibold text-gray-800 mb-3">7.1 General System of Equations</h4>
              <div className="flex justify-center">
                <img 
                  src="https://static.igem.wiki/teams/5575/wikisresource/humanpractices/model2/img-2995.webp"
                  alt="General equations"
                  className="w-full max-w-xs md:max-w-md lg:max-w-lg h-auto object-contain"
                />
              </div>
            </div>

            {/* 7.2 Scenario 1 */}
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="text-md font-semibold text-gray-800 mb-3">7.2 Scenario 1: Batch Culture</h4>
              <div className="flex justify-center">
                <img 
                  src="https://static.igem.wiki/teams/5575/wikisresource/humanpractices/model2/img-2996.webp"
                  alt="Batch culture equations"
                  className="w-full max-w-xs md:max-w-md lg:max-w-lg h-auto object-contain"
                />
              </div>
            </div>

            {/* 7.3 Scenario 2 */}
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="text-md font-semibold text-gray-800 mb-3">7.3 Scenario 2: Culture with Evaporation</h4>
              <div className="flex justify-center">
                <img 
                  src="https://static.igem.wiki/teams/5575/wikisresource/humanpractices/model2/img-2997.webp"
                  alt="Evaporation equations"
                  className="w-full max-w-xs md:max-w-md lg:max-w-lg h-auto object-contain"
                />
              </div>
            </div>

            {/* 7.4 Scenario 3 */}
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="text-md font-semibold text-gray-800 mb-3">7.4 Scenario 3: Fed-Batch Culture</h4>
              <div className="flex justify-center">
                <img 
                  src="https://static.igem.wiki/teams/5575/wikisresource/humanpractices/model2/img-2998.webp"
                  alt="Fed-batch equations"
                  className="w-full max-w-xs md:max-w-md lg:max-w-lg h-auto object-contain"
                />
              </div>
            </div>
          </div>
        </div>

        {/* 8. Computational Implementation */}
        <div className="mb-6">
          <h3 className="text-lg md:text-xl font-semibold text-gray-800 mb-4">8. Computational Implementation</h3>
          <p className="text-gray-700 mb-4">
            The system of equations was solved numerically using the <code className="bg-gray-100 px-2 py-1 rounded">odeint</code> integration 
            method from SciPy in Python.
          </p>
          
          <div className="mb-4">
            <h4 className="text-md md:text-lg font-semibold text-gray-800 mb-3">8.1 Predicted Behavior</h4>
            <ul className="list-disc ml-6 space-y-2 text-gray-700">
              <li><strong>Batch:</strong> Glucose depletion in approximately 9 hours, exponential growth limited by substrate.</li>
              <li><strong>With evaporation:</strong> More significant effect due to reduced volume.</li>
              <li><strong>Fed-batch:</strong> Sustained growth, glucose maintained, final volume of approximately 0.96 L.</li>
            </ul>
          </div>
        </div>

        {/* 9. Simulations */}
        <div className="mb-6">
          <h3 className="text-lg md:text-xl font-semibold text-gray-800 mb-4">9. Simulations</h3>
          <p className="text-gray-700 mb-4">
            Numerical simulations show the temporal evolution of the three variables in each scenario.
          </p>

          <div className="space-y-4 md:space-y-6">
            <div className="bg-white border border-gray-200 rounded-lg p-3 md:p-4 shadow-sm">
              <div className="w-full h-[220px] md:h-[300px] lg:h-[400px] flex items-center justify-center">
                <img 
                  src="https://static.igem.wiki/teams/5575/wikisresource/model/km71.webp"
                  alt="KM71 simulation"
                  className="w-full h-full rounded-lg object-contain"
                />
              </div>
              <p className="text-xs md:text-sm text-gray-600 mt-2 text-center italic">
                Figure 8: Simulation of the three cultivation scenarios with an initial volume of 0.5 L KM71
              </p>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-3 md:p-4 shadow-sm">
              <div className="w-full h-[220px] md:h-[300px] lg:h-[400px] flex items-center justify-center">
                <img 
                  src="https://static.igem.wiki/teams/5575/wikisresource/model/x-33.webp"
                  alt="X-33 simulation"
                  className="w-full h-full rounded-lg object-contain"
                />
              </div>
              <p className="text-xs md:text-sm text-gray-600 mt-2 text-center italic">
                Figure 9: Simulation of the three cultivation scenarios with an initial volume of 0.5 L X-33
              </p>
            </div>
          </div>
        </div>

        {/* 10. Conclusions */}
        <div className="mb-6">
          <h3 className="text-lg md:text-xl font-semibold text-gray-800 mb-4">10. Conclusions</h3>
          <p className="text-gray-700 mb-3">
            A complete kinetic model for <i>P. pastoris</i> was successfully developed that:
          </p>
          <ul className="list-disc ml-6 space-y-2 text-gray-700">
            <li>Integrates biomass, glucose, and volume into a system of differential equations.</li>
            <li>Considers three realistic operating scenarios.</li>
            <li>Predicts cultivation behavior under different conditions.</li>
            <li>Uses the corrected initial volume of 0.5 L.</li>
            <li>Provides a basis for future extensions (protein production).</li>
          </ul>
        </div>
      </div>

      {/* SECTION 3: PROTEIN PRODUCTION MODELING */}
      <div className="mb-8 md:mb-12">
        <section className="mb-4 md:mb-6 border-b-2 border-primary">
          <h2 className="font-poppins pb-2 text-xl md:text-3xl font-semibold text-primary">
            Protein Production Modeling
          </h2>
        </section>

        {/* 11. Assumptions for Modeling */}
        <div className="mb-6">
          <h3 className="text-lg md:text-xl font-semibold text-gray-800 mb-4">11. Assumptions for Modeling</h3>
          <p className="text-gray-700 mb-4">
            In order to simulate the production of SP-A, SP-B, and SP-C proteins, a value has been assumed 
            for the final concentration of total recombinant proteins in the culture and subsequently a 
            coefficient of specific protein concentration (pulmonary surfactant) to adjust the mathematical model.
          </p>
          <ul className="list-disc ml-6 space-y-2 text-gray-700">
            <li>
              <strong>Final Protein Concentration:</strong> A value of 1.5 g/L was assumed as a reasonable 
              final protein concentration, based on the ranges of recombinant protein titers reported in the 
              literature for <i>Pichia pastoris</i> cultures on a research scale (Looser et al., 2015) and 
              (Feng, Z., Lan, H. K., 2002).
            </li>
          </ul>
        </div>

        {/* 11.2 Calculation of Coefficients */}
        <div className="mb-6">
          <h4 className="text-md md:text-lg font-semibold text-gray-800 mb-3">11.2 Calculation of Coefficients</h4>
          <p className="text-gray-700 mb-4">
            Using this assumption and the final biomass value of the culture, the coefficients necessary for 
            the differential equation of the product were calculated.
          </p>

          {/* Y_p/x calculation */}
          <div className="mb-6">
            <p className="text-gray-700 mb-3">
              <strong>1. Product-to-Biomass Yield Coefficient (Y<sub>p/x</sub>):</strong> This coefficient 
              indicates the mass of protein produced per unit mass of biomass. It is calculated as the ratio 
              between the assumed final protein concentration and the theoretical final biomass concentration 
              of 9.79 g/L.
            </p>
            <div className="bg-gray-50 p-4 rounded-lg mb-2">
              <div className="flex justify-center">
                <img 
                  src="https://static.igem.wiki/teams/5575/wikisresource/humanpractices/model2/img-2999.webp"
                  alt="Y_p/x equation"
                  className="w-full max-w-[250px] md:max-w-sm lg:max-w-md h-auto object-contain"
                />
              </div>
            </div>
            <p className="text-center text-gray-700">
              Y<sub>p/x</sub> = 1.5 g/L / 9.79 g/L ≈ 0.153 g/g
            </p>
          </div>

          {/* Specific product coefficient */}
          <div className="mb-6">
            <p className="text-gray-700 mb-3">
              This yield coefficient is for recombinant proteins for <i>Pichia pastoris</i>, therefore we 
              added a coefficient for the specific product that was studied (SP-A, SP-B, and SP-C), as 
              concentrations of 150 mg/L have been found for similar cultures in <i>Pichia pastoris</i> 
              (Looser et al., 2015) and (Feng, Z., Lan, H. K., 2002).
            </p>
            <div className="bg-gray-50 p-4 rounded-lg mb-2">
              <div className="flex justify-center">
                <img 
                  src="https://static.igem.wiki/teams/5575/wikisresource/humanpractices/model2/img-3001.webp"
                  alt="Specific product coefficient"
                  className="w-full max-w-[250px] md:max-w-sm lg:max-w-md h-auto object-contain"
                />
              </div>
            </div>
          
          </div>

          {/* q_p calculation */}
          <div className="mb-6">
            <p className="text-gray-700 mb-3">
              <strong>Specific Protein Productivity (q<sub>p</sub>):</strong> This coefficient represents the 
              rate of protein production per unit of biomass mass and is the key parameter in the differential 
              equation. It is calculated by multiplying the Y<sub>p/x</sub> yield by the specific growth rate 
              (µ) of the KM71 strain, which was previously determined to be 1.11 h<sup>−1</sup>.
            </p>
            <div className="bg-gray-50 p-4 rounded-lg mb-2">
              <div className="flex justify-center">
                <img 
                  src="https://static.igem.wiki/teams/5575/wikisresource/humanpractices/model2/img-3002.webp"
                  alt="q_p equation"
                  className="w-full max-w-[250px] md:max-w-sm lg:max-w-md h-auto object-contain"
                />
              </div>
            </div>

        
          </div>

          {/* Final equations */}
          <div className="bg-blue-50 border-l-4 border-primary p-4 md:p-6 rounded-r-lg mb-4">
            <h4 className="text-md font-semibold text-gray-800 mb-3">Finally, we have the following equations:</h4>
            <div className="space-y-4">
              <div className="flex justify-center">
                <img 
                  src="https://static.igem.wiki/teams/5575/wikisresource/humanpractices/model2/img-3003.webp"
                  alt="dP/dt equation"
                  className="w-full max-w-[250px] md:max-w-sm lg:max-w-md h-auto object-contain"
                />
              </div>
              <p className="text-gray-700 text-center">
                Where β is what we call the coefficient of the "SP" product concentrated in a certain set of resulting proteins.
              </p>
              <p className="text-gray-700 text-center">In addition:</p>
              <div className="flex justify-center">
                <img 
                  src="https://static.igem.wiki/teams/5575/wikisresource/humanpractices/model2/img-3004.webp"
                  alt="q_p = Y_p/x equation"
                  className="w-full max-w-[250px] md:max-w-sm lg:max-w-md h-auto object-contain"
                />
              </div>

              <p className="text-gray-700 text-center font-semibold">
                As a result, we have the following model for predicting product output:
              </p>
              <div className="flex justify-center">
                <img 
                  src="https://static.igem.wiki/teams/5575/wikisresource/humanpractices/model2/img-3005.webp"
                  alt="Final model equation"
                  className="w-full max-w-[250px] md:max-w-sm lg:max-w-md h-auto object-contain"
                />
              </div>
           
            </div>
          </div>
        </div>

        {/* 11.3 Prediction of Protein Production */}
        <div className="mb-6">
          <h4 className="text-md md:text-lg font-semibold text-gray-800 mb-3">11.3 Prediction of Protein Production</h4>
          <p className="text-gray-700 mb-4">
            The model's differential equations allow the concentration of biomass (X) and protein (P) in the 
            culture to be predicted at any point in time. To achieve this, the system of equations must be 
            solved simultaneously using a numerical integration method, such as the Euler method.
          </p>

          {/* 11.3.1 Example of use */}
          <div className="mb-6">
            <h5 className="text-md font-semibold text-gray-800 mb-3">11.3.1 Example of Use</h5>
            <p className="text-gray-700 mb-3">
              Below is an example of how the behavior of the system could be predicted step by step, using 
              a time step (∆t) of one hour.
            </p>

            <div className="bg-gray-50 p-4 rounded-lg mb-4">
              <p className="text-gray-800 font-semibold mb-2">Initial conditions (t = 0):</p>
              <ul className="list-disc ml-6 text-gray-700 space-y-1">
                <li>Biomass concentration (X<sub>0</sub>): 0.01 g/L</li>
                <li>Protein concentration (P<sub>0</sub>): 0 g/L</li>
              </ul>
            </div>

            {/* Time t=1 hour */}
            <div className="bg-white border border-gray-200 rounded-lg p-4 mb-4">
              <p className="text-gray-800 font-semibold mb-3">Calculation for time t = 1 hour:</p>
              <p className="text-gray-700 mb-3">
                Differential equations are used to calculate the change in concentration in the first hour.
              </p>
              
              <div className="space-y-4">
                <div>
                  <p className="text-gray-700 font-semibold mb-2">Change in biomass:</p>
                  <div className="flex justify-center mb-2">
                    <img 
                      src="https://static.igem.wiki/teams/5575/wikisresource/humanpractices/model2/img-3006.webp"
                      alt="Delta X equation"
                      className="w-full max-w-[200px] md:max-w-xs h-auto object-contain"
                    />
                  </div>
                
                </div>

                <div>
                  <p className="text-gray-700 font-semibold mb-2">New Biomass:</p>
                  <div className="flex justify-center mb-2">
                    <img 
                      src="https://static.igem.wiki/teams/5575/wikisresource/humanpractices/model2/ec17.webp"
                      alt="X1 equation"
                      className="w-full max-w-[200px] md:max-w-xs h-auto object-contain"
                    />
                  </div>
                 
                </div>

                <div>
                  <p className="text-gray-700 font-semibold mb-2">Change in Protein:</p>
                  <div className="flex justify-center mb-2">
                    <img 
                      src="https://static.igem.wiki/teams/5575/wikisresource/humanpractices/model2/img-3008.webp"
                      alt="Delta P equation"
                      className="w-full max-w-[200px] md:max-w-xs h-auto object-contain"
                    />
                  </div>
             
                </div>

                <div>
                  <p className="text-gray-700 font-semibold mb-2">New Protein:</p>
                  <div className="flex justify-center mb-2">
                    <img 
                      src="https://static.igem.wiki/teams/5575/wikisresource/humanpractices/model2/img-3009.webp"
                      alt="P1 equation"
                      className="w-full max-w-[200px] md:max-w-xs h-auto object-contain"
                    />
                  </div>
             
                </div>
              </div>
            </div>

            {/* Time t=2 hours */}
            <div className="bg-white border border-gray-200 rounded-lg p-4 mb-4">
              <p className="text-gray-800 font-semibold mb-3">Calculation for time t = 2 hours:</p>
              <p className="text-gray-700 mb-3">
                Repeat the same process using the concentrations from the previous step (X<sub>1</sub> and P<sub>1</sub>).
              </p>
              
              <div className="space-y-4">
                <div>
                  <p className="text-gray-700 font-semibold mb-2">Change in Biomass:</p>
                  <div className="flex justify-center mb-2">
                    <img 
                      src="https://static.igem.wiki/teams/5575/wikisresource/humanpractices/model2/img-3010.webp"
                      alt="Delta X at t=2"
                      className="w-full max-w-[200px] md:max-w-xs h-auto object-contain"
                    />
                  </div>
               
                </div>

                <div>
                  <p className="text-gray-700 font-semibold mb-2">New Biomass:</p>
                  <div className="flex justify-center mb-2">
                    <img 
                      src="https://static.igem.wiki/teams/5575/wikisresource/humanpractices/model2/img-3011.webp"
                      alt="X2 equation"
                      className="w-full max-w-[200px] md:max-w-xs h-auto object-contain"
                    />
                  </div>

                </div>

                <div>
                  <p className="text-gray-700 font-semibold mb-2">Change in Protein:</p>
                  <div className="flex justify-center mb-2">
                    <img 
                      src="https://static.igem.wiki/teams/5575/wikisresource/humanpractices/model2/img-3012.webp"
                      alt="Delta P at t=2"
                      className="w-full max-w-[200px] md:max-w-xs h-auto object-contain"
                    />
                  </div>
       
                </div>

                <div>
                  <p className="text-gray-700 font-semibold mb-2">New Protein:</p>
                  <div className="flex justify-center mb-2">
                    <img 
                      src="https://static.igem.wiki/teams/5575/wikisresource/humanpractices/model2/img-3013.webp"
                      alt="P2 equation"
                      className="w-full max-w-[200px] md:max-w-xs h-auto object-contain"
                    />
                  </div>
      
                </div>
              </div>
            </div>

            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-r-lg">
              <p className="text-gray-700">
                <strong>Note:</strong> By repeating this process for each time step, the growth and production 
                curves shown in the graphs can be generated, revealing the dynamic behavior of your culture.
              </p>
            </div>
          </div>
        </div>

        {/* 12. Visual Analysis of the Model */}
        <div className="mb-6">
          <h3 className="text-lg md:text-xl font-semibold text-gray-800 mb-4">12. Visual Analysis of the Model</h3>
          <p className="text-gray-700 mb-4">
            The visual analysis is based on a numerical simulation of the system of differential equations, 
            considering a kinetic model that includes substrate limitation.
          </p>

          {/* 12.1 Biomass Growth and Protein Production */}
          <div className="mb-6">
            <h4 className="text-md md:text-lg font-semibold text-gray-800 mb-3">
              12.1 Biomass Growth and Protein Production
            </h4>
            <p className="text-gray-700 mb-4">
              The graph below shows the dynamics of biomass and SP-A1 protein over time.
            </p>
            <ul className="list-disc ml-6 space-y-2 text-gray-700 mb-4">
              <li>
                Biomass grows exponentially in the initial phase, consuming glucose, until it reaches a plateau 
                when the substrate is depleted.
              </li>
              <li>
                SP protein production follows a similar curve, increasing in direct proportion to biomass growth 
                and stabilizing at the same time.
              </li>
            </ul>
            <div className="bg-white border border-gray-200 rounded-lg p-3 md:p-4 shadow-sm">
              <div className="w-full h-[220px] md:h-[300px] lg:h-[400px] flex items-center justify-center">
                <img 
                  src="https://static.igem.wiki/teams/5575/wikisresource/model/simulationofgrowth.webp"
                  alt="Simulation of biomass and protein"
                  className="w-full h-full rounded-lg object-contain"
                />
              </div>
              <p className="text-xs md:text-sm text-gray-600 mt-2 text-center italic">
              Figure 10: Simulation of biomass concentration and SP-A1 protein. Biomass grows exponentially until glucose is depleted, at which point the concentration of the protein also stabilizes.
              </p>
            </div>
          </div>

          {/* 12.2 Relationship between Growth and Specific Productivity */}
          <div className="mb-6">
            <h4 className="text-md md:text-lg font-semibold text-gray-800 mb-3">
              12.2 Relationship Between Growth and Specific Productivity
            </h4>
            <p className="text-gray-700 mb-4">
              This graph illustrates the behavior of the specific rates that define the model.
            </p>
            <ul className="list-disc ml-6 space-y-2 text-gray-700 mb-4">
              <li>
                The specific growth rate (µ) remains constant during the exponential phase (growth without 
                limitations) and falls to zero when the substrate is depleted.
              </li>
              <li>
                The specific productivity of the protein (q<sub>p</sub>), being directly coupled to the growth 
                rate, follows the same behavior: it remains constant at a value of 0.0170 g g<sup>-1</sup>h<sup>-1</sup> 
                during growth and falls to zero when the culture enters the stationary phase.
              </li>
            </ul>
            <div className="bg-white border border-gray-200 rounded-lg p-3 md:p-4 shadow-sm">
              <div className="w-full h-[220px] md:h-[300px] lg:h-[400px] flex items-center justify-center">
                <img 
                  src="https://static.igem.wiki/teams/5575/wikisresource/model/relation-between.webp"
                  alt="Relationship between growth rate and productivity"
                  className="w-full h-full rounded-lg object-contain"
                />
              </div>
              <p className="text-xs md:text-sm text-gray-600 mt-2 text-center italic">
                Figure 11: Relationship between specific growth rate (µ) and specific productivity (q<sub>P</sub>) 
                throughout the culture. Both rates remain constant during the exponential growth phase and fall 
                to zero when the substrate is depleted.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* REFERENCES */}
      <div className="mb-8 md:mb-12">
        <section className="mb-4 md:mb-6 border-b-2 border-primary">
          <h2 className="font-poppins pb-2 text-xl md:text-3xl font-semibold text-primary">
            References
          </h2>
        </section>

        <div className="space-y-3 text-gray-700 text-sm md:text-base">
          <p className="pl-6 -indent-6">
            Gasser, B., Maurer, M., Rautio, J. et al. Monitoring of transcriptional regulation in 
            <i>Pichia pastoris</i> under protein production conditions. <i>BMC Genomics</i> <strong>8</strong>, 
            179 (2007). https://doi.org/10.1186/1471-2164-8-179
          </p>
          <p className="pl-6 -indent-6">
            Saitua, F., Torres, P., Pérez-Correa, J.R. et al. Dynamic genome-scale metabolic modeling of 
            the yeast <i>Pichia pastoris</i>. <i>BMC Syst Biol</i> <strong>11</strong>, 27 (2017). 
            https://doi.org/10.1186/s12918-017-0408-2
          </p>
          <p className="pl-6 -indent-6">
            Prielhofer, R., Maurer, M., Klein, J. et al. Induction without methanol: novel regulated 
            promoters enable high-level expression in <i>Pichia pastoris</i>. <i>Microb Cell Fact</i> 
            <strong>12</strong>, 5 (2013). https://doi.org/10.1186/1475-2859-12-5
          </p>
          <p className="pl-6 -indent-6">
            Zha, J., Liu, D., Ren, J., Liu, Z., & Wu, X. (2023). Advances in Metabolic Engineering of 
            <i>Pichia pastoris</i> Strains as Powerful Cell Factories. <i>Journal of Fungi</i>, 
            <strong>9</strong>(10), 1027. https://doi.org/10.3390/jof9101027
          </p>
          <p className="pl-6 -indent-6">
            Claes, K., Van Herpe, D., Vanluchene, R. et al. OPENPichia: licence-free <i>Komagataella phaffii</i> 
            chassis strains and toolkit for protein expression. <i>Nat Microbiol</i> <strong>9</strong>, 
            864–876 (2024). https://doi.org/10.1038/s41564-023-01574-w
          </p>
          <p className="pl-6 -indent-6">
            Raschmanová, H., Weninger, A., Knejzlík, Z. et al. Engineering of the unfolded protein response 
            pathway in <i>Pichia pastoris</i>: enhancing production of secreted recombinant proteins. 
            <i>Appl Microbiol Biotechnol</i> <strong>105</strong>, 4397–4414 (2021). 
            https://doi.org/10.1007/s00253-021-11336-5
          </p>
          <p className="pl-6 -indent-6">
            Sauer, M., Branduardi, P., Gasser, B. et al. Differential gene expression in recombinant 
            <i>Pichia pastoris</i> analysed by heterologous DNA microarray hybridisation. 
            <i>Microb Cell Fact</i> <strong>3</strong>, 17 (2004). https://doi.org/10.1186/1475-2859-3-17
          </p>
          <p className="pl-6 -indent-6">
            Krainer, F.W., Dietzsch, C., Hajek, T. et al. Recombinant protein expression in 
            <i>Pichia pastoris</i> strains with an engineered methanol utilization pathway. 
            <i>Microb Cell Fact</i> <strong>11</strong>, 22 (2012). https://doi.org/10.1186/1475-2859-11-22
          </p>
          <p className="pl-6 -indent-6">
            Looser, V., Bruhlmann, B., Bumbak, F., Stenger, C., Costa, M., Camattari, A., Fotiadis, D., 
            & Kovar, K. (2015). Cultivation strategies to enhance productivity of <i>Pichia pastoris</i>: 
            A review. <i>Biotechnology Advances</i>, <strong>33</strong>(6), 1177-1193.
          </p>
          <p className="pl-6 -indent-6">
            Feng, Z., & Lan, H. K. (2002). High-level expression and characterization of recombinant 
            proteins in <i>Pichia pastoris</i>. <i>Protein Expression and Purification</i>.
          </p>
        </div>
      </div>
    </div>
  );
}

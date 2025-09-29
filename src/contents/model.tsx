export function Model() {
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
            <h1 className="text-2xl md:text-4xl lg:text-6xl font-unbounded font-semibold text-white">Mathematical Model</h1>
          </div>
        </div>
      </header>

      <main className="w-full px-4 md:px-8 lg:px-24 py-6 md:py-10 bg-white text-primary/90">
        <section className="mb-8">
          <p className="text-base md:text-lg">This page presents our full modeling work, including equations, assumptions, simulations, and references.</p>
        </section>

        {/* Theoretical Glucose Consumption in Pichia pastoris Culture */}
        <section className="mb-12">
          <h2 className="text-3xl md:text-4xl font-unbounded font-semibold text-primary mb-2">Theoretical Glucose Consumption in <em>Pichia pastoris</em> Culture</h2>
          <div className="w-24 md:w-32 h-1 bg-primary mb-6 rounded-full" />

          <h3 className="text-xl md:text-2xl font-unbounded font-semibold text-primary mb-3">Abstract</h3>
          <p className="mb-6">This report presents a theoretical estimate of glucose consumption by the <em>Pichia pastoris</em> KM71 and X-33 strains in a 46-hour culture. The analysis is based on actual optical density (OD<sub>600</sub>) data taken from a laboratory logbook and on standard kinetic modeling assumptions for microorganisms. The specific growth rate of each strain was calculated and used to simulate substrate depletion.</p>

          <h3 className="text-xl md:text-2xl font-unbounded font-semibold text-primary mb-3">1. Actual Log Data</h3>
          <p className="mb-4">Medium composition: YPD culture medium was prepared with an initial concentration of 20 g/L dextrose (glucose).</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
              <h4 className="font-unbounded font-semibold text-primary mb-2">Growth of strain <em>P. pastoris</em> KM71</h4>
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left">
                    <th className="py-1 pr-4">Time (h)</th>
                    <th className="py-1">OD600</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="py-1 pr-4">13</td>
                    <td className="py-1">0.18</td>
                  </tr>
                  <tr>
                    <td className="py-1 pr-4">14</td>
                    <td className="py-1">0.55</td>
                  </tr>
                </tbody>
              </table>
              <p className="text-xs text-primary/70 mt-2">Table 1. Experimental growth data for strain KM71</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
              <h4 className="font-unbounded font-semibold text-primary mb-2">Growth of strain <em>P. pastoris</em> X-33</h4>
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left">
                    <th className="py-1 pr-4">Time (h)</th>
                    <th className="py-1">OD600</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="py-1 pr-4">13</td>
                    <td className="py-1">0.18</td>
                  </tr>
                  <tr>
                    <td className="py-1 pr-4">14</td>
                    <td className="py-1">0.55</td>
                  </tr>
                </tbody>
              </table>
              <p className="text-xs text-primary/70 mt-2">Table 2. Experimental growth data for strain X-33</p>
            </div>
          </div>

          <h3 className="text-xl md:text-2xl font-unbounded font-semibold text-primary mb-3">2. Model Assumptions</h3>
          <ul className="list-disc pl-6 space-y-2 mb-4">
            <li><span className="font-semibold">Growth model</span>: Exponential biomass growth is assumed in the initial phase of cultivation.</li>
            <li><span className="font-semibold">Conversion factor</span>: 1 OD600 = 0.72 g/L is used to estimate biomass concentration.</li>
            <li>
              <span className="font-semibold">Yield coefficient (Y<sub>X/S</sub>)</span>: Lopez Perez and Viniegra (2022):
              <div className="mt-2 rounded-md bg-gray-50 border text-sm p-3">
                <pre className="whitespace-pre-wrap">Yx/s = 0.525 − 0.0018 · S0
Yx/s = 0.525 − 0.0018 · 20 = 0.489 g/g
Yx/s ≈ 0.49 g/g</pre>
              </div>
            </li>
            <li><span className="font-semibold">Limiting substrate</span>: Glucose is the only significantly consumed substrate in this phase.</li>
          </ul>

          <h3 className="text-xl md:text-2xl font-unbounded font-semibold text-primary mb-3">3. Calculations and Simulation</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
              <h4 className="font-unbounded font-semibold text-primary mb-2">3.1 Strain KM71 — Specific growth rate (μ)</h4>
              <pre className="text-sm whitespace-pre-wrap bg-gray-50 border rounded p-3">μ = [ln(0.55) − ln(0.18)] / (14 − 13) ≈ 1.11 h⁻¹</pre>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
              <h4 className="font-unbounded font-semibold text-primary mb-2">3.2 Strain X-33 — Specific growth rate (μ)</h4>
              <pre className="text-sm whitespace-pre-wrap bg-gray-50 border rounded p-3">μ = [ln(0.76) − ln(0.44)] / (13.5 − 13) ≈ 1.22 h⁻¹</pre>
            </div>
          </div>
          <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm mb-6">
            <h4 className="font-unbounded font-semibold text-primary mb-2">3.3 Modeling Equations</h4>
            <pre className="text-sm whitespace-pre-wrap bg-gray-50 border rounded p-3">X(t) = X0 · exp(μ t)
S(t) = S0 − (X0 (exp(μ t) − 1)) / Yx/s</pre>
            <p className="mt-3">The simulation predicts complete glucose consumption in approximately 22 hours under constant exponential growth.</p>
          </div>

          <h4 className="text-lg md:text-xl font-unbounded font-semibold text-primary mb-2">Glucose Consumption Simulation</h4>
          <p className="mb-4">The simulation with both strains shows that:</p>
          <ul className="list-disc pl-6 space-y-1 mb-6">
            <li>The KM71 strain has a high growth rate, with estimated glucose depletion in ~22 h.</li>
            <li>Strain X-33 grows faster (1.22 h⁻¹), so it is projected to deplete glucose in less time (~20 h), under the same model assumptions.</li>
          </ul>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <img src="https://static.igem.wiki/teams/5575/wikisresource/model/figure1.webp" alt="Figure 1" className="w-full rounded-lg border shadow-sm" />
            <img src="https://static.igem.wiki/teams/5575/wikisresource/model/figure2.webp" alt="Figure 2" className="w-full rounded-lg border shadow-sm" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <img src="https://static.igem.wiki/teams/5575/wikisresource/model/figure3.webp" alt="Figure 3" className="w-full rounded-lg border shadow-sm" />
            <img src="https://static.igem.wiki/teams/5575/wikisresource/model/figure4.webp" alt="Figure 4" className="w-full rounded-lg border shadow-sm" />
          </div>

          <div className="mb-6 flex justify-center">
            <img src="https://static.igem.wiki/teams/5575/wikisresource/model/figure-5.webp" alt="Figure 5" className="max-w-2xl w-full rounded-lg border shadow-sm" />
          </div>

          <div className="mb-6 flex justify-center">
            <img src="https://static.igem.wiki/teams/5575/wikisresource/model/figure6.webp" alt="Figure 6" className="max-w-2xl w-full rounded-lg border shadow-sm" />
          </div>

          <h4 className="text-lg md:text-xl font-unbounded font-semibold text-primary mb-2">Comparison between strains</h4>
          <p className="mb-6">Strain X-33 shows a higher growth rate than KM71, reflected in faster substrate depletion.</p>

          <div className="mb-6 flex justify-center">
            <img src="https://static.igem.wiki/teams/5575/wikisresource/model/figure7.webp" alt="Figure 7" className="max-w-2xl w-full rounded-lg border shadow-sm" />
          </div>

          <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-4 md:p-6 rounded-lg border-l-4 border-primary">
            <h4 className="font-unbounded font-semibold text-primary mb-2">Biomass Equations</h4>
            <pre className="text-sm whitespace-pre-wrap">KM71: dX/dt = 1.11 · X
X-33: dX/dt = 1.22 · X</pre>
          </div>
        </section>

        {/* Kinetic Modeling of Pichia pastoris Cultivation */}
        <section className="mb-12">
          <h2 className="text-3xl md:text-4xl font-unbounded font-semibold text-primary mb-2">Kinetic Modeling of <em>Pichia pastoris</em> Cultivation</h2>
          <div className="w-24 md:w-32 h-1 bg-primary mb-6 rounded-full" />
          <h3 className="text-xl md:text-2xl font-unbounded font-semibold text-primary mb-3">Abstract</h3>
          <p className="mb-4">This report presents a complete kinetic model for the cultivation of <em>P. pastoris</em> KM71, integrating differential equations for biomass, glucose, and volume in three different scenarios: batch culture, with evaporation, and fed-batch. The model is based on experimental data and kinetic parameters established in the previous report.</p>
          <h3 className="text-xl md:text-2xl font-unbounded font-semibold text-primary mb-3">Introduction</h3>
          <p className="mb-6">Kinetic modeling of microbial cultures is essential for optimizing biotechnological processes. Here we develop a system of differential equations to describe the dynamics of <em>P. pastoris</em> cultivation under different operating conditions.</p>

          <h3 className="text-xl md:text-2xl font-unbounded font-semibold text-primary mb-3">6. Parameters and Initial Conditions</h3>
          <h4 className="font-unbounded font-semibold text-primary mb-2">6.1 Kinetic Parameters</h4>
          <p className="mb-2">Protein production. Table 3. Kinetic parameters and initial conditions.</p>
          <h4 className="font-unbounded font-semibold text-primary mb-2">6.2 Considered Scenarios</h4>
          <ul className="list-disc pl-6 space-y-1">
            <li>Scenario 1: Batch culture (constant volume)</li>
            <li>Scenario 2: Culture with evaporation (k<sub>evap</sub> = 0.0002 L/h)</li>
            <li>Scenario 3: Fed-batch culture (F<sub>in</sub> = 0.01 L/h, S<sub>in</sub> = 100 g/L)</li>
          </ul>
        </section>

        {/* 7. Mathematical Model Development (transcribed) */}
        <section className="mb-12">
          <h2 className="text-3xl md:text-4xl font-unbounded font-semibold text-primary mb-2">7. Mathematical Model Development</h2>
          <div className="w-24 md:w-32 h-1 bg-primary mb-6 rounded-full" />

          <h3 className="text-xl md:text-2xl font-unbounded font-semibold text-primary mb-3">7.1 General System of Equations</h3>
          <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm mb-6">
            <pre className="text-sm whitespace-pre-wrap bg-gray-50 border rounded p-3">dX/dt = μ · X − (X/V) · dV/dt          (1)
dS/dt = − (1/Y<sub>X/S</sub>) · μ · X + (F<sub>in</sub>/V)(S<sub>in</sub> − S) − (S/V) · dV/dt   (2)
dV/dt = F<sub>in</sub> − F<sub>out</sub> − F<sub>evap</sub>                       (3)</pre>
          </div>

          <h3 className="text-xl md:text-2xl font-unbounded font-semibold text-primary mb-3">7.2 Scenario 1: Batch Culture</h3>
          <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm mb-6">
            <pre className="text-sm whitespace-pre-wrap bg-gray-50 border rounded p-3">dX/dt = 1.11 · X,    dS/dt = −2.22 · X,    dV/dt = 0</pre>
          </div>

          <h3 className="text-xl md:text-2xl font-unbounded font-semibold text-primary mb-3">7.3 Scenario 2: Culture with Evaporation</h3>
          <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm mb-6">
            <pre className="text-sm whitespace-pre-wrap bg-gray-50 border rounded p-3">dV/dt = −0.0002
dX/dt = 1.11 · X − (X/V) · (−0.0002)
dS/dt = −2.22 · X − (S/V) · (−0.0002)</pre>
          </div>

          <h3 className="text-xl md:text-2xl font-unbounded font-semibold text-primary mb-3">7.4 Scenario 3: Fed-Batch Culture</h3>
          <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
            <pre className="text-sm whitespace-pre-wrap bg-gray-50 border rounded p-3">dV/dt = 0.01
dX/dt = 1.11 · X − (X/V) · 0.01
dS/dt = −2.22 · X + (0.01/V)(100 − S) − (S/V) · 0.01</pre>
          </div>
        </section>

        {/* 8. Computational Implementation and 9. Simulations */}
        <section className="mb-12">
          <h3 className="text-xl md:text-2xl font-unbounded font-semibold text-primary mb-3">8. Computational Implementation</h3>
          <p className="mb-4">The system of equations was solved numerically using the <code>odeint</code> integration method from SciPy in Python.</p>
          <h4 className="font-unbounded font-semibold text-primary mb-2">8.1 Predicted Behavior</h4>
          <ul className="list-disc pl-6 space-y-1 mb-6">
            <li>Batch: Glucose depletion in approximately 9 hours, exponential growth limited by substrate.</li>
            <li>With evaporation: More significant effect due to reduced volume.</li>
            <li>Fed-batch: Sustained growth, glucose maintained, final volume of approximately 0.96 L.</li>
          </ul>

          <h3 className="text-xl md:text-2xl font-unbounded font-semibold text-primary mb-3">9. Simulations</h3>
          <p className="mb-4">Numerical simulations show the temporal evolution of biomass, glucose, and volume in each scenario.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <img src="https://static.igem.wiki/teams/5575/wikisresource/model/km71.webp" alt="KM71 scenarios simulation (V0=0.5 L)" className="w-full rounded-lg border shadow-sm" />
              <p className="text-xs text-primary/70 mt-2">Figure 8: Simulation of the three cultivation scenarios with an initial volume of 0.5 L — KM71.</p>
            </div>
            <div>
              <img src="https://static.igem.wiki/teams/5575/wikisresource/model/x-33.webp" alt="X-33 scenarios simulation (V0=0.5 L)" className="w-full rounded-lg border shadow-sm" />
              <p className="text-xs text-primary/70 mt-2">Figure 9: Simulation of the three cultivation scenarios with an initial volume of 0.5 L — X-33.</p>
            </div>
          </div>
        </section>

        {/* 10. Conclusions */}
        <section className="mb-12">
          <h3 className="text-xl md:text-2xl font-unbounded font-semibold text-primary mb-3">10. Conclusions</h3>
          <ul className="list-disc pl-6 space-y-1 mb-6">
            <li>Integrates biomass, glucose, and volume into a system of differential equations.</li>
            <li>Considers three realistic operating scenarios.</li>
            <li>Predicts cultivation behavior under different conditions.</li>
            <li>Uses the corrected initial volume of 0.5 L.</li>
            <li>Provides a basis for future extensions (protein production).</li>
          </ul>
        </section>

        {/* 11. Assumptions for Modeling */}
        <section className="mb-12">
          <h3 className="text-xl md:text-2xl font-unbounded font-semibold text-primary mb-3">11. Assumptions for Modeling</h3>
          <p className="mb-4">To simulate the production of SP-A, SP-B, and SP-C proteins, we assumed a final concentration of total recombinant proteins in the culture and introduced a coefficient for specific product concentration (pulmonary surfactant) to adjust the mathematical model.</p>

          <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm mb-6">
            <h4 className="font-unbounded font-semibold text-primary mb-2">11.1 Final Protein Concentration</h4>
            <p>A value of <strong>1.5 g/L</strong> was assumed as a reasonable final protein concentration, based on ranges reported for <em>P. pastoris</em> at research scale (Looser et al., 2015; Feng & Lan, 2002).</p>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm mb-6">
            <h4 className="font-unbounded font-semibold text-primary mb-2">11.2 Calculation of Coefficients</h4>
            <p className="mb-3">Using the assumed protein concentration and theoretical final biomass of 9.79 g/L:</p>
            <pre className="text-sm whitespace-pre-wrap bg-gray-50 border rounded p-3">1) Product-to-Biomass Yield (Yp/x):
Yp/x = (Recombinant proteins concentration) / (Final biomass concentration)
     = 1.5 g/L / 9.79 g/L ≈ 0.153 g/g

Specific product coefficient β for SP proteins (e.g., SP-A, SP-B, SP-C): β = 0.1
Yp/x (specific) = β · (Final recombinant proteins concentration) / (Final biomass concentration)
                = 0.1 · 1.5 g/L / 9.79 g/L ≈ 0.0153 g/g

2) Specific Protein Productivity (q_p):
q_p = Yp/x · μ (KM71) = 0.0153 g/g · 1.11 h⁻¹ ≈ 0.0170 g·g⁻¹·h⁻¹

Equations used:
dP/dt = q_p(β, Y_P, X) · X,   with   q_p = Y_P / X
⇒ dP/dt ≈ 0.0170 · X</pre>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm mb-6">
            <h4 className="font-unbounded font-semibold text-primary mb-2">11.3 Prediction of Protein Production</h4>
            <p className="mb-3">We can predict biomass (X) and protein (P) over time by solving the system numerically. Example with Δt = 1 h:</p>
            <pre className="text-sm whitespace-pre-wrap bg-gray-50 border rounded p-3">Initial conditions (t = 0):  X₀ = 0.01 g/L,  P₀ = 0 g/L

At t = 1 h:
ΔX = (dX/dt) · Δt = (1.11 · X₀) · 1 = 0.0111 g/L
X₁ = X₀ + ΔX = 0.01 + 0.0111 = 0.0211 g/L
ΔP = (dP/dt) · Δt = (0.0170 · X₀) · 1 = 0.00017 g/L
P₁ = P₀ + ΔP = 0 + 0.00017 = 0.00017 g/L

At t = 2 h:
ΔX = (1.11 · X₁) · 1 ≈ 0.0234 g/L
X₂ = X₁ + ΔX = 0.0211 + 0.0234 = 0.0445 g/L
ΔP = (0.0170 · X₁) · 1 ≈ 0.000359 g/L
P₂ = P₁ + ΔP = 0.00017 + 0.000359 = 0.000529 g/L</pre>
          </div>
        </section>

        {/* 12. Visual Analysis of the Model */}
        <section className="mb-12">
          <h3 className="text-xl md:text-2xl font-unbounded font-semibold text-primary mb-3">12. Visual Analysis of the Model</h3>
          <h4 className="font-unbounded font-semibold text-primary mb-2">12.1 Biomass Growth and Protein Production</h4>
          <p className="mb-3">The graph below shows the dynamics of biomass and SP-A1 protein over time.</p>
          <ul className="list-disc pl-6 space-y-1 mb-3">
            <li>Biomass grows exponentially in the initial phase, consuming glucose, until it reaches a plateau when the substrate is depleted.</li>
            <li>SP protein production follows a similar curve, increasing in direct proportion to biomass growth and stabilizing at the same time.</li>
          </ul>
          <div className="flex justify-center mb-2">
            <img src="https://static.igem.wiki/teams/5575/wikisresource/model/simulationofgrowth.webp" alt="Simulation of biomass and SP-A1 protein" className="max-w-3xl w-full rounded-lg border shadow-sm" />
          </div>
          <p className="text-xs text-primary/70 mb-6">Figure 8. Simulation of biomass concentration and SP-A1 protein. Biomass grows exponentially until glucose is depleted, at which point the concentration of the protein also stabilizes.</p>

          <h4 className="font-unbounded font-semibold text-primary mb-2">12.2 Relationship between Growth and Specific Productivity</h4>
          <p className="mb-3">This graph illustrates the behavior of the specific rates that define the model.</p>
          <ul className="list-disc pl-6 space-y-1 mb-3">
            <li>The specific growth rate (μ) remains constant during the exponential phase (growth without limitations) and falls to zero when the substrate is depleted.</li>
            <li>The specific productivity of the protein (q<sub>p</sub>), being directly coupled to the growth rate, follows the same behavior: it remains constant at a value of 0.0170 g·g⁻¹·h⁻¹ during growth and falls to zero when the culture enters the stationary phase.</li>
          </ul>
          <div className="flex justify-center mb-2">
            <img src="https://static.igem.wiki/teams/5575/wikisresource/model/relation-between.webp" alt="Relation between μ and q_p" className="max-w-3xl w-full rounded-lg border shadow-sm" />
          </div>
          <p className="text-xs text-primary/70">Figure 2: Relationship between specific growth rate (μ) and specific productivity (q<sub>P</sub>) throughout the culture. Both rates remain constant during the exponential growth phase and fall to zero when the substrate is depleted.</p>
        </section>

        {/* References */}
        <section className="mb-4">
          <h3 className="text-xl md:text-2xl font-unbounded font-semibold text-primary mb-3">References</h3>
          <ul className="list-disc pl-6 space-y-2 text-sm">
            <li>Gasser, B., Maurer, M., Rautio, J. et al. Monitoring of transcriptional regulation in <em>Pichia pastoris</em> under protein production conditions. BMC Genomics 8, 179 (2007). <a className="text-primary underline" href="https://doi.org/10.1186/1471-2164-8-179">https://doi.org/10.1186/1471-2164-8-179</a></li>
            <li>Saitua, F., Torres, P., Pérez-Correa, J.R. et al. Dynamic genome-scale metabolic modeling of the yeast <em>Pichia pastoris</em>. BMC Syst Biol 11, 27 (2017). <a className="text-primary underline" href="https://doi.org/10.1186/s12918-017-0408-2">https://doi.org/10.1186/s12918-017-0408-2</a></li>
            <li>Prielhofer, R., Maurer, M., Klein, J. et al. Induction without methanol: novel regulated promoters enable high-level expression in <em>Pichia pastoris</em>. Microb Cell Fact 12, 5 (2013). <a className="text-primary underline" href="https://doi.org/10.1186/1475-2859-12-5">https://doi.org/10.1186/1475-2859-12-5</a></li>
            <li>Zha, J., Liu, D., Ren, J., Liu, Z., & Wu, X. (2023). Advances in Metabolic Engineering of <em>Pichia pastoris</em> Strains as Powerful Cell Factories. Journal of Fungi, 9(10), 1027. <a className="text-primary underline" href="https://doi.org/10.3390/jof9101027">https://doi.org/10.3390/jof9101027</a></li>
            <li>Claes, K., Van Herpe, D., Vanluchene, R. et al. OPENPichia: licence-free <em>Komagataella phaffii</em> chassis strains and toolkit for protein expression. Nat Microbiol 9, 864–876 (2024). <a className="text-primary underline" href="https://doi.org/10.1038/s41564-023-01574-w">https://doi.org/10.1038/s41564-023-01574-w</a></li>
            <li>Raschmanová, H., Weninger, A., Knejzlík, Z. et al. Engineering of the unfolded protein response pathway in <em>Pichia pastoris</em>: enhancing production of secreted recombinant proteins. Appl Microbiol Biotechnol 105, 4397–4414 (2021). <a className="text-primary underline" href="https://doi.org/10.1007/s00253-021-11336-5">https://doi.org/10.1007/s00253-021-11336-5</a></li>
            <li>Sauer, M., Branduardi, P., Gasser, B. et al. Differential gene expression in recombinant <em>Pichia pastoris</em> analysed by heterologous DNA microarray hybridisation. Microb Cell Fact 3, 17 (2004). <a className="text-primary underline" href="https://doi.org/10.1186/1475-2859-3-17">https://doi.org/10.1186/1475-2859-3-17</a></li>
            <li>Krainer, F.W., Dietzsch, C., Hajek, T. et al. Recombinant protein expression in <em>Pichia pastoris</em> strains with an engineered methanol utilization pathway. Microb Cell Fact 11, 22 (2012). <a className="text-primary underline" href="https://doi.org/10.1186/1475-2859-11-22">https://doi.org/10.1186/1475-2859-11-22</a></li>
          </ul>
        </section>
      </main>
    </div>
  );
}

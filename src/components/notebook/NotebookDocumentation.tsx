import React from 'react';
import { Card, CardContent } from '../ui/card';

const NotebookDocumentation: React.FC = () => {

  // Real images from iGEM wiki for the figures mentioned in the notebook
  const images = {
    figure1: "https://static.igem.wiki/teams/5575/bitacola/f1.webp",
    figure2: "https://static.igem.wiki/teams/5575/bitacola/fi2and3-colonies-of-e-coli-top10-carrying-ppicz-a-and-c.webp",
    figure3: "https://static.igem.wiki/teams/5575/bitacola/fi2and3-colonies-of-e-coli-top10-carrying-ppicz-a-and-c.webp",
    figure4: "https://static.igem.wiki/teams/5575/bitacola/f4.webp",
    figure5: "https://static.igem.wiki/teams/5575/bitacola/fi5.webp",
    figure6: "https://static.igem.wiki/teams/5575/wlwiki/img-3067.webp",
    figure7: "https://static.igem.wiki/teams/5575/bitacola/fi7.webp",
    figure8: "https://static.igem.wiki/teams/5575/bitacola/f8.webp",
    figure9: "https://static.igem.wiki/teams/5575/bitacola/fi9-one-percent-agarose-gel-showing-the-bands-corresponding-to-plasmids-ppicz-a-and-c-digested-with-ecori.webp",
    figure10: "https://static.igem.wiki/teams/5575/bitacola/fi10-1-agarose-gel-showing-the-corresponding-bands-of-the-ppicz-a-and-c-plasmids-digested-with-ecori-and-intact.webp",
    figure11: "https://static.igem.wiki/teams/5575/bitacola/fi11-post-transformation-results-in-pichia-pastoris.webp"
  };

  return (
    <div className="space-y-8">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-6 rounded-lg border-t-4 border-indigo-500">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">iGEM BUAP - Puebla #5575</h2>
        <h3 className="text-2xl font-semibold text-gray-700 mb-2">Digital Lab Notebook</h3>
        <p className="text-lg text-gray-600">Chronological record of laboratory activities and experimental procedures</p>
      </div>

      {/* Notebook Entries */}
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <h3 className="text-2xl font-semibold text-gray-800 mb-6 flex items-center">
          <span className="w-2 h-8 bg-indigo-500 rounded-full mr-3"></span>
          Laboratory Timeline
        </h3>

        <div className="space-y-6">
          
          {/* Tuesday, August 05, 2025 */}
          <div className="border-l-4 border-indigo-200 pl-6 pb-6 relative">
            <div className="absolute -left-2 top-0 w-4 h-4 bg-indigo-500 rounded-full"></div>
            
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="flex justify-between items-start mb-3">
                <h4 className="text-lg font-semibold text-gray-800">YPD Media Preparation</h4>
                <span className="text-sm text-indigo-600 font-medium bg-indigo-100 px-3 py-1 rounded-full">
                  Tuesday, August 05, 2025
                </span>
              </div>

              <p className="text-gray-700 mb-3">Both liquid and agar YPD media were prepared for the handling of Pichia pastoris using the concentration ratios shown in Table 1.</p>

              <div className="mb-4">
                <h5 className="text-lg font-semibold text-gray-800 p-4 bg-gray-50 border-b">Table 1. Components and concentrations for preparing 1 liter of YPD medium.</h5>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-100">
                      <tr>
                        <th className="p-3 text-left font-semibold">Component</th>
                        <th className="p-3 text-left font-semibold">Amount (g)</th>
                        <th className="p-3 text-left font-semibold">Concentration (%)</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-t">
                        <td className="p-3">Yeast Extract</td>
                        <td className="p-3">10</td>
                        <td className="p-3">1</td>
                      </tr>
                      <tr className="border-t">
                        <td className="p-3">Peptone</td>
                        <td className="p-3">20</td>
                        <td className="p-3">2</td>
                      </tr>
                      <tr className="border-t">
                        <td className="p-3">Dextrose</td>
                        <td className="p-3">20</td>
                        <td className="p-3">2</td>
                      </tr>
                      <tr className="border-t">
                        <td className="p-3">Bacteriological Agar (plates only)</td>
                        <td className="p-3">15</td>
                        <td className="p-3">1.5</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="text-sm text-gray-600 mb-4 space-y-2">
                <p><strong>YPD Medium Components (per 1 L):</strong></p>
                <p>• Yeast Extract: 10 g (1.0%)</p>
                <p>• Peptone: 20 g (2.0%)</p>
                <p>• Dextrose: 20 g (2.0%)</p>
                <p>• Bacteriological Agar: 15 g (1.5%) for plates only.</p>
                <p>In a laminar flow hood, approximately 20–25 mL were poured per plate to achieve a uniform thickness.</p>
                <p>Eight plates were labeled and inoculated with P. pastoris strains X-33 and KM71, sourced from the original split-plate culture dated July 21st.</p>
                <p>Four plates were allocated for strain X-33 and the other four for strain KM71, ensuring the inoculation loop was flamed between streaks and condensation was minimized. The plates were incubated in an inverted position at 30 °C for 16 hours.</p>
                <p>The sterile liquid medium was stored in a cabinet for subsequent use, with measures taken to preserve its sterility during transport and storage.</p>
              </div>
            </div>
          </div>

          {/* Wednesday, August 06, 2025 */}
          <div className="border-l-4 border-indigo-200 pl-6 pb-6 relative">
            <div className="absolute -left-2 top-0 w-4 h-4 bg-indigo-500 rounded-full"></div>
            
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="flex justify-between items-start mb-3">
                <h4 className="text-lg font-semibold text-gray-800">E. coli Recovery and LB Medium Preparation</h4>
                <span className="text-sm text-indigo-600 font-medium bg-indigo-100 px-3 py-1 rounded-full">
                  Wednesday, August 06, 2025
                </span>
              </div>

              <div className="text-gray-700 mb-3 space-y-2">
                <p>A volume of 150 mL of LB medium was prepared and used for the recovery of Escherichia coli TOP10 cells. These cells had been previously utilized for the storage and cloning of the plasmids pPICZα A and pPICZα C.</p>
                <p>Additionally, ten LB agar plates were prepared, supplemented with zeocin at a concentration of 100 µg/mL.</p>
                <p>Four tubes containing 10 mL of LB medium (two of which included for 100 µg/mL zeocin) were inoculated with E. coli TOP10 cells harboring the pPICZα A and pPICZα C plasmids, respectively, to confirm plasmid retention. The tubes were incubated at 37 °C with shaking at 150 rpm.</p>
                <p>Gram staining was performed on samples taken from the previous days P. pastoris plates to verify the integrity of the X-33 and KM71 strains. The analysis confirmed the absence of contamination and no morphological abnormalities were observed.</p>
              </div>

              <div className="mb-4">
                <img src={images.figure1} alt="Figure 1" className="w-full max-w-md mx-auto rounded-lg border shadow-sm" />
                <p className="text-xs text-gray-500 mt-2 text-center italic">
                  Figure 1. Visualization of Pichia pastoris post-Gram staining. A) Pichia pastoris X-33, B) Pichia pastoris KM71. Both strains are observed as Gram-positive (staining violet/blue) with the appearance of oval/elongated cells clustered in groups or aggregates. No morphological irregularities or bacterial contamination (such as bacterial cocci or bacilli) are observed.
                </p>
              </div>
            </div>
          </div>

          {/* Thursday, August 07, 2025 */}
          <div className="border-l-4 border-indigo-200 pl-6 pb-6 relative">
            <div className="absolute -left-2 top-0 w-4 h-4 bg-indigo-500 rounded-full"></div>
            
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="flex justify-between items-start mb-3">
                <h4 className="text-lg font-semibold text-gray-800">Plasmid Extraction and Cryopreservation</h4>
                <span className="text-sm text-indigo-600 font-medium bg-indigo-100 px-3 py-1 rounded-full">
                  Thursday, August 07, 2025
                </span>
              </div>

              <div className="text-gray-700 mb-3">
                <img src={images.figure2} alt="Figure 2 & 3" className="w-full max-w-md mx-auto rounded-lg border shadow-sm mb-4" />
                <p className="text-xs text-gray-500 mt-2 text-center italic mb-4">
                  Figure 2. Colonies of E. coli TOP10 carrying pPICZα A. Proper growth of E. coli TOP10 with the pPICZαA vector is observed under Zeocin selection. The colonies are compatible with plasmid maintenance.
                  Figure 3. Colonies of E. coli TOP10 carrying pPICZα C. Proper growth of E. coli TOP10 with the pPICZαC vector is observed under Zeocin selection. The colonies are also compatible with plasmid maintenance.
                </p>
              </div>

              <div className="text-sm text-gray-600 mb-4 space-y-2">
                <p>The tubes were examined after 18 hours of incubation. The turbidity of the medium indicates cell growth despite the presence of the antibiotic, leading to the conclusion that the pPICZα A and C plasmids are still maintained.</p>
                <p>Using the plates from the previous day, E. coli TOP10 harboring the two plasmid variants, pPICZα A and pPICZα C, which had been grown in LB medium for recovery, was streaked onto plates. This was performed to select cells that had retained the plasmids for subsequent cryopreservation.</p>
                <p>The E. coli TOP10 plates were left to incubate in a laminar flow hood to prevent overgrowth, for a period of three days.</p>
                <p>On the same day, August 7th, plasmid extraction of pPICZα A and C was performed from cultures in LB medium using the EZ-10 Spin Column DNA Minipreps Kit (BS413) to evaluate the integrity of the pPICZα vectors. The protocol was carried out using 1.5 mL of inoculum.</p>
                <p>Two 50 μL tubes were obtained, one containing purified plasmid A and the other purified plasmid C, both resuspended in nuclease-free water.</p>
                <p>Finally, 2 mL of inoculum were pelleted for cryopreservation in 1 mL of LB medium supplemented with 15% glycerol and stored in a -70 °C freezer.</p>
              </div>

              <div className="mb-4">
                <img src={images.figure4} alt="Figure 4" className="w-full max-w-md mx-auto rounded-lg border shadow-sm" />
                <p className="text-xs text-gray-500 mt-2 text-center italic">
                  Figure 4. 1% agarose gel with pPICZα A and pPICZα C corresponding bands. Intact preparations with a trace of RNA.
                </p>
              </div>
            </div>
          </div>

          {/* Tuesday, August 12, 2025 */}
          <div className="border-l-4 border-indigo-200 pl-6 pb-6 relative">
            <div className="absolute -left-2 top-0 w-4 h-4 bg-indigo-500 rounded-full"></div>
            
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="flex justify-between items-start mb-3">
                <h4 className="text-lg font-semibold text-gray-800">Plasmid Quantification</h4>
                <span className="text-sm text-indigo-600 font-medium bg-indigo-100 px-3 py-1 rounded-full">
                  Tuesday, August 12, 2025
                </span>
              </div>

              <p className="text-gray-700 mb-3">Plasmid quantification was performed using a nanophotometer, yielding the following results:</p>

              <div className="mb-4">
                <h5 className="text-lg font-semibold text-gray-800 p-4 bg-gray-50 border-b">Table 2. Nanophotometer quantification of extracted vectors.</h5>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-100">
                      <tr>
                        <th className="p-3 text-left font-semibold">Sample</th>
                        <th className="p-3 text-left font-semibold">A260/A280</th>
                        <th className="p-3 text-left font-semibold">A260/A230</th>
                        <th className="p-3 text-left font-semibold">Concentration (ng/uL)</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-t">
                        <td className="p-3">pPICZα A</td>
                        <td className="p-3">2.027</td>
                        <td className="p-3">2.064</td>
                        <td className="p-3">112</td>
                      </tr>
                      <tr className="border-t">
                        <td className="p-3">pPICZα C</td>
                        <td className="p-3">2.028</td>
                        <td className="p-3">1.986</td>
                        <td className="p-3">146</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>

          {/* Friday, August 15, 2025 */}
          <div className="border-l-4 border-indigo-200 pl-6 pb-6 relative">
            <div className="absolute -left-2 top-0 w-4 h-4 bg-indigo-500 rounded-full"></div>
            
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="flex justify-between items-start mb-3">
                <h4 className="text-lg font-semibold text-gray-800">EcoRI Enzymatic Digestion</h4>
                <span className="text-sm text-indigo-600 font-medium bg-indigo-100 px-3 py-1 rounded-full">
                  Friday, August 15, 2025
                </span>
              </div>

              <div className="text-gray-700 mb-3 space-y-2">
                <p>An enzymatic digestion was performed using the EcoRI FastDigest enzyme (Thermo Scientific) on the pPICZα A and C plasmids purified the previous Monday, August 11.</p>
                <p>The reaction mix was prepared as follows and incubated at 37°C for 20 minutes.</p>
              </div>

              <div className="mb-4">
                <h5 className="text-lg font-semibold text-gray-800 p-4 bg-gray-50 border-b">Table 3. EcoRI Digestion</h5>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-100">
                      <tr>
                        <th className="p-3 text-left font-semibold">Reagent</th>
                        <th className="p-3 text-left font-semibold">Amount</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-t">
                        <td className="p-3">Plasmid</td>
                        <td className="p-3">1.5uL (1ug/mL)</td>
                      </tr>
                      <tr className="border-t">
                        <td className="p-3">10x Buffer</td>
                        <td className="p-3">2uL</td>
                      </tr>
                      <tr className="border-t">
                        <td className="p-3">RNAse</td>
                        <td className="p-3">0.2uL</td>
                      </tr>
                      <tr className="border-t">
                        <td className="p-3">EcoRI</td>
                        <td className="p-3">0.3uL</td>
                      </tr>
                      <tr className="border-t">
                        <td className="p-3">Nuclease-free water</td>
                        <td className="p-3">16.1uL</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="text-sm text-gray-600 mb-4">
                <p>Digestion was confirmed by 1% agarose gel electrophoresis. The gel was run for 45 minutes at 90V.</p>
              </div>

              <div className="mb-4">
                <img src={images.figure5} alt="Figure 5" className="w-full max-w-md mx-auto rounded-lg border shadow-sm" />
                <p className="text-xs text-gray-500 mt-2 text-center italic">
                  Figure 5. 1% agarose gel showing the corresponding bands of the pPICZα A AND C plasmids both digested with EcoRI and maintained integer. The molecular weight marker was not visible due to an error in its concentration.
                </p>
              </div>
            </div>
          </div>

          {/* Monday, August 18, 2025 */}
          <div className="border-l-4 border-indigo-200 pl-6 pb-6 relative">
            <div className="absolute -left-2 top-0 w-4 h-4 bg-indigo-500 rounded-full"></div>
            
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="flex justify-between items-start mb-3">
                <h4 className="text-lg font-semibold text-gray-800">TBE Buffer Preparation</h4>
                <span className="text-sm text-indigo-600 font-medium bg-indigo-100 px-3 py-1 rounded-full">
                  Monday, August 18, 2025
                </span>
              </div>

              <p className="text-gray-700 mb-3">5X TBE buffer was prepared. To prepare 1 L, the following components were used:</p>

              <div className="mb-4">
                <h5 className="text-lg font-semibold text-gray-800 p-4 bg-gray-50 border-b">Table 4. Preparation of 5X TBE Buffer.</h5>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-100">
                      <tr>
                        <th className="p-3 text-left font-semibold">Reagent</th>
                        <th className="p-3 text-left font-semibold">Amount</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-t">
                        <td className="p-3">Sterile distilled water</td>
                        <td className="p-3">1 L</td>
                      </tr>
                      <tr className="border-t">
                        <td className="p-3">Tris base</td>
                        <td className="p-3">54 g</td>
                      </tr>
                      <tr className="border-t">
                        <td className="p-3">Boric acid</td>
                        <td className="p-3">27.5 g</td>
                      </tr>
                      <tr className="border-t">
                        <td className="p-3">0.5 M EDTA (pH 8.0)</td>
                        <td className="p-3">20 mL</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>

          {/* Tuesday, August 19, 2025 */}
          <div className="border-l-4 border-indigo-200 pl-6 pb-6 relative">
            <div className="absolute -left-2 top-0 w-4 h-4 bg-indigo-500 rounded-full"></div>
            
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="flex justify-between items-start mb-3">
                <h4 className="text-lg font-semibold text-gray-800">Media Preparation for Transformation</h4>
                <span className="text-sm text-indigo-600 font-medium bg-indigo-100 px-3 py-1 rounded-full">
                  Tuesday, August 19, 2025
                </span>
              </div>

              <div className="text-gray-700 mb-3">
                <p>The following solutions and media for working with P. pastoris and transformations were prepared, and cultures for new minipreps were started.</p>
                <p>YPD Agar with Zeocin at 100 µg/mL (plates)</p>
                <p>YPD Liquid Medium with Zeocin at 100 µg/mL (250 mL total volume)</p>
              </div>

              <div className="mb-4">
                <h5 className="text-lg font-semibold text-gray-800 p-4 bg-gray-50 border-b">Table 5. Preparation of YPD Medium with Zeocin.</h5>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-100">
                      <tr>
                        <th className="p-3 text-left font-semibold">Reagent</th>
                        <th className="p-3 text-left font-semibold">Amount (g)</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-t">
                        <td className="p-3">Yeast Extract</td>
                        <td className="p-3">2.5</td>
                      </tr>
                      <tr className="border-t">
                        <td className="p-3">Peptone</td>
                        <td className="p-3">5</td>
                      </tr>
                      <tr className="border-t">
                        <td className="p-3">Dextrose</td>
                        <td className="p-3">5</td>
                      </tr>
                      <tr className="border-t">
                        <td className="p-3">Agar</td>
                        <td className="p-3">3.75</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="text-sm text-gray-600 mb-3">
                <p><strong>YPD for pre-inoculum: 30 mL for tubes.</strong></p>
              </div>

              <div className="mb-4">
                <h5 className="text-lg font-semibold text-gray-800 p-4 bg-gray-50 border-b">Table 6. Preparation of YPD Pre-inoculum</h5>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-100">
                      <tr>
                        <th className="p-3 text-left font-semibold">Reagent</th>
                        <th className="p-3 text-left font-semibold">Amount (g)</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-t">
                        <td className="p-3">Yeast Extract</td>
                        <td className="p-3">0.003</td>
                      </tr>
                      <tr className="border-t">
                        <td className="p-3">Peptone</td>
                        <td className="p-3">0.002</td>
                      </tr>
                      <tr className="border-t">
                        <td className="p-3">Dextrose</td>
                        <td className="p-3">0.002</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="text-sm text-gray-600 mb-3">
                <p><strong>LiCl for preparing competent cells: 100 mL of LiCl solution.</strong></p>
              </div>

              <div className="mb-4">
                <h5 className="text-lg font-semibold text-gray-800 p-4 bg-gray-50 border-b">Table 7. Preparation of 100 mM LiCl</h5>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-100">
                      <tr>
                        <th className="p-3 text-left font-semibold">Reagent</th>
                        <th className="p-3 text-left font-semibold">Amount</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-t">
                        <td className="p-3">Distilled Water</td>
                        <td className="p-3">100 mL</td>
                      </tr>
                      <tr className="border-t">
                        <td className="p-3">LiCl</td>
                        <td className="p-3">0.002 g</td>
                      </tr>
                      <tr className="border-t">
                        <td className="p-3">Dextrose</td>
                        <td className="p-3">0.002 g</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="text-sm text-gray-600 mb-3">
                <p><strong>40% PEG 10 mL of PEG 3350</strong></p>
              </div>

              <div className="mb-4">
                <h5 className="text-lg font-semibold text-gray-800 p-4 bg-gray-50 border-b">Table 8. Preparation of PEG 3350</h5>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-100">
                      <tr>
                        <th className="p-3 text-left font-semibold">Reagent</th>
                        <th className="p-3 text-left font-semibold">Amount</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-t">
                        <td className="p-3">Triple-distilled water</td>
                        <td className="p-3">10 mL</td>
                      </tr>
                      <tr className="border-t">
                        <td className="p-3">PEG (poder)</td>
                        <td className="p-3">4 g</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="text-sm text-gray-600 mb-4 space-y-2">
                <p>E. coli TOP10 was inoculated with the pPICZα A and C plasmids for subsequent plasmid extraction.</p>
                <p>Two 10 mL tubes with LB agar containing 100 µg/mL Zeocin were inoculated for each vector (A and C).</p>
                <p>A pre-inoculum was prepared for the competent cell protocol.</p>
                <p>Two 15 mL tubes of YPD were inoculated with the P. pastoris X-33 strain and two tubes with the KM71 strain. They were incubated for 16h at 30°C and 150 rpm.</p>
              </div>
            </div>
          </div>

          {/* Wednesday, August 20, 2025 */}
          <div className="border-l-4 border-indigo-200 pl-6 pb-6 relative">
            <div className="absolute -left-2 top-0 w-4 h-4 bg-indigo-500 rounded-full"></div>
            
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="flex justify-between items-start mb-3">
                <h4 className="text-lg font-semibold text-gray-800">Plasmid DNA Extraction</h4>
                <span className="text-sm text-indigo-600 font-medium bg-indigo-100 px-3 py-1 rounded-full">
                  Wednesday, August 20, 2025
                </span>
              </div>

              <div className="text-gray-700 mb-3 space-y-2">
                <p>Plasmid DNA extraction was performed using the tubes inoculated the previous day after 18 hours of growth. Extraction was carried out using the "EZ-10 Spin Column Plasmid DNA Miniprep Kit (BS413)" for restriction enzyme digestion.</p>
                <p>The extraction protocol was performed with 3 mL of inoculum.</p>
                <p>Four 50 µL tubes of plasmid DNA were obtained: two tubes with plasmid A and two with plasmid C, purified and suspended in nuclease-free water.</p>
                <p>A 1% agarose gel was run to verify plasmid identity.</p>
                <p>https://static.igem.wiki/teams/5575/wlwiki/img-3067.webp LINK IGEM</p>
              </div>

              <div className="mb-4">
                <img src={images.figure6} alt="Figure 6" className="w-full max-w-md mx-auto rounded-lg border shadow-sm" />
                <p className="text-xs text-gray-500 mt-2 text-center italic">
                  Figure 6. One-percent agarose gel electrophoresis of plasmid minipreps. Four purified plasmid DNA samples were loaded: pPICZα A (Tube 1 and Tube 2) and pPICZα C (Tube 1 and Tube 2). Each lane contains 50 µl of nucleasefree water–eluted plasmid DNA. The predominant, bright bands with comparable migration across duplicates represent the supercoiled plasmid; additional slower migrating faint bands are consistent with relaxed and/or linear conformations. The reproducible band pattern for both A and C duplicates verifies the expected plasmid identity and overall DNA integrity for subsequent restriction enzyme digestions.
                </p>
              </div>
            </div>
          </div>

          {/* Friday, August 22, 2025 */}
          <div className="border-l-4 border-indigo-200 pl-6 pb-6 relative">
            <div className="absolute -left-2 top-0 w-4 h-4 bg-indigo-500 rounded-full"></div>
            
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="flex justify-between items-start mb-3">
                <h4 className="text-lg font-semibold text-gray-800">XbaI Digestion</h4>
                <span className="text-sm text-indigo-600 font-medium bg-indigo-100 px-3 py-1 rounded-full">
                  Friday, August 22, 2025
                </span>
              </div>

              <div className="text-gray-700 mb-3 space-y-2">
                <p>Digestion with XbaI FastDigest (Thermo Scientific) was performed on the pPICZα A and pPICZα C plasmids purified on August 20.</p>
                <p>Digestion was verified by 1% agarose gel electrophoresis.</p>
                <p>The reaction mix was prepared as follows and incubated at 37°C for 20 minutes.</p>
                <p>Transformation of P. pastoris X-33 and KM71 using these obtained plasmids was initiated.</p>
              </div>

              <div className="mb-4">
                <h5 className="text-lg font-semibold text-gray-800 p-4 bg-gray-50 border-b">Table 9. Mix made for the rapid digestion of the pPICZα A and C vector with XbaI</h5>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-100">
                      <tr>
                        <th className="p-3 text-left font-semibold">Reagent</th>
                        <th className="p-3 text-left font-semibold">Amount</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-t">
                        <td className="p-3">Plasmid</td>
                        <td className="p-3">1.5 uL a 1 ug/mL</td>
                      </tr>
                      <tr className="border-t">
                        <td className="p-3">10X Buffer</td>
                        <td className="p-3">2 uL</td>
                      </tr>
                      <tr className="border-t">
                        <td className="p-3">RNAse</td>
                        <td className="p-3">0.2 uL</td>
                      </tr>
                      <tr className="border-t">
                        <td className="p-3">XbaI</td>
                        <td className="p-3">0.2 uL</td>
                      </tr>
                      <tr className="border-t">
                        <td className="p-3">Nuclease-free water</td>
                        <td className="p-3">16.1 uL</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="mb-4">
                <img src={images.figure7} alt="Figure 7" className="w-full max-w-md mx-auto rounded-lg border shadow-sm" />
                <p className="text-xs text-gray-500 mt-2 text-center italic">
                  Figure 7. Validation by 1% agarose gel electrophoresis of the rapid digestion with XbaI (FastDigest, Thermo Scientific) of purified pPICZα A and pPICZα C vectors. Lane MPB: molecular weight marker; the highlighted reference band corresponds to 3600 bp. Lane 1: pPICZα A digested with XbaI, displaying the expected fragment pattern for a single cut at the XbaI site. Lane 2: pPICZα C digested with XbaI, showing bands consistent with digestion at the corresponding XbaI site.
                </p>
              </div>
            </div>
          </div>

          {/* Monday, August 25, 2025 */}
          <div className="border-l-4 border-indigo-200 pl-6 pb-6 relative">
            <div className="absolute -left-2 top-0 w-4 h-4 bg-indigo-500 rounded-full"></div>
            
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="flex justify-between items-start mb-3">
                <h4 className="text-lg font-semibold text-gray-800">YPD Medium and Plasmid Quantification</h4>
                <span className="text-sm text-indigo-600 font-medium bg-indigo-100 px-3 py-1 rounded-full">
                  Monday, August 25, 2025
                </span>
              </div>

              <p className="text-gray-700 mb-3">250 mL of YPD medium was prepared in two flasks: one of 150 mL and another of 100 mL. The amounts were as follows:</p>

              <div className="mb-4">
                <h5 className="text-lg font-semibold text-gray-800 p-4 bg-gray-50 border-b">Table 10. Volumes to prepare YPD medium</h5>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-100">
                      <tr>
                        <th className="p-3 text-left font-semibold">Reagent</th>
                        <th className="p-3 text-left font-semibold">Amount (100 mL)</th>
                        <th className="p-3 text-left font-semibold">Amount (150 mL)</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-t">
                        <td className="p-3">Distilled water</td>
                        <td className="p-3">100 mL</td>
                        <td className="p-3">150 mL</td>
                      </tr>
                      <tr className="border-t">
                        <td className="p-3">1% Yeast Extract</td>
                        <td className="p-3">1g</td>
                        <td className="p-3">1.5 g</td>
                      </tr>
                      <tr className="border-t">
                        <td className="p-3">2% Peptone</td>
                        <td className="p-3">2 g</td>
                        <td className="p-3">3 g</td>
                      </tr>
                      <tr className="border-t">
                        <td className="p-3">2% Dextrose</td>
                        <td className="p-3">2 g</td>
                        <td className="p-3">3 g</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="text-sm text-gray-600 mb-3">
                <p>Plasmids purified on Wednesday, August 20, were quantified using a nanophotometer. The results are as follows:</p>
              </div>

              <div className="mb-4">
                <h5 className="text-lg font-semibold text-gray-800 p-4 bg-gray-50 border-b">Table 11. Quantification of purified plasmids</h5>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-100">
                      <tr>
                        <th className="p-3 text-left font-semibold">Plasmid</th>
                        <th className="p-3 text-left font-semibold">A260/280</th>
                        <th className="p-3 text-left font-semibold">A260/230</th>
                        <th className="p-3 text-left font-semibold">Concentration (ng/uL)</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-t">
                        <td className="p-3">pPICZα A tube 1</td>
                        <td className="p-3">2.060</td>
                        <td className="p-3">2.283</td>
                        <td className="p-3">137</td>
                      </tr>
                      <tr className="border-t">
                        <td className="p-3">pPICZα A tube 2</td>
                        <td className="p-3">1.943</td>
                        <td className="p-3">1.161</td>
                        <td className="p-3">306</td>
                      </tr>
                      <tr className="border-t">
                        <td className="p-3">pPICZα C tube 1</td>
                        <td className="p-3">1.850</td>
                        <td className="p-3">1.267</td>
                        <td className="p-3">197</td>
                      </tr>
                      <tr className="border-t">
                        <td className="p-3">pPICZα C tube 2</td>
                        <td className="p-3">1.921</td>
                        <td className="p-3">1.943</td>
                        <td className="p-3">85.3</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>

          {/* Tuesday, August 26, 2025 */}
          <div className="border-l-4 border-indigo-200 pl-6 pb-6 relative">
            <div className="absolute -left-2 top-0 w-4 h-4 bg-indigo-500 rounded-full"></div>
            
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="flex justify-between items-start mb-3">
                <h4 className="text-lg font-semibold text-gray-800">P. pastoris Inoculation</h4>
                <span className="text-sm text-indigo-600 font-medium bg-indigo-100 px-3 py-1 rounded-full">
                  Tuesday, August 26, 2025
                </span>
              </div>

              <p className="text-gray-700 mb-3">P. pastoris X-33 and KM71 were inoculated, each in 50 mL of YPD, and incubation started at 30°C and 130 rpm at 19:00 h.</p>
            </div>
          </div>

          {/* Wednesday, August 27, 2025 */}
          <div className="border-l-4 border-indigo-200 pl-6 pb-6 relative">
            <div className="absolute -left-2 top-0 w-4 h-4 bg-indigo-500 rounded-full"></div>
            
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="flex justify-between items-start mb-3">
                <h4 className="text-lg font-semibold text-gray-800">OD600 Measurements and Transformation</h4>
                <span className="text-sm text-indigo-600 font-medium bg-indigo-100 px-3 py-1 rounded-full">
                  Wednesday, August 27, 2025
                </span>
              </div>

              <div className="text-gray-700 mb-3">
                <p>A first OD600 measurement was taken after 13 hours of incubation in a 1:10 dilution, with the following results:</p>
              </div>

              <div className="mb-4">
                <h5 className="text-lg font-semibold text-gray-800 p-4 bg-gray-50 border-b">Table 12. OD 600 measurement after 13 hours of growth.</h5>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-100">
                      <tr>
                        <th className="p-3 text-left font-semibold">Sample</th>
                        <th className="p-3 text-left font-semibold">Optic Density</th>
                        <th className="p-3 text-left font-semibold">Optic Density x10</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-t">
                        <td className="p-3">P. pastoris KM-71</td>
                        <td className="p-3">0.018</td>
                        <td className="p-3">0.18</td>
                      </tr>
                      <tr className="border-t">
                        <td className="p-3">P. pastoris X-33</td>
                        <td className="p-3">0.044</td>
                        <td className="p-3">0.44</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <div className="text-sm text-gray-600 mb-4 space-y-2">
                <p>Due to an early departure, incubation was continued: P. pastoris KM-71 for 1 more hour, and P. pastoris X-33 for 30 more minutes.</p>
                <p>Results of the second optical density measurement:</p>
                
              </div>
              <div className="mb-4">
                <h5 className="text-lg font-semibold text-gray-800 p-4 bg-gray-50 border-b">Table 13. OD 600 measurement after 13 and a half hours of growth.</h5>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-100">
                      <tr>
                        <th className="p-3 text-left font-semibold">Sample</th>
                        <th className="p-3 text-left font-semibold">Optic Density</th>
                        <th className="p-3 text-left font-semibold">Optic Density x10</th>
                      </tr>
                    </thead>
                    
                    <tbody>
                      <tr className="border-t">
                        <td className="p-3">P. pastoris KM-71</td>
                        <td className="p-3">0.055</td>
                        <td className="p-3">0.55</td>
                      </tr>
                      <tr className="border-t">
                        <td className="p-3">P. pastoris X-33</td>
                        <td className="p-3">0.076</td>
                        <td className="p-3">0.76</td>
                      </tr>
                    </tbody>
                  </table>
               
              </div>
             

         
            </div>
          </div>
          <div className="text-sm text-gray-600 mb-4 space-y-2 mt-2">
                  <p>Competent cells of P. pastoris X-33 and KM71 were prepared using LiCl according to the previously described protocol.</p>
                <p>Transformation of these cells was carried out using the pPICZα A and C vectors digested with XbaI, following the previously described PEG protocol. They were incubated at 30°C for 36 hours.</p></div>
                </div>

          {/* Thursday, August 28, 2025 */}
          <div className="border-l-4 border-indigo-200 pl-6 pb-6 relative">
            <div className="absolute -left-2 top-0 w-4 h-4 bg-indigo-500 rounded-full"></div>
            
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="flex justify-between items-start mb-3">
                <h4 className="text-lg font-semibold text-gray-800">Successful Transformation Confirmation</h4>
                <span className="text-sm text-indigo-600 font-medium bg-indigo-100 px-3 py-1 rounded-full">
                  Thursday, August 28, 2025
                </span>
              </div>

              <p className="text-gray-700 mb-3">Successful insertion of the empty plasmid digested with XbaI into the two P. pastoris strains was achieved.</p>
              <p className="text-gray-700 mb-3">LinkdeiGEM: https://static.igem.wiki/teams/5575/bitacola/f8.webp</p>

              <div className="mb-4">
                <img src={images.figure8} alt="Figure 8" className="w-full max-w-md mx-auto rounded-lg border shadow-sm" />
                <p className="text-xs text-gray-500 mt-2 text-center italic">
                  Figure 8. Post‑transformation results of Pichia pastoris. (A) P. pastoris KM71 after 36 hours of incubation. Successful transformation with the pPICZα A vector digested with XbaI. (B) P. pastoris X-33 after 36 hours of incubation. Successful transformation with the pPICZα A vector digested with XbaI.
                </p>
              </div>
            </div>
          </div>

          {/* Monday, September 1, 2025 */}
          <div className="border-l-4 border-indigo-200 pl-6 pb-6 relative">
            <div className="absolute -left-2 top-0 w-4 h-4 bg-indigo-500 rounded-full"></div>
            
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="flex justify-between items-start mb-3">
                <h4 className="text-lg font-semibold text-gray-800">YPD Medium and EcoRI Digestion</h4>
                <span className="text-sm text-indigo-600 font-medium bg-indigo-100 px-3 py-1 rounded-full">
                  Monday, September 1, 2025
                </span>
              </div>

              <div className="text-gray-700 mb-3">
                <p>150 mL of YPD medium was prepared with the following quantities and sterilized:</p>
              </div>

              <div className="mb-4">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-100">
                      <tr>
                        <th className="p-3 text-left font-semibold">Reagent</th>
                        <th className="p-3 text-left font-semibold">Amount</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-t">
                        <td className="p-3">1% Yeast Extract</td>
                        <td className="p-3">1.5 g</td>
                      </tr>
                      <tr className="border-t">
                        <td className="p-3">2% Peptone</td>
                        <td className="p-3">3 g</td>
                      </tr>
                      <tr className="border-t">
                        <td className="p-3">2% Dextrose</td>
                        <td className="p-3">3 g</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="text-sm text-gray-600 mb-4 space-y-2">
                <p>Digestion with the EcoRI FastDigest enzyme (Thermo Scientific) was performed on the pPICZα A and C plasmids purified on Wednesday, August 20.</p>
                <p>The reaction mixes were prepared as follows and incubated at 37°C for 15 minutes.</p>
              </div>

              <div className="mb-4">
                <h5 className="text-lg font-semibold text-gray-800 p-4 bg-gray-50 border-b">Table 14. Mix for digestion with EcoRI</h5>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-100">
                      <tr>
                        <th className="p-3 text-left font-semibold">Reagent</th>
                        <th className="p-3 text-left font-semibold">pPICZα A Amount</th>
                        <th className="p-3 text-left font-semibold">pPICZα C Amount</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-t">
                        <td className="p-3">10X Buffer</td>
                        <td className="p-3">2 uL</td>
                        <td className="p-3">2 uL</td>
                      </tr>
                      <tr className="border-t">
                        <td className="p-3">EcoRI</td>
                        <td className="p-3">0.3 uL</td>
                        <td className="p-3">0.3 uL</td>
                      </tr>
                      <tr className="border-t">
                        <td className="p-3">Plasmid</td>
                        <td className="p-3">7.3 uL a 1 ug/mL</td>
                        <td className="p-3">5.1 uL a 1 ug/mL</td>
                      </tr>
                      <tr className="border-t">
                        <td className="p-3">Nuclease-free water</td>
                        <td className="p-3">10.4 uL</td>
                        <td className="p-3">12.6 uL</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <div className="text-sm text-gray-600 mb-4">
                <p>A 1% agarose gel was run for 45 minutes at 90 V.</p>

              </div>

              <div className="mb-4">
                <img src={images.figure9} alt="Figure 9" className="w-full max-w-md mx-auto rounded-lg border shadow-sm" />
                <p className="text-xs text-gray-500 mt-2 text-center italic">
                  Figure 9. One-percent agarose gel showing the bands corresponding to plasmids pPICZα A and C digested with EcoRI. The DNA ladder (molecular weight marker) is not shown because there was not enough volume.
                </p>
              </div>

              <div className="text-sm text-gray-600 mb-4 space-y-2">
                <p>Two 50 mL flasks of YPD medium were inoculated with P. pastoris, each with a different strain (X-33 and KM71) for transformation.</p>
                <p>Two 50 mL flasks of YPD medium were inoculated with Pichia pastoris. Each flask contained a different strain (X-33 and KM71) intended for transformation.</p>
                <p>The pPICZα A and C plasmids, purified on Wednesday, August 20th, were digested using the EcoRI FastDigest enzyme from Thermo Scientific. The reaction mixture was prepared as follows and incubated at 37°C for 20 minutes.</p>
              </div>

          

              <div className="mb-4">
                <h5 className="text-lg font-semibold text-gray-800 p-4 bg-gray-50 border-b">Table 15. Vector Digestion with EcoRI</h5>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-100">
                      <tr>
                        <th className="p-3 text-left font-semibold">Reagents/Plasmid Variant</th>
                        <th className="p-3 text-left font-semibold">A2</th>
                        <th className="p-3 text-left font-semibold">C2</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-t">
                        <td className="p-3">Plasmid (µL)</td>
                        <td className="p-3">7.3</td>
                        <td className="p-3">4.73</td>
                      </tr>
                      <tr className="border-t">
                        <td className="p-3">RNAse (µL)</td>
                        <td className="p-3">0.2</td>
                        <td className="p-3">0.2</td>
                      </tr>
                      <tr className="border-t">
                        <td className="p-3">Buffer (µL)</td>
                        <td className="p-3">2</td>
                        <td className="p-3">2</td>
                      </tr>
                      <tr className="border-t">
                        <td className="p-3">EcoRI enzyme (µL)</td>
                        <td className="p-3">0.2</td>
                        <td className="p-3">0.2</td>
                      </tr>
                      <tr className="border-t">
                        <td className="p-3">H₂O (µL)</td>
                        <td className="p-3">15</td>
                        <td className="p-3">12.8</td>
                      </tr>
                      <tr className="border-t">
                        <td className="p-3">Final Volume</td>
                        <td className="p-3">20</td>
                        <td className="p-3">20</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="mb-4">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-100">
                      <tr>
                        <th className="p-3 text-left font-semibold">Reagent</th>
                        <th className="p-3 text-left font-semibold">Tube for pPICZα A</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-t">
                        <td className="p-3">10X Buffer</td>
                        <td className="p-3">2 uL</td>
                      </tr>
                      <tr className="border-t">
                        <td className="p-3">EcoRI</td>
                        <td className="p-3">0.3uL</td>
                      </tr>
                      <tr className="border-t">
                        <td className="p-3">Plasmid</td>
                        <td className="p-3">7.3 uL a 1 ug/mL</td>
                      </tr>
                      <tr className="border-t">
                        <td className="p-3">Nuclease-Free Water</td>
                        <td className="p-3">10.4 uL</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="mb-4">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-100">
                      <tr>
                        <th className="p-3 text-left font-semibold">Reagent</th>
                        <th className="p-3 text-left font-semibold">Tube for pPICZα C</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-t">
                        <td className="p-3">10X Buffer</td>
                        <td className="p-3">2µL</td>
                      </tr>
                      <tr className="border-t">
                        <td className="p-3">EcoRI</td>
                        <td className="p-3">0.3µL</td>
                      </tr>
                      <tr className="border-t">
                        <td className="p-3">Plasmid</td>
                        <td className="p-3">7.3µL a 1µg/mL</td>
                      </tr>
                      <tr className="border-t">
                        <td className="p-3">Nuclease-Free Water</td>
                        <td className="p-3">10.4uL</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="text-sm text-gray-600 mb-4">
                <p>A 1% agarose gel was prepared and run for 45 minutes at 90 V.</p>
                <p>Two 50 mL flasks of YPD medium were inoculated with P. pastoris, each with a different strain (X-33 and KM71) for transformation.</p>
               
              </div>

              <div className="mb-4">
                <img src={images.figure10} alt="Figure 10" className="w-full max-w-md mx-auto rounded-lg border shadow-sm" />
                <p className="text-xs text-gray-500 mt-2 text-center italic">
                  Figure 10. 1% agarose gel showing the analysis of the pPICZα C plasmid under digested and intact conditions. MPB. 1 kb molecular weight marker; the ~3,600 bp reference band is indicated for size estimation. Lanes 1 and 2 (blank). wells without DNA, serving as negative controls to rule out contamination or carryover. Lane 3. pPICZα C plasmid digested with the EcoRI restriction endonuclease; a main band at the expected size after cleavage (approx. 3.6 kb) is observed, consistent with the ladder. Lane 4. undigested pPICZα C plasmid, which migrates faster than the linear form and shows the characteristic plasmid DNA conformations (supercoiled and, to a lesser extent, open circular).
                </p>
              </div>
            </div>
          </div>

          {/* Tuesday, September 2, 2025 */}
          <div className="border-l-4 border-indigo-200 pl-6 pb-6 relative">
            <div className="absolute -left-2 top-0 w-4 h-4 bg-indigo-500 rounded-full"></div>
            
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="flex justify-between items-start mb-3">
                <h4 className="text-lg font-semibold text-gray-800">OD600 Measurements and X-33 Transformation</h4>
                <span className="text-sm text-indigo-600 font-medium bg-indigo-100 px-3 py-1 rounded-full">
                  Tuesday, September 2, 2025
                </span>
              </div>

              <div className="text-gray-700 mb-3">
                <p>After 16 hours of incubation, the first optical density measurement of P. pastoris was taken. 1:10 dilutions were made for each strain (2700 µL of sterile medium plus 300 µL of culture).</p>
                <p>First measurement results:</p>
              </div>

              <div className="mb-4">
                <h5 className="text-lg font-semibold text-gray-800 p-4 bg-gray-50 border-b">Table 16. First measurement of OD600 of P. pastoris</h5>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-100">
                      <tr>
                        <th className="p-3 text-left font-semibold">Sample</th>
                        <th className="p-3 text-left font-semibold">Measurement</th>
                        <th className="p-3 text-left font-semibold">X10</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-t">
                        <td className="p-3">KM -71</td>
                        <td className="p-3">0.043</td>
                        <td className="p-3">0.43</td>
                      </tr>
                      <tr className="border-t">
                        <td className="p-3">X-33</td>
                        <td className="p-3">0.093</td>
                        <td className="p-3">0.93</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="text-sm text-gray-600 mb-4 space-y-2">
              <p>They were incubated for another hour at 130 rpm and 30°C. The results of the second optical density measurement were as follows:</p>
              </div>

              <div className="mb-4">
                <h5 className="text-lg font-semibold text-gray-800 p-4 bg-gray-50 border-b">Table 17. Second measurement of OD600 of P. pastoris</h5>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-100">
                      <tr>
                        <th className="p-3 text-left font-semibold">Sample</th>
                        <th className="p-3 text-left font-semibold">Measurement</th>
                        <th className="p-3 text-left font-semibold">X10</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-t">
                        <td className="p-3">KM -71</td>
                        <td className="p-3">0.340</td>
                        <td className="p-3">3.40</td>
                      </tr>
                      <tr className="border-t">
                        <td className="p-3">X-33</td>
                        <td className="p-3">0.100</td>
                        <td className="p-3">1.00</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="text-sm text-gray-600 mb-4 space-y-2">

                <p>Because KM-71 had a high optical density in the second measurement, it was decided not to use it for transformation. Only X-33 was used.</p>
                <p>Competent P. pastoris X-33 cells were grown with LiCl according to the previously described protocol.</p>
                <p>These cells were transformed using the EcoRI-digested pPICZα A vector, following the previously described protocol with PEG.</p>
                <p>The plates were inoculated at 7:30 p.m. and incubated at 30°C overnight.</p>
              </div>
            </div>
          </div>

          {/* Wednesday, September 3rd, 2025 */}
          <div className="border-l-4 border-indigo-200 pl-6 pb-6 relative">
            <div className="absolute -left-2 top-0 w-4 h-4 bg-indigo-500 rounded-full"></div>
            
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="flex justify-between items-start mb-3">
                <h4 className="text-lg font-semibold text-gray-800">Final Transformation Success</h4>
                <span className="text-sm text-indigo-600 font-medium bg-indigo-100 px-3 py-1 rounded-full">
                  Wednesday, September 3rd, 2025
                </span>
              </div>

              <p className="text-gray-700 mb-3">The insertion of the empty vector digested by EcoRI in Pichia pastoris X-33 was performed successfully.</p>

              <div className="mb-4">
                <img src={images.figure11} alt="Figure 11" className="w-full max-w-md mx-auto rounded-lg border shadow-sm" />
                <p className="text-xs text-gray-500 mt-2 text-center italic">
                  Figure 11. Posttransformation results in Pichia pastoris. After 24 hours of incubation, colonies are observed for the strain P. pastoris X33, indicating a successful transformation using the pPICZα A vector previously digested with the restriction enzyme EcoRI.
                </p>
              </div>
            </div>
          </div>
          
        </div>
      </div>

      {/* Summary Section */}
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <h3 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
          <span className="w-2 h-8 bg-green-500 rounded-full mr-3"></span>
          Experimental Summary
        </h3>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-green-50 p-4 rounded-lg">
            <h4 className="text-lg font-semibold text-green-800 mb-3">Key Achievements</h4>
            <ul className="text-sm text-green-700 space-y-2">
              <li>• Successful preparation and validation of YPD and LB media</li>
              <li>• Recovery and maintenance of E. coli TOP10 with pPICZα A and C plasmids</li>
              <li>• Successful plasmid extraction and quantification</li>
              <li>• Validation of plasmid integrity through gel electrophoresis</li>
              <li>• Successful enzymatic digestions with EcoRI and XbaI</li>
              <li>• Successful transformation of P. pastoris X-33 and KM71 strains</li>
            </ul>
          </div>

          <div className="bg-blue-50 p-4 rounded-lg">
            <h4 className="text-lg font-semibold text-blue-800 mb-3">Technical Parameters</h4>
            <ul className="text-sm text-blue-700 space-y-2">
              <li>• Incubation temperatures: 30°C (Pichia), 37°C (E. coli)</li>
              <li>• Agitation speeds: 130-150 rpm</li>
              <li>• Gel electrophoresis: 1% agarose, 45 min at 90V</li>
              <li>• Zeocin concentration: 100 µg/mL</li>
              <li>• OD600 measurements: 1:10 dilutions</li>
              <li>• Cryopreservation: LB + 15% glycerol at -70°C</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Protocols Section */}
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <h3 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
          <span className="w-2 h-8 bg-purple-500 rounded-full mr-3"></span>
          Standard Protocols Used
        </h3>

        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-purple-50 p-4 rounded-lg">
            <h4 className="font-semibold text-purple-800 mb-2">Media Preparation</h4>
            <ul className="text-sm text-purple-700 space-y-1">
              <li>• YPD Medium</li>
              <li>• LB Medium</li>
              <li>• TBE Buffer 5X</li>
              <li>• YPDS with Zeocin</li>
            </ul>
          </div>

          <div className="bg-purple-50 p-4 rounded-lg">
            <h4 className="font-semibold text-purple-800 mb-2">Molecular Techniques</h4>
            <ul className="text-sm text-purple-700 space-y-1">
              <li>• Plasmid Minipreps</li>
              <li>• Restriction Digestion</li>
              <li>• Agarose Gel Electrophoresis</li>
              <li>• Spectrophotometry</li>
            </ul>
          </div>

          <div className="bg-purple-50 p-4 rounded-lg">
            <h4 className="font-semibold text-purple-800 mb-2">Transformation</h4>
            <ul className="text-sm text-purple-700 space-y-1">
              <li>• LiCl/PEG Method</li>
              <li>• Competent Cell Preparation</li>
              <li>• Selection with Zeocin</li>
              <li>• Colony Verification</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Experimental Results PDF Viewer */}
      <div className="mt-12 space-y-4">
        <h3 className="text-lg md:text-xl font-semibold text-gray-800">
          Experimental Results and Progress
        </h3>

        <p className="text-gray-700 text-sm">
          Check out our experimental results and progress in the following PDF:
        </p>

        <Card className="border border-gray-200 rounded-2xl overflow-hidden">
          <CardContent className="p-4 bg-gradient-to-b from-gray-50 to-white">
            <div className="w-full h-[80vh] flex justify-center">
              <iframe
                src="https://static.igem.wiki/teams/5575/wlwiki/notebook.pdf"
                title="Experimental Results and Progress"
                className="w-full h-full rounded-xl" />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default NotebookDocumentation;
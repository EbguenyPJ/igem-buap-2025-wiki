import React from 'react';

const EngineeringDocumentation: React.FC = () => {
  return (
    <div className="space-y-8">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-purple-50 to-indigo-50 p-6 rounded-lg border-l-4 border-purple-500">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Engineering Design Cycle</h2>
        <p className="text-lg text-gray-600 mb-4">
          Design → Build → Test → Learn
        </p>
        <p className="text-gray-700 leading-relaxed">
          Our project aims to express human pulmonary surfactant proteins (SP-A, SP-B, and SP-C) in Pichia pastoris, using strains
          X-33 (Mut⁺) and KM71 (Mutˢ) as hosts, with plasmids pPICZαA and pPICZαC serving as cloning and expression vectors.
          Escherichia coli TOP10 was employed for plasmid maintenance and storage. Our objective is to demonstrate the
          feasibility of this system as a platform for the production of key proteins for respiratory therapies.
        </p>
      </div>

      {/* Design Phase */}
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <h3 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
          <span className="w-2 h-8 bg-blue-500 rounded-full mr-3"></span>
          1. Design
        </h3>
        
        <div className="space-y-6">
          <div>
            <p className="text-gray-700 leading-relaxed mb-4">
              The design phase was approached from a modular and standardized perspective, in line with the idea of building widely
              reusable biological parts. Each cassette included the same elements: the AOX1 promoter as an inducible regulator, the
              Saccharomyces cerevisiae α-factor signal for secretion, the optimized coding sequence (CDS) of each protein, the c-Myc
              and 6×His tags for detection and purification, and finally the AOX1 terminator.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-blue-50 p-4 rounded-lg">
              <h4 className="text-lg font-semibold text-blue-800 mb-3">A) SP-A</h4>
              <p className="text-sm text-blue-700 mb-2">
                In the case of SP-A, a collectin protein of oligomeric nature, the design prioritized the preservation of the critical domains for
                oligomerization and carbohydrate binding. The GenBank reference L10123.1 was used, optimizing the sequence for Pichia
                pastoris and correcting a specific error: an extra nucleotide at the junction with the α-factor signal that caused a frameshift.
              </p>
              <p className="text-sm text-blue-600">
                This correction was essential to maintain reading continuity. The final GC content was approximately 40%, suitable for the
                host. Plasmid maps with diagnostic fragments were generated to allow verification of the construct's integrity through
                enzymatic digestions.
              </p>
            </div>

            <div className="bg-green-50 p-4 rounded-lg">
              <h4 className="text-lg font-semibold text-green-800 mb-3">B) SP-B</h4>
              <p className="text-sm text-green-700 mb-2">
                For SP-B, a small but highly hydrophobic protein, the challenge was to mitigate problems of aggregation and undesired
                glycosylation. The original sequence (NM_000542.5) was optimized, eliminating internal restriction sites and avoiding N-X-
                S/T motifs that could be recognized by Pichia glycosylation enzymes.
              </p>
              <p className="text-sm text-green-600">
                Additionally, the use of hydrophobic codons was balanced to improve translation and folding fidelity. Due to its size and
                properties, a TEV protease cleavage site was incorporated before the tags, with the aim of removing them if they interfere in
                subsequent stages of structural analysis.
              </p>
            </div>

            <div className="bg-purple-50 p-4 rounded-lg">
              <h4 className="text-lg font-semibold text-purple-800 mb-3">C) SP-C</h4>
              <p className="text-sm text-purple-700 mb-2">
                In SP-C, an extremely hydrophobic and short transmembrane protein, the preservation of its characteristic α-helix was
                prioritized. A frameshift detected near the XbaI site was corrected by substituting a synonymous alternative codon.
              </p>
              <p className="text-sm text-purple-600">
                The resulting CDS was optimized with a CAI of 0.81 and a GC content of 40.1%, ensuring both translation efficiency and structural
                compatibility.
              </p>
            </div>
          </div>

          <div className="bg-gray-50 p-4 rounded-lg">
            <h4 className="text-lg font-semibold text-gray-800 mb-3">Design Standards and Compatibility</h4>
            <p className="text-sm text-gray-700 mb-4">
              In all three designs, the absence of premature stop codons before the terminal tags was verified, ensuring that translation
              was completed up to the C-terminal region. Furthermore, compatibility with iGEM standards RFC1000 (Type IIS) and RFC10 was ensured, 
              guaranteeing that the parts could be reused in future contexts. Finally, genomic linearization was planned with the enzymes 
              EcoRI and XbaI, selected to avoid disrupting the expression cassette.
            </p>
          </div>
        </div>
      </div>

      {/* Build Phase */}
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <h3 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
          <span className="w-2 h-8 bg-green-500 rounded-full mr-3"></span>
          2. Build
        </h3>
        
        <div className="space-y-6">
          <div>
            <p className="text-gray-700 leading-relaxed mb-4">
              The experimental work on the construction and preparation of materials began on Tuesday, August 5, 2025, with the
              preparation and setup of media and cultures. On that date, liquid and solid YPD media for P. pastoris were prepared with
              the composition recorded in the logbook:
            </p>
          </div>

          <div className="bg-gray-50 p-4 rounded-lg">
            <h4 className="text-lg font-semibold text-gray-800 mb-3">YPD Medium Composition (per liter)</h4>
            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div>
                <p><strong>Yeast extract:</strong> 10 g</p>
                <p><strong>Peptone:</strong> 20 g</p>
                <p><strong>Dextrose:</strong> 20 g</p>
                <p><strong>Bacteriological agar:</strong> 15 g (for plates)</p>
              </div>
              <div>
                <p><strong>pPICZaB tube:</strong> 1 mL of LB + 300 µL/mL of zeocin</p>
                <p><strong>Plates volume:</strong> 20–25 mL uniform volumes</p>
                <p><strong>Incubation:</strong> 30 °C for 16 h</p>
                <p><strong>Verification:</strong> Gram staining for morphology</p>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Plasmid Recovery and Validation</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              On Wednesday, August 6, E. coli TOP10 cultures carrying plasmids pPICZαA and pPICZαC were recovered. For this purpose:
              150 mL of LB medium was prepared, LB plates with zeocin (100 µg/mL) were prepared, tubes with TOP10 cultures were inoculated 
              and incubated at 37 °C and 150 rpm to confirm vector preservation.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              On the following day (August 7), evidence of growth under selection was obtained and, using the appropriate colonies,
              initial plasmid minipreps were made with the EZ-10 Spin Column DNA Minipreps kit (BS413). The first extractions were
              performed with 1.5 mL of inoculum and resulted in tubes with plasmid DNA (50 µL each) that were suspended in nuclease-
              free water. In addition, inocula were cryopreserved in LB + 15% glycerol, stored at −70 °C to ensure material availability.
            </p>
          </div>

          {/* Plasmid Quantification Table */}
          <div className="bg-white border rounded-lg overflow-hidden">
            <h4 className="text-lg font-semibold text-gray-800 p-4 bg-gray-50 border-b">Plasmid Quantification Results</h4>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="p-3 text-left font-semibold">Date</th>
                    <th className="p-3 text-left font-semibold">Sample</th>
                    <th className="p-3 text-left font-semibold">Concentration (ng/µL)</th>
                    <th className="p-3 text-left font-semibold">A260/280</th>
                    <th className="p-3 text-left font-semibold">A260/230</th>
                    <th className="p-3 text-left font-semibold">Notes</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t">
                    <td className="p-3">Aug 12</td>
                    <td className="p-3">pPICZαA</td>
                    <td className="p-3">≈ 112</td>
                    <td className="p-3">≈ 2.03</td>
                    <td className="p-3">≈ 2.06</td>
                    <td className="p-3">First set</td>
                  </tr>
                  <tr className="border-t bg-gray-50">
                    <td className="p-3">Aug 12</td>
                    <td className="p-3">pPICZαC</td>
                    <td className="p-3">≈ 146</td>
                    <td className="p-3">≈ 2.03</td>
                    <td className="p-3">≈ 1.99</td>
                    <td className="p-3">First set</td>
                  </tr>
                  <tr className="border-t">
                    <td className="p-3">Aug 20/25</td>
                    <td className="p-3">pPICZαA tube 1</td>
                    <td className="p-3">≈ 137</td>
                    <td className="p-3">–</td>
                    <td className="p-3">–</td>
                    <td className="p-3">Additional prep</td>
                  </tr>
                  <tr className="border-t bg-gray-50">
                    <td className="p-3">Aug 20/25</td>
                    <td className="p-3">pPICZαA tube 2</td>
                    <td className="p-3">≈ 306</td>
                    <td className="p-3">–</td>
                    <td className="p-3">–</td>
                    <td className="p-3">Additional prep</td>
                  </tr>
                  <tr className="border-t">
                    <td className="p-3">Aug 20/25</td>
                    <td className="p-3">pPICZαC tube 1</td>
                    <td className="p-3">≈ 197</td>
                    <td className="p-3">–</td>
                    <td className="p-3">–</td>
                    <td className="p-3">Additional prep</td>
                  </tr>
                  <tr className="border-t bg-gray-50">
                    <td className="p-3">Aug 20/25</td>
                    <td className="p-3">pPICZαC tube 2</td>
                    <td className="p-3">≈ 85.3</td>
                    <td className="p-3">–</td>
                    <td className="p-3">–</td>
                    <td className="p-3">Additional prep</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Transformation Process</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              In parallel, the solutions necessary for the chemical transformation of P. pastoris were prepared: LiCl for the preparation of competent cells,
              40% PEG (PEG-3350 dissolved according to the formula recorded in the logbook), YPD media with 100 µg/mL zeocin for yeast selection.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              Subsequent increases were also recorded in the logbook. Competent cells were prepared from these cultures using the LiCl/PEG
              protocol, and transformations were performed using XbaI-linearized DNA. In the first round of transformations (August 27–28), 
              successful integration of the XbaI-digested empty vector was achieved in both strains (KM71 and X-33), as documented in the plates and images recorded.
            </p>
          </div>

          {/* Optical Density Table */}
          <div className="bg-white border rounded-lg overflow-hidden">
            <h4 className="text-lg font-semibold text-gray-800 p-4 bg-gray-50 border-b">Optical Density (OD600) Measurements on August 27</h4>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="p-3 text-left font-semibold">Strain</th>
                    <th className="p-3 text-left font-semibold">Reading (diluted 1:10)</th>
                    <th className="p-3 text-left font-semibold">Corrected (×10)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t">
                    <td className="p-3">X-33</td>
                    <td className="p-3">≈ 0.044</td>
                    <td className="p-3">≈ 0.44</td>
                  </tr>
                  <tr className="border-t bg-gray-50">
                    <td className="p-3">KM71</td>
                    <td className="p-3">≈ 0.018</td>
                    <td className="p-3">≈ 0.18</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-yellow-50 p-4 rounded-lg">
            <h4 className="text-lg font-semibold text-yellow-800 mb-2">Important Note</h4>
            <p className="text-sm text-yellow-700">
              It is important to emphasize that, according to the design instructions, the transformations performed up to September 3
              corresponded to empty vectors (pPICZαA/pPICZαC linearized), that is, without the synthetic CDS of SP-A, SP-B, or SP-C. The CDS
              requested from the supplier have already been ordered, and once they arrive and are inserted, the same flow of linearization and
              transformation described above will be followed, taking advantage of the same infrastructure that was already successfully tested.
            </p>
          </div>
        </div>
      </div>

      {/* Test Phase */}
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <h3 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
          <span className="w-2 h-8 bg-orange-500 rounded-full mr-3"></span>
          3. Test
        </h3>
        
        <div className="space-y-6">
          <div>
            <p className="text-gray-700 leading-relaxed mb-4">
              In our project, the testing phase is focused on the structural and biochemical verification of the expressed proteins. Starting
              with the final constructs containing the synthesized CDSs, the induction, purification, and characterization phases will be
              initiated, maintaining an emphasis on structural and biochemical techniques, which include:
            </p>
            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <ul className="list-disc list-inside text-gray-600 space-y-1">
                <li>Native electrophoresis</li>
                <li>SDS-PAGE under reducing and non-reducing conditions</li>
                <li>Western blot</li>
                <li>Mass spectrometry</li>
              </ul>
              <ul className="list-disc list-inside text-gray-600 space-y-1">
                <li>Ni-NTA purification</li>
                <li>Size exclusion chromatography (SEC)</li>
              </ul>
            </div>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Experimental Protocol</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              Each clone obtained will be initially cultured in BMGY to achieve an adequate optical density and subsequently induced in
              BMMY with 0.5–1% v/v methanol, with periodic additions every 24 hours. Sampling will be carried out at regular intervals: 24h,
              48h, 72h, 96h, and up to 120 h in KM71. Temperature and oxygenation will be adjusted according to the profile of each protein.
            </p>
          </div>

          {/* Protein Analysis Strategy Table */}
          <div className="bg-white border rounded-lg overflow-hidden">
            <h4 className="text-lg font-semibold text-gray-800 p-4 bg-gray-50 border-b">Expected localization, recovery, purification, and analysis strategies for each protein</h4>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="p-3 text-left font-semibold">Protein</th>
                    <th className="p-3 text-left font-semibold">Expected localization</th>
                    <th className="p-3 text-left font-semibold">Recovery conditions</th>
                    <th className="p-3 text-left font-semibold">Purification steps</th>
                    <th className="p-3 text-left font-semibold">Structural/biochemical analysis</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t">
                    <td className="p-3 font-semibold">SP-A</td>
                    <td className="p-3">Mainly in the supernatant</td>
                    <td className="p-3">Not applicable (secreted)</td>
                    <td className="p-3">
                      <div className="space-y-1">
                        <p>1. Ni-NTA resins under native conditions, elution with increasing imidazole concentrations</p>
                        <p>2. SEC to discriminate monomers, trimers, and oligomers</p>
                      </div>
                    </td>
                    <td className="p-3">
                      <div className="space-y-1">
                        <p>• SDS-PAGE (reducing and non-reducing)</p>
                        <p>• Native electrophoresis (oligomerization)</p>
                        <p>• Western blot (anti-c-Myc, anti-His)</p>
                        <p>• Mass spectrometry (sequence verification, unexpected modifications)</p>
                      </div>
                    </td>
                  </tr>
                  <tr className="border-t bg-gray-50">
                    <td className="p-3 font-semibold">SP-B</td>
                    <td className="p-3">Likely in the cell pellet</td>
                    <td className="p-3">Denaturing conditions: 8 M urea or 6 M guanidine, followed by controlled refolding</td>
                    <td className="p-3">
                      <div className="space-y-1">
                        <p>1. Ni-NTA purification</p>
                        <p>2. SEC for homogenization</p>
                      </div>
                    </td>
                    <td className="p-3">
                      <div className="space-y-1">
                        <p>• SDS-PAGE (reducing and non-reducing, disulfide bond evaluation)</p>
                        <p>• Western blot (identity confirmation)</p>
                        <p>• Mass spectrometry (integrity validation)</p>
                      </div>
                    </td>
                  </tr>
                  <tr className="border-t">
                    <td className="p-3 font-semibold">SP-C</td>
                    <td className="p-3">Intracellular or membrane-associated</td>
                    <td className="p-3">Mild detergents or denaturing conditions, followed by gradual renaturation</td>
                    <td className="p-3">
                      <div className="space-y-1">
                        <p>1. Ni-NTA purification</p>
                        <p>2. SEC to separate aggregates from homogeneous fractions</p>
                      </div>
                    </td>
                    <td className="p-3">
                      <div className="space-y-1">
                        <p>• Native electrophoresis</p>
                        <p>• SDS-PAGE (reducing and non-reducing)</p>
                        <p>• Western blot (band identity)</p>
                        <p>• Mass spectrometry (sequence confirmation, stability assessment)</p>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-blue-50 p-4 rounded-lg">
            <h4 className="text-lg font-semibold text-blue-800 mb-2">Data Documentation</h4>
            <p className="text-sm text-blue-700">
              In all cases, quantification will be performed using colorimetric assays (Bradford or BCA), normalized to cell density. The data
              generated will be documented in open repositories with raw gel images, chromatograms, and spectrometry results, ensuring
              traceability and reproducibility.
            </p>
          </div>
        </div>
      </div>

      {/* Learn Phase */}
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <h3 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
          <span className="w-2 h-8 bg-red-500 rounded-full mr-3"></span>
          4. Learn
        </h3>
        
        <div className="space-y-6">
          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Design Level Learning</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              First, a critical learning curve was consolidated at the design level: subtle errors in the coding sequences or at the junctions
              with the α-factor signal can compromise the entire process. In SP-A (for example), the inadvertent insertion of an extra nucleotide 
              at the junction generated a frameshift that would have abolished expression; in SP-C, a frameshift near the XbaI site was resolved 
              by substituting it with a codon synonymous with isoleucine.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              In SP-B, it was necessary to: eliminate internal restriction sites, avoid unwanted glycosylation motifs (N-X-S/T), and balance the use 
              of hydrophobic codons to facilitate more faithful folding. These corrections not only ensured read continuity and the absence of premature 
              stop codons before the C-terminal tags, but also guaranteed compatibility with the iGEM RFC1000 (Type IIS) and RFC10 standards, giving 
              the parts the modular and reusable nature required by synthetic biology.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Practical Experience Learning</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              Secondly, practical experience demonstrated the importance of preparing and validating plasmids with several minipreps
              and digestions before investing in yeast transformations, as DNA quality control (with RNase when necessary) and reliable
              quantification allowed for optimization of subsequent steps. Furthermore, the variability observed between preparations
              (different A260 concentrations in different tubes) underscores the usefulness of generating biological replicates and
              cryopreserved colony backups.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              On the other hand, the successful transformations of P. pastoris (empty vectors with both XbaI and EcoRI at different times)
              constitute an operational proof of concept that validates the workflow: preparation of competent cells with LiCl/PEG, plasmid linearization,
              linear DNA purification, and Zeocin selection.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Transformation Efficiency</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              Experience has shown that the efficiency of the chemical method is limited but sufficient to generate control clones;
              therefore, we recommend prioritizing electroporation in future rounds to increase yield and diversity of integrations. These
              recommendations are derived from the comparison between the expected yields in the design and the observed practical
              efficiency.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              Furthermore, the decision not to continue with KM71 during the second transformation (due to elevated OD600 readings in
              one of the measurements) illustrates the need to strictly control the growth phase and physiological condition of the cells
              before making them competent; that is, the quality of the inoculum directly impacts transformation efficiency and
              experimental reproducibility.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Future Iterations Plan</h4>
            <p className="text-gray-700 leading-relaxed mb-4">For subsequent iterations, the learning plan includes:</p>
            <ul className="list-disc list-inside text-gray-600 space-y-1 mb-4">
              <li>Introducing the synthesized CDSs into the validated backbones</li>
              <li>Repeating linearization and transformation using the pre-set conditions</li>
              <li>Applying electroporation as an alternative method</li>
              <li>Beginning the induction/purification/characterization pipeline focused on structural techniques</li>
            </ul>
            <p className="text-gray-700 leading-relaxed">
              In addition, all experimental material (gels, Nanodrop readings, chromatograms, and MS results) will be registered in open
              repositories to meet iGEM criteria for reproducibility and traceability.
            </p>
          </div>

          {/* Techniques Table */}
          <div className="bg-white border rounded-lg overflow-hidden">
            <h4 className="text-lg font-semibold text-gray-800 p-4 bg-gray-50 border-b">Characterization Techniques</h4>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="p-3 text-left font-semibold">Technique</th>
                    <th className="p-3 text-left font-semibold">Purpose</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t">
                    <td className="p-3 font-semibold">SDS-PAGE</td>
                    <td className="p-3">Assess protein size and purity</td>
                  </tr>
                  <tr className="border-t bg-gray-50">
                    <td className="p-3 font-semibold">Native-PAGE</td>
                    <td className="p-3">Evaluate oligomerization and native structure</td>
                  </tr>
                  <tr className="border-t">
                    <td className="p-3 font-semibold">Western blot</td>
                    <td className="p-3">Confirm protein identity using specific antibodies</td>
                  </tr>
                  <tr className="border-t bg-gray-50">
                    <td className="p-3 font-semibold">Ni-NTA</td>
                    <td className="p-3">Purification based on His-tag affinity</td>
                  </tr>
                  <tr className="border-t">
                    <td className="p-3 font-semibold">SEC</td>
                    <td className="p-3">Separate monomers, oligomers, and aggregates</td>
                  </tr>
                  <tr className="border-t bg-gray-50">
                    <td className="p-3 font-semibold">Mass spectrometry</td>
                    <td className="p-3">Verify sequence and detect modifications</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-gray-50 p-4 rounded-lg">
            <h4 className="text-lg font-semibold text-gray-800 mb-3">Logbook Documentation</h4>
            <p className="text-sm text-gray-700 mb-2">The logbook contains:</p>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
              <li>Images of E. coli TOP10 plates and colonies with pPICZαA/C</li>
              <li>Agarose gels with whole and digested plasmids (1% agarose, 45 min at 90 V)</li>
              <li>Records of A260 concentrations and A260/280 and A260/230 ratios for each preparation</li>
              <li>Media protocols and recipes (YPD and LB)</li>
              <li>Mixing tables for rapid digestions (EcoRI, XbaI)</li>
              <li>Conditions used to prepare LiCl and PEG</li>
              <li>Photos of selection plates after transformations in P. pastoris</li>
              <li>(All dated between August 5 and September 3, 2025)</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EngineeringDocumentation;

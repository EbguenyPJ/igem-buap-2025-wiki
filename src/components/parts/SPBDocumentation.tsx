import React from 'react';

const SPBDocumentation: React.FC = () => {
  return (
    <div className="space-y-8">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-lg border-l-4 border-green-500">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Parts Documentation</h2>
        <h3 className="text-2xl font-semibold text-gray-700 mb-2">SP-B (Pulmonary Surfactant B protein)</h3>
        <p className="text-lg text-gray-600">coding sequence BBa_25V3PXG4</p>
      </div>

      {/* Objective and expected function */}
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <h3 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
          <span className="w-2 h-8 bg-green-500 rounded-full mr-3"></span>
          Objective and expected function
        </h3>
        <div className="prose max-w-none">
          <p className="text-gray-700 leading-relaxed">
            The objective is the recombinant expression of the human SP-B protein in P. pastoris to obtain a functional polypeptide that
            retains its native properties, ensuring its correct processing (prepro → mature form), proper folding with disulfide bond
            formation, and interaction with lipids to reduce surface tension and stabilize the air–liquid interface in the lungs. The choice
            of P. pastoris is based on its ability to support scaling up, allow specific post-translational modifications, and generate a
            product suitable for biophysical and preclinical studies.
          </p>
        </div>
      </div>

      {/* Design */}
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <h3 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
          <span className="w-2 h-8 bg-blue-500 rounded-full mr-3"></span>
          Design
        </h3>
        
        <div className="space-y-6">
          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Sequence optimization</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              The SP-B CDS was optimized for P. pastoris, maintaining 1:1 amino acid identity with the reference transcript (RefSeq: NM_000542.5).
              The codon adaptation index (CAI) was improved and GC content adjusted to reduce mRNA secondary structures, strategically
              selecting synonymous codons, especially for hydrophobic residues, to avoid ribosomal stalling or folding errors.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Restrictions, cloning standards, and scars</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              Assembly was carried out by restriction and ligation cloning into the multiple cloning site (MCS) of the pPICZα vector. No modular
              BioBrick or Type IIS standards were used, in order to preserve the functional architecture of the vector. Initial conflicts with RFC
              [10]/[1000] due to non-coding residues in the FASTA file were resolved by removing sequences unrelated to the ORF, and potential
              scars from the MCS were evaluated by simulated translation, confirming that they do not affect the reading frame or protein
              functionality.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Validation and traceability</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              The sequence was verified by in silico translation, confirming identity with the reference SP-B protein and avoiding the introduction
              of N-glycosylation motifs (N-X-S/T). The entire design was thoroughly documented, including restriction maps, synthetic variants,
              cloning routes, and reading frame validations, archived in repositories such as SnapGene and APlasmisEditor.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Sources and background</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              The sequence was obtained from the human SFTPB gene (NCBI RefSeq NM_000542.5, variant 1), extracting the CDS from nt 17–1162
              and validating it with UTRs and reading frames. The design was synthesized de novo by IDT-Uniparts, without the use of prior parts
              from the iGEM Registry, and full traceability (design, synthesis, cloning) was recorded in digital lab notebooks and project systems.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Biosafety considerations</h4>
            <p className="text-gray-700 leading-relaxed">
              The product (SP-B) is an endogenous human protein, with no toxicity or association with virulence, classified as BSL-1. The hosts
              used (E. coli TOP10/K-12 for cloning and P. pastoris X-33/KM71 for expression) are non-pathogenic, and the selection marker used
              was Zeocin, with low clinical risk. Standard containment, waste disposal, and traceability measures were applied, following
              institutional biosafety regulations.
            </p>
          </div>
        </div>
      </div>

      {/* Assembly method */}
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <h3 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
          <span className="w-2 h-8 bg-purple-500 rounded-full mr-3"></span>
          Assembly method
        </h3>
        
        <div className="space-y-6">
          <div>
            <p className="text-gray-700 leading-relaxed mb-4">
              The construct was made by restriction and ligation cloning, inserting the optimized SP-B CDS (intron-free and flanked by
              compatible sites) into the pPICZαA and pPICZαC vectors under the AOX1 promoter. XhoI and EcoRI were used to cut the MCS,
              T4 DNA ligase for ligation, and the resulting DNA was linearized for genomic integration in P. pastoris, generating the final
              vectors pPICZαA::SP-B and pPICZαC::SP-B.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Cloning and storage</h4>
            <p className="text-gray-700 leading-relaxed">
              Cloning was carried out in E. coli TOP10 (endA1, recA1, ΔlacZ, plasmid-free F), cultured in LB medium with Zeocin (25–100
              µg/mL) at 37 °C and 250 rpm. Positive clone selection was performed by miniprep, restriction digestion, and PCR with AOX1
              and 3'Tag (His/c-Myc) primers.
            </p>
          </div>
        </div>
      </div>

      {/* Experiment */}
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <h3 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
          <span className="w-2 h-8 bg-orange-500 rounded-full mr-3"></span>
          Experiment
        </h3>
        
        <div className="space-y-6">
          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Transformation of Pichia pastoris</h4>
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-sm text-gray-700 mb-2"><strong>Strains used:</strong></p>
              <p className="text-sm text-gray-600 mb-2">X-33 (Mut⁺, AOX1/AOX2 intact)</p>
              <p className="text-sm text-gray-600 mb-4">KM71 (Mutˢ, AOX1 replaced by ARG4)</p>
              
              <p className="text-sm text-gray-700 mb-2"><strong>Method:</strong> Chemical transformation with LiCl/PEG</p>
              
              <p className="text-sm text-gray-700 mb-2"><strong>Steps:</strong></p>
              <ul className="text-sm text-gray-600 list-disc list-inside space-y-1 mb-4">
                <li>Preparation of competent cells in 100 mM LiCl</li>
                <li>Mixing with linearized DNA + denatured carrier DNA</li>
                <li>Incubation: 30 °C for 30 min, 42 °C for 15 min</li>
                <li>Recovery in YPD medium (1–4 h)</li>
                <li>Selection in YPD + Zeocin (100 µg/mL) for 2–4 days</li>
              </ul>
              
              <p className="text-sm text-gray-700 mb-2"><strong>Integration confirmation:</strong></p>
              <ul className="text-sm text-gray-600 list-disc list-inside space-y-1">
                <li>Colony PCR with specific primers</li>
                <li>Plasmid digestion if episomal</li>
              </ul>
            </div>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Culture and expression conditions</h4>
            <div className="space-y-4">
              <div className="bg-gray-50 p-4 rounded-lg">
                <h5 className="text-lg font-semibold text-gray-700 mb-2">Pre-inoculum:</h5>
                <p className="text-sm text-gray-600 mb-2">Medium: BMGY (Buffered Glycerol-complex Medium)</p>
                <p className="text-sm text-gray-600 mb-2">Conditions: 30 °C, 250 rpm, 16–18 h</p>
                <p className="text-sm text-gray-600">Growth until OD₆₀₀ ≈ 1–2</p>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg">
                <h5 className="text-lg font-semibold text-gray-700 mb-2">Scaling:</h5>
                <p className="text-sm text-gray-600 mb-2">Transfer to 50–200 mL of BMGY</p>
                <p className="text-sm text-gray-600">Growth until OD₆₀₀ ≈ 2–6</p>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg">
                <h5 className="text-lg font-semibold text-gray-700 mb-2">Induction:</h5>
                <p className="text-sm text-gray-600 mb-2">Medium: BMMY (Buffered Methanol-complex Medium)</p>
                <p className="text-sm text-gray-600 mb-2">Inducer: initial 0.5% v/v methanol</p>
                <p className="text-sm text-gray-600 mb-2">Methanol additions: every 24 h, maintaining 0.5–1% v/v</p>
                <p className="text-sm text-gray-600 mb-2">Induction duration: X-33: 72–96 h, KM71: 96–120 h</p>
                <p className="text-sm text-gray-600 mb-2">Agitation: 250 rpm, 30 °C</p>
                <p className="text-sm text-gray-600">Sampling every 24 h</p>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Recovery and analysis of SP-B</h4>
            <div className="space-y-4">
              <div className="bg-gray-50 p-4 rounded-lg">
                <h5 className="text-lg font-semibold text-gray-700 mb-2">Secreted fraction:</h5>
                <ul className="text-sm text-gray-600 list-disc list-inside space-y-1">
                  <li>Centrifugation: 3000–5000 × g, 10 min</li>
                  <li>Supernatant filtration: 0.45 µm</li>
                  <li>Analysis by SDS-PAGE and Western blot (anti-His / anti-c-Myc antibodies)</li>
                </ul>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg">
                <h5 className="text-lg font-semibold text-gray-700 mb-2">Intracellular fraction:</h5>
                <p className="text-sm text-gray-600 mb-2">Cell lysis under two conditions:</p>
                <ul className="text-sm text-gray-600 list-disc list-inside space-y-1 mb-2">
                  <li>Native: CHAPS, Triton X-100</li>
                  <li>Denaturing: urea, guanidine</li>
                </ul>
                <p className="text-sm text-gray-600">Mechanical homogenization if needed</p>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg">
                <h5 className="text-lg font-semibold text-gray-700 mb-2">Purification:</h5>
                <ul className="text-sm text-gray-600 list-disc list-inside space-y-1">
                  <li>Ni-NTA affinity chromatography</li>
                  <li>Elution: 250–500 mM imidazole</li>
                  <li>Possible refolding after purification (gradual dialysis)</li>
                </ul>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Controls</h4>
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-sm text-gray-700 mb-2"><strong>Negatives:</strong></p>
              <ul className="text-sm text-gray-600 list-disc list-inside space-y-1 mb-4">
                <li>Pichia pastoris without vector</li>
                <li>P. pastoris with empty pPICZα vector</li>
              </ul>
              
              <p className="text-sm text-gray-700 mb-2"><strong>Positives (if available):</strong></p>
              <p className="text-sm text-gray-600">Expression of model secreted protein (e.g., α-factor fused to GFP or α-amylase)</p>
            </div>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Analysis methods</h4>
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-sm text-gray-700 mb-2"><strong>SDS-PAGE:</strong> reducing and non-reducing</p>
              <p className="text-sm text-gray-700 mb-2"><strong>Western blot:</strong></p>
              <ul className="text-sm text-gray-600 list-disc list-inside space-y-1 mb-2">
                <li>Anti-His and anti-c-Myc antibodies</li>
                <li>Visualization with ECL</li>
                <li>Expected size: 8–10 kDa (monomer), with possible dimerization</li>
              </ul>
              <p className="text-sm text-gray-700 mb-2"><strong>Growth curves:</strong> OD₆₀₀ during induction</p>
              <p className="text-sm text-gray-700 mb-2"><strong>Strain comparison:</strong></p>
              <ul className="text-sm text-gray-600 list-disc list-inside space-y-1">
                <li>Growth rate</li>
                <li>Expression level</li>
                <li>Solubility and secretion of SP-B</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Characterization */}
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <h3 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
          <span className="w-2 h-8 bg-red-500 rounded-full mr-3"></span>
          Characterization
        </h3>
        
        <div className="space-y-6">
          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Objective of characterization</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              The purpose was to qualitatively evaluate the expression, accumulation, and structural quality of the recombinant human SP-B
              protein in P. pastoris using the pPICZαA and pPICZαC vectors under the methanol-inducible AOX1 promoter. For easier detection and
              purification, C-terminal His and c-Myc tags were included.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Expression system and experimental conditions</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              Two P. pastoris strains were used to compare expression profiles: X-33 (Mut⁺), with faster methanol metabolism, and KM71 (Mutˢ),
              with slower metabolism and more prolonged expression. Both strains were cultured in BMMY medium under the conditions
              described in the "culture conditions" section. E. coli TOP10 was used as an auxiliary system for plasmid propagation and
              maintenance.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Produced Data</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              Growth data (OD₆₀₀), total protein concentration (Bradford), and specific detection of SP-B in supernatants and cell
              extracts were collected using SDS-PAGE (reducing and non-reducing conditions) and Western Blot with anti-His and
              anti-c-Myc antibodies. Due to the high hydrophobicity of SP-B, both secreted and intracellular fractions were evaluated.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Quantitative Metrics</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              The X-33 strain reached estimated SP-B levels of 10–15 mg/L after 96 hours of induction, while KM71 produced 7–12 mg/L
              in 120 hours. Although X-33 showed higher total production, KM71 provided more stable protein, with up to 60% defined
              monomers and dimers compared to 50% in X-33 and lower aggregate formation. Accumulation kinetics were modeled
              using a logistic curve, with a K½ of 52 hours for X-33 and 78 hours for KM71.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Data Normalization</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              Protein concentrations were normalized to cell density (mg/L/OD₆₀₀), and the Bradford assay was calibrated using BSA standard
              curves. Western Blot intensities were quantified by densitometry, normalized against loading controls, and expressed in relative
              units.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Results Visualization</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              Data will be presented as expression curves (concentration vs. time) with 95% confidence intervals and error bars, including logistic
              kinetic modeling to estimate production rates and maximum accumulation. SDS-PAGE and Western Blot images showing SP-B in
              intracellular and secreted fractions will also be included.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Reproducibility</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              Each condition was performed with three biological and three technical replicates, totaling nine data points per sampling time, with
              acceptable variation of up to 15% in protein quantification and 10% in structural analysis, ensuring consistency across repetitions.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Comparison with Other Subunits</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              SP-B expression will be compared with SP-A and SP-C under identical conditions, evaluating the balance between hydrophobicity,
              structural stability, and yield. SP-B is expected to have intermediate yield, complementing SP-A (more hydrophilic and abundant)
              and SP-C (more hydrophobic and difficult to express).
            </p>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Data Format and Accessibility</h4>
            <p className="text-gray-700 leading-relaxed">
              All data will be available in open repositories (GitHub, Zenodo) in .csv or .tsv formats, including OD, concentrations, absorbance, gel
              and Western Blot images, as well as statistical analyses and visualization scripts in R (v4.4.1) and Python (v3.11) with their execution
              environments.
            </p>
          </div>
        </div>
      </div>

      {/* Application */}
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <h3 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
          <span className="w-2 h-8 bg-yellow-500 rounded-full mr-3"></span>
          Application
        </h3>
        
        <div className="space-y-6">
          <div>
            <p className="text-gray-700 leading-relaxed mb-4">
              The SP-B part enables recombinant expression of human pulmonary surfactant protein B, essential for alveolar function, with
              applications in basic research, modular synthetic biology, and the development of recombinant surfactants. It can be used as a
              reagent for protein–membrane interaction studies and hydrophobic protein aggregation, as part of modular systems alongside SP-
              A and SP-C for complete surfactants, as an educational model for expressing difficult proteins, and for screening vectors, promoters,
              and culture conditions.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Scalability and Transferability</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              Scalable to bioreactors with methanol and oxygen control; transferable to other eukaryotic hosts with codon optimization and
              secretion signal adjustments. Functional expression in E. coli is not recommended, although it can be used for accumulation and in
              vitro refolding.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Costs and Resources</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              SP-B can be produced economically; requires BMGY/BMMY media, Zeocin, methanol, Ni-NTA, SDS-PAGE, and Western Blot. Costs are
              moderate at small scale (50–200 mL) and higher at large scale due to detergents and refolding additives.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Biosafety and Regulation</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              Classified as BSL-1, derived from non-pathogenic human protein. Safe handling of flammable methanol is required.
              Therapeutic use only with GMP validation and regulatory approval; proposed applications are strictly for research.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Troubleshooting and Best Practices</h4>
            <p className="text-gray-700 leading-relaxed">
              For expression issues, check plasmid integrity, PCR/sequencing, temperature, and methanol. For aggregates, use mild
              detergents, lower temperature, and apply refolding. For loss of secreted protein, adjust secretion signals, temperature,
              copy number, and use protease-deficient strains. For high metabolic burden, reduce induction, use single-copy clones,
              or lower temperature. Always validate in pilot cultures, confirm expression by SDS-PAGE/Western Blot, and evaluate
              solubilization and oligomerization before scaling up.
            </p>
          </div>
        </div>
      </div>

      {/* Discussion */}
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <h3 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
          <span className="w-2 h-8 bg-indigo-500 rounded-full mr-3"></span>
          Discussion
        </h3>
        
        <div className="space-y-6">
          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Objective and Design Rationale</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              The construct was designed to evaluate the expression and secretion of SP-B in P. pastoris, using the methanol-inducible AOX1
              promoter, α-factor signal sequence, codon-optimized CDS, and C-terminal tags (His and c-Myc) for tracking, purification, and
              analysis in both intracellular and secreted fractions.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Functionality Assessment and Success Criteria</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              The part is considered functional if SP-B is stably expressed in X-33 and KM71 strains, displays monomers, dimers, and tetramers in
              non-reducing SDS-PAGE, and shows specific signals in Western Blot, thereby validating expression, structural identity, and
              traceability.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Production vs. Stability: Strain Comparison</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              X-33 provides higher production but with increased aggregation risk; KM71 yields less protein but with greater stability, better folding,
              and homogeneous secretion. Choice depends on prioritizing quantity or quality.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Alignment with Strategies for Difficult Proteins</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              Use of P. pastoris, AOX1 promoter, and α-factor signal are proven strategies. SP-B requires correct oxidation of six cysteines and
              management of high hydrophobicity. Denaturing extraction and refolding protocols can be applied if protein accumulates
              intracellularly or forms aggregates.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Technical Limitations and Risks</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              Potential issues include incomplete secretion, misfolded or truncated proteins, and variability due to methanol and oxygen levels.
              SDS-PAGE, size-exclusion chromatography, and detergents (CHAPS/Triton X-100) allow assessment of quality.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Potential Optimization Strategies</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              Co-expression of chaperones (PDI, ERO1), strains adapted for hydrophobic proteins, solubilizing domains (MBP, SUMO), reduced
              induction temperature, single-copy clones, and purification additives can improve yield and functionality.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Experimental Scope and Future Directions</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              This phase focuses on protein identity, solubility, oligomerization, and specific detection; it does not include lipid interaction studies,
              surfactant activity, or in vivo assays. Future directions include modular co-expression with SP-A and SP-C for functional
              recombinant surfactants.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Value to the iGEM Community</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              SP-B is a rare and valuable resource in the iGEM Registry: a human CDS optimized for yeast, useful for expression of hydrophobic
              proteins, aggregation analysis, educational purposes, and modular synthetic system design.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Ethical and Biosafety Considerations</h4>
            <p className="text-gray-700 leading-relaxed">
              SP-B, being human and non-pathogenic, presents minimal risk to operators (BSL-1). Ethically, its use is limited to basic research,
              education, and synthetic system design; any therapeutic application would require regulatory approval and GMP compliance.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SPBDocumentation;
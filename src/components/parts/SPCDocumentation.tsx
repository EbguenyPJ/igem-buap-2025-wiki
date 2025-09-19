import React from 'react';

const SPCDocumentation: React.FC = () => {
  return (
    <div className="space-y-8">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg border-l-4 border-purple-500">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Parts Documentation</h2>
        <h3 className="text-2xl font-semibold text-gray-700 mb-2">SP-C (pulmonary surfactant C protein) coding sequence</h3>
        <p className="text-lg text-gray-600">BBa_259K8CUB</p>
      </div>

      {/* Objective Section */}
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <h3 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
          <span className="w-2 h-8 bg-purple-500 rounded-full mr-3"></span>
          Objective and Expected Function
        </h3>
        <div className="prose max-w-none">
          <p className="text-gray-700 leading-relaxed mb-4">
            The objective of this part is to enable the recombinant expression of human SP-C protein in Pichia pastoris, aiming for a
            functional polypeptide that retains its key biophysical properties within the context of pulmonary surfactant. Given that SP-
            C is an extremely hydrophobic, short-chain protein with an alpha-helical transmembrane segment, the produced and
            secreted protein is expected to:
          </p>
          <ul className="list-disc list-inside space-y-2 text-gray-700 mb-4">
            <li>Be correctly processed by the prepro α-factor signal sequence and the Kex2/Ste13 proteases.</li>
            <li>Maintain stable helical folding in amphipathic environments and exhibit high affinity for anionic phospholipid-rich bilayers/liposomes.</li>
            <li>Facilitate the insertion and organization of phospholipids (e.g., DPPC/POPG) at the air-liquid interface, contributing to the rapid reduction of surface tension and the stability of the film during the respiratory cycle.</li>
          </ul>
          <p className="text-gray-700 leading-relaxed">
            SP-C is conceived as an integrable module with SP-B and SP-A in a consortium of surfactant proteins for the construction of
            a recombinant pulmonary surfactant.
          </p>
        </div>
      </div>

      {/* Design Section */}
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <h3 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
          <span className="w-2 h-8 bg-blue-500 rounded-full mr-3"></span>
          Design
        </h3>
        
        <div className="space-y-6">
          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Design Rationale</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              The SP-C coding sequence was optimized for expression in Pichia pastoris, preserving 1:1 amino acid identity with the human
              reference transcript from the SFTPC gene. The optimization focused on elevating the codon adaptation index (CAI) and adjusting
              the GC content to a range compatible with P. pastoris, minimizing mRNA secondary structures that could hinder translation initiation
              and elongation. Special attention was paid to avoiding local repeats that could promote recombination and to smoothing motifs
              that increase aggregation propensity at the mRNA level.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              This part was designed to conserve the identical human SP-C protein sequence, adjusting only the DNA characteristics (codons, GC
              content, absence of problematic internal restriction sites). Enzymes such as PstI and HindIII were avoided within the CDS to maintain
              compatibility with modular cloning and the digestion/ligation strategy already standardized in the laboratory.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Construction Strategy</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              The construction was planned for assembly via digestion and ligation into the MCS of pPICZα, using EcoRI and XbaI to flank the insert,
              in line with the procedures already validated in the lab notebook (successful digestions of pPICZαA/C and transformations in P.
              pastoris with linearized plasmids). Its compatibility with RFC10 and RFC1000 (Type IIS) modular standards was also verified.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              Complete design traceability (restriction maps, synthetic variants, reading frame verification) will be documented in specialized
              software such as SnapGene or APlasmidEditor.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Sources and Background</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              The base SP-C sequence corresponds to the human reference transcript from the SFTPC gene (NCBI RefSeq), validated against the
              reading frame of the mature protein. The design of the optimized CDS is planned for de novo synthesis via a commercial DNA
              provider, not derived from previous parts in the iGEM Registry.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              The lab notebook entry "Corte 12-09-2026" provides the validated experimental platform: recovery of pPICZαA/C in E. coli TOP10,
              minipreps and gel verification, EcoRI/XbaI digestions, and successful transformations in P. pastoris X-33 and KM71 with Zeocin™
              selection. This foundation supports the insertion of the SP-C CDS into the same backbone and construction strategy.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Biosafety Considerations</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              The encoded product (SP-C) is an endogenous human protein not associated with toxicity or virulence factors,
              compatible with BSL-1 practices. The host organisms used are E. coli TOP10 for cloning and P. pastoris X-33/KM71 for
              expression, both non-pathogenic and widely used in biotechnology.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              The selection marker is Zeocin™, which presents a low risk of clinical relevance. Standard biosafety protocols for the
              handling of methanol, antibiotics, and biological waste are applied, in accordance with laboratory practices
              documented in the notebook.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Due to the hydrophobicity of SP-C and the potential use of detergents in purification, detergent solutions and solvents
              will be managed under a fume hood with personal protective equipment (PPE), ensuring disposal in compliance with
              local regulations.
            </p>
          </div>
        </div>
      </div>

      {/* Research Question */}
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <h3 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
          <span className="w-2 h-8 bg-green-500 rounded-full mr-3"></span>
          Research Question
        </h3>
        <div className="prose max-w-none">
          <div className="bg-green-50 p-4 rounded-lg border-l-4 border-green-300">
            <p className="text-gray-800 font-medium italic">
              "Is it possible to efficiently express and secrete human SP-C protein in Pichia pastoris, obtaining a
              functional hydrophobic polypeptide that retains its α-helical structure and its capacity to interact with pulmonary lipids?"
            </p>
          </div>
        </div>
      </div>

      {/* Experimental Design */}
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <h3 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
          <span className="w-2 h-8 bg-orange-500 rounded-full mr-3"></span>
          Experimental Design Summary
        </h3>
        
        <div className="space-y-6">
          <div>
            <p className="text-gray-700 leading-relaxed mb-4">
              Pichia pastoris strains X-33 (Mut⁺) and KM71 (Mutˢ) were cultured in YPD medium for initial validation, and pPICZαA/C plasmids were
              employed as cloning platforms. The recovery and verification of the plasmids in E. coli TOP10 confirmed their integrity via minipreps,
              restriction digests, and spectrophotometric quantification. Subsequently, the P. pastoris strains were transformed with linearized
              plasmids using the LiCl/PEG chemical method, and selection was performed on YPDS medium supplemented with Zeocin™.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Construction Plan</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              The construction plan involved the cloning of the optimized SP-C CDS, flanked by restriction sites (EcoRI, XbaI), into pPICZα, with
              propagation in E. coli TOP10 and verification of clones via colony PCR and restriction digests. Once the clones were confirmed,
              induction in P. pastoris under the AOX1 promoter was planned via the addition of methanol (0.5–1% v/v), monitoring expression for
              72–120 hours depending on the strain used.
            </p>
            <p className="text-gray-700 leading-relaxed">
              The recovery of secreted fractions will be carried out by centrifugation and filtration, followed by analysis via SDS-PAGE and Western
              Blot using anti-His and anti-c-Myc antibodies. Purification was planned via Ni-NTA affinity chromatography.
            </p>
          </div>
        </div>
      </div>

      {/* Experiment */}
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <h3 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
          <span className="w-2 h-8 bg-red-500 rounded-full mr-3"></span>
          Experiment
        </h3>
        
        <div className="space-y-6">
          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Preliminary Results</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              Preliminary results confirmed the viability of P. pastoris strains X-33 and KM71 as expression hosts and the structural integrity of
              pPICZαA and pPICZαC plasmids in E. coli TOP10. Transformation of P. pastoris with empty vectors validated the genomic integration
              methodology, establishing the foundation for subsequent construction of recombinant pPICZα::SP-C plasmids.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Characterization Criteria</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              SP-C characterization will focus on three primary criteria:
            </p>
            <div className="bg-gray-50 p-4 rounded-lg">
              <ol className="list-decimal list-inside space-y-2 text-gray-700">
                <li>Detectable expression under methanol induction</li>
                <li>Production of a polypeptide matching the expected molecular weight (≈4.2 kDa for mature form, accounting for additional tags)</li>
                <li>Identity confirmation via Western Blot using anti-His/c-Myc antibodies</li>
              </ol>
            </div>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Purification Strategy</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              Given the highly hydrophobic nature of SP-C, significant portions of the recombinant protein are anticipated to associate with
              membranes or form aggregates. Consequently, denaturing purification conditions (urea, guanidine hydrochloride) followed by
              refolding protocols in the presence of model lipid systems will be implemented to promote acquisition of the native α-helical
              conformation. Future analyses will include structural characterization via circular dichroism spectroscopy and functional
              assessment using lipid monolayer systems.
            </p>
          </div>
        </div>
      </div>

      {/* Characterization */}
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <h3 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
          <span className="w-2 h-8 bg-yellow-500 rounded-full mr-3"></span>
          Characterization
        </h3>
        
        <div className="space-y-6">
          <div>
            <p className="text-gray-700 leading-relaxed mb-4">
              The SP-C part serves as a core module for recombinant pulmonary surfactant reconstitution, functioning in conjunction
              with SP-A and SP-B components. Potential applications include: production of experimental therapeutic surfactant
              formulations, development of in vitro protein-lipid interaction models, and validation of synthetic biology platforms for
              hydrophobic membrane proteins.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Laboratory Applications</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              Laboratory applications include utilizing P. pastoris-derived recombinant SP-C as a reagent for studying: bilayer insertion
              mechanisms, air-liquid interface dynamics, and aggregate formation in the presence of specific lipid compositions. This
              construct also provides valuable educational utility for teaching molecular cloning techniques, yeast expression systems,
              AOX1 promoter regulation, and membrane protein analysis.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Scalability</h4>
            <p className="text-gray-700 leading-relaxed">
              The production system is readily scalable to bioreactor formats using methanol induction under controlled oxygenation conditions.
              While alternative expression systems (e.g., E. coli) remain possible, they would require extensive solubilization and refolding
              strategies, making P. pastoris the more suitable platform for initial development phases.
            </p>
          </div>
        </div>
      </div>

      {/* Application */}
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <h3 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
          <span className="w-2 h-8 bg-indigo-500 rounded-full mr-3"></span>
          Application
        </h3>
        
        <div className="space-y-6">
          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Objective and Design Rationale</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              The SP-C part was designed to enable recombinant expression of human pulmonary surfactant protein C in Pichia pastoris. The
              objective is to produce a small, hydrophobic transmembrane polypeptide that retains its helical conformation, which is essential for
              insertion into phospholipid monolayers and reduction of alveolar surface tension. This was achieved using the methanol-controlled
              AOX1 promoter, the S. cerevisiae α-factor signal sequence for secretion, and C-terminal c-Myc and 6×His tags to enable
              immunological detection and purification. The coding sequence was optimized for Pichia while preserving the native protein
              sequence, with particular attention to maintaining the central hydrophobic region responsible for its functional activity.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Functionality Assessment and Success Criteria</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              Construction success will be evaluated at three levels: first, detectable and stable expression of SP-C in P. pastoris strains X-33
              (Mut⁺) and KM71 (Mutˢ) under controlled methanol induction; second, recovery of the polypeptide through affinity purification, even if
              requiring detergents or denaturing conditions; and third, validation of structural integrity via SDS-PAGE and Western Blot. A key
              metric will be the recombinant protein's ability to reduce surface tension in lipid monolayer or pulsating bubble systems,
              representing the most relevant functional validation.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Production Versus Stability: Strain Comparison</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              The X-33 strain is anticipated to provide higher yields within relatively short timeframes (72-96 h), though with increased risk of
              intracellular accumulation and aggregation due to SP-C's hydrophobic nature. In contrast, the KM71 strain, with its slower methanol
              metabolism, may produce lower protein quantities but with improved solubility and stability, facilitating recovery and structural
              analysis. This differential performance offers flexibility depending on experimental priorities: intensive production in X-33 versus
              structural quality in KM71.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Consistency with Strategies for Hydrophobic Peptides</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              The SP-C design addresses specific challenges associated with small, highly hydrophobic proteins. The use of secretion signals,
              codon optimization, and purification tags aligns with established strategies for recovering transmembrane peptides. Unlike SP-A or
              SP-B, SP-C does not require glycosylation, simplifying certain design aspects while increasing its vulnerability to degradation and
              aggregation in the extracellular environment. Thus, this part constitutes a valuable case study regarding Pichia pastoris' capacity to
              handle challenging membrane proteins.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Limitations and Technical Risks</h4>
            <p className="text-gray-700 leading-relaxed">
              The primary technical challenge is SP-C's tendency to aggregate due to its high hydrophobicity, potentially leading to accumulation
              in insoluble fractions or requiring specific detergents for solubilization. Additionally, variability in copy number integration within the
              Pichia genome may affect yield reproducibility. Strict control of methanol induction, cultivation temperature, and oxygenation will be
              critical for minimizing degradation and maximizing polypeptide stability.
            </p>
          </div>
        </div>
      </div>

      {/* Discussion */}
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <h3 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
          <span className="w-2 h-8 bg-pink-500 rounded-full mr-3"></span>
          Discussion
        </h3>
        
        <div className="space-y-6">
          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Potential Optimization Strategies</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              Several improvement pathways are proposed: induction at lower temperatures to reduce proteolysis and aggregation,
              use of single-copy clones to enhance stability, and co-expression of chaperones to assist folding. Additional approaches
              include utilizing nanodiscs or lipid mixtures to stabilize SP-C during purification, or cleavable solubilization fusion tags to
              improve recovery. Selection of Mutˢ strains and adaptation of bioreactor cultivation conditions represent further
              strategies for controlled production scaling.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Experimental Scope and Future Directions</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              Initial SP-C characterization will focus on expression, localization (supernatant versus membrane fraction), purity, and
              preliminary analysis of surface tension reduction capability. While in vivo assays are not contemplated at this stage,
              results will enable evaluation of SP-C integration feasibility with SP-A and SP-B in a complete recombinant pulmonary
              surfactant. Future directions include optimizing lipid stabilization, exploring alternative expression systems, and studying
              SP-C's functional performance in synergy with other surfactant proteins.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Value for the iGEM Community</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              The SP-C part contributes a unique and complex module to the Registry, representing a rare example of a small, highly hydrophobic
              transmembrane polypeptide expressed in yeast. Its comprehensive documentation, including both design strategies and
              considerations for recovery and analysis, provides other teams with learning opportunities from a technically challenging case.
              Furthermore, its value lies in complementing SP-A and SP-B within the same system, advancing the iGEM community toward
              constructing recombinant surfactants with biomedical applications.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Ethical and Biosafety Considerations</h4>
            <p className="text-gray-700 leading-relaxed">
              The SP-C part presents no biosafety concerns. It derives from an endogenous human protein without toxicity or association with
              pathogenicity, classified as BSL-1. It contains no elements related to potential dual-use research of concern (DURC). The primary
              experimental risk involves handling methanol as an inducer, which must follow chemical safety protocols. Additionally, the necessity
              of maintaining complete sequence traceability, rigorous documentation, and proper disposal of biological and chemical waste is
              emphasized to ensure safe and responsible development.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SPCDocumentation;

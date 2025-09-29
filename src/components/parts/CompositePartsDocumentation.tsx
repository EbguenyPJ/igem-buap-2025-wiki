import React from 'react';

const CompositePartsDocumentation: React.FC = () => {
  return (
    <div className="space-y-8">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-orange-50 to-red-50 p-6 rounded-lg border-l-4 border-orange-500">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Parts Documentation</h2>
        <h3 className="text-2xl font-semibold text-gray-700 mb-2">COMPOSITE PARTS</h3>
        <p className="text-lg text-gray-600">Advanced Biological Constructs</p>
      </div>

      {/* SP-A Expression Cassette */}
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <h3 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
          <span className="w-2 h-8 bg-orange-500 rounded-full mr-3"></span>
          SP-A Expression Cassette (BBa_25VKTGER)
        </h3>
        
        <div className="space-y-6">
          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Objective and Expected Function</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              The objective of this construct is to enable the recombinant expression of the pulmonary protein SP-A in Pichia pastoris 
              using the pPICZαA vector. The expression cassette includes:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 mb-4">
              <li>The methanol-inducible AOX1 Promoter (BBa_K431007) for controlled expression</li>
              <li>The Saccharomyces cerevisiae α-factor signal peptide (BBa_K1800001) which directs secretion into the extracellular medium</li>
              <li>An optimized SP-A coding sequence (BBa_25AZCCPH) adapted to the codon usage of P. pastoris while preserving amino acid identity</li>
              <li>A c-Myc epitope (BBa_T2008) and a 6×His tag (BBa_K3630006) at the C-terminus to facilitate detection and purification</li>
              <li>The AOX1 Terminator (BBa_K3196026) which ensures proper transcription termination</li>
            </ul>
            <p className="text-gray-700 leading-relaxed mb-4">
              The secreted protein is expected to:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 mb-4">
              <li>Maintain its native folding and quaternary structure</li>
              <li>Bind to phospholipids and contribute to the surfactant's ability to reduce surface tension</li>
              <li>Participate in innate immune functions through carbohydrate and microbial surface binding</li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Design Rationale</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              The SP-A coding sequence was obtained from NCBI (accession L10123.1), selecting the longest open reading frame. 
              Codon optimization was performed to remove rare codons and internal restriction sites (PstI, ClaI, BamHI, HindIII).
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              The optimized sequence was validated by in silico translation, confirming its complete identity with the original 
              amino acid sequence. The insertion was designed within the α-factor region of the pPICZαA vector, flanked by 
              EcoRI and XbaI sites, and in-frame with the detection and purification tags.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Organization of the Composite Part</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              This Composite Part (BBa_25VKTGER) is structured in the following subpart order to ensure its proper functioning:
            </p>
            <div className="bg-gray-50 p-4 rounded-lg mb-4">
              <p className="text-gray-700 font-medium mb-2">Subpart names:</p>
              <p className="text-gray-600 text-sm">
                AOX1 Promoter → Alpha-Factor Secretion Signal → SP-A CDS → c-Myc Epitope → 6×His Tag → AOX1 Terminator
              </p>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-gray-700 font-medium mb-2">Subpart codes in the iGEM Registry:</p>
              <p className="text-gray-600 text-sm">
                BBa_K431007 → BBa_K1800001 → BBa_25AZCCPH → BBa_T2008 → BBa_K3630006 → BBa_K3196026
              </p>
            </div>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Biosafety Considerations</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              SP-A is an endogenous human protein, classified as BSL-1. The hosts used (Escherichia coli TOP10 for cloning and 
              P. pastoris X-33 and KM71 for expression) are non-pathogenic and standard for molecular biology.
            </p>
            <p className="text-gray-700 leading-relaxed">
              The selection marker used was Zeocin™, which poses a minimal risk of clinical resistance. Handling of recombinant 
              DNA and yeast cultures was conducted under Biosafety Level 1 practices, including standard waste disposal and containment.
            </p>
          </div>
        </div>
      </div>

      {/* SP-A Experimental Design */}
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <h3 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
          <span className="w-2 h-8 bg-orange-500 rounded-full mr-3"></span>
          SP-A Experimental Design
        </h3>
        
        <div className="space-y-6">
          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Research Question</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              "Is it possible to efficiently express and secrete the human SP-A protein in Pichia pastoris (strains X-33 and KM71), obtaining proper assembly and functionality comparable to that observed in native human SP-A?"
            </p>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">SP-A Expression and Purification Plan</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              Induction of SP-A protein expression under the AOX1 promoter in P. pastoris is planned. As SP-A is a large, complex multimeric protein with collagen-like domains, proper folding and post-translational modifications will be critical for functionality.
            </p>
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-gray-700 font-medium mb-2">Procedure:</p>
              <div className="space-y-4">
                <div>
                  <p className="text-gray-700 font-medium mb-2">Growth phase (BMGY):</p>
                  <ul className="list-disc list-inside space-y-1 text-gray-600 text-sm ml-4">
                    <li>Inoculate a transformant colony into 5 mL of BMGY. Incubate for 16–18 h at 30 °C, 250 rpm</li>
                    <li>Scale up to 50–200 mL of fresh BMGY until OD₆₀₀ = 2–6</li>
                  </ul>
                </div>
                <div>
                  <p className="text-gray-700 font-medium mb-2">Induction phase (BMMY):</p>
                  <ul className="list-disc list-inside space-y-1 text-gray-600 text-sm ml-4">
                    <li>Centrifuge cells and resuspend in an equal volume of BMMY</li>
                    <li>Add methanol to 0.5% v/v and maintain between 0.5–1% with additions every 24 h</li>
                    <li>Incubate for 72–96 h (X-33) or 96–120 h (KM71) at 30 °C, 250 rpm</li>
                  </ul>
                </div>
                <div>
                  <p className="text-gray-700 font-medium mb-2">Recovery and purification:</p>
                  <ul className="list-disc list-inside space-y-1 text-gray-600 text-sm ml-4">
                    <li>Secreted fraction (primary target): centrifuge culture at 3000–5000 ×g for 10 min at 4 °C, filter supernatant (0.45 µm)</li>
                    <li>Concentrate by ultrafiltration using a 30–50 kDa MWCO membrane (suitable for ~26–36 kDa SP-A monomer)</li>
                    <li>Intracellular fraction (backup): lyse pellet under native conditions with mild detergents; centrifuge to obtain soluble extract</li>
                    <li>Ni-NTA affinity chromatography: equilibrate resin (50 mM NaH₂PO₄, 300 mM NaCl, 10 mM imidazole, pH 8.0); load; wash (20–40 mM imidazole); elute (250–500 mM imidazole)</li>
                    <li>Analyze fractions by SDS-PAGE under reducing and non-reducing conditions; confirm identity by Western Blot (anti-His, anti-c-Myc)</li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="bg-blue-50 p-4 rounded-lg mt-4">
              <p className="text-gray-700 font-medium mb-2">Planned Conditions:</p>
              <ul className="list-disc list-inside space-y-1 text-gray-600 text-sm">
                <li>Pre-inoculum: BMGY 16–18 h, until OD₆₀₀ ≈ 2</li>
                <li>Induction: BMMY with 0.5–1% v/v methanol, 72–96 h (X-33) and 96–120 h (KM71)</li>
                <li>Scale: 50–200 mL cultures</li>
                <li>Monitoring: Sampling every 24 h for growth and expression analysis</li>
              </ul>
            </div>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Media, Plasmid Handling and Transformation</h4>
            <div className="space-y-4">
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-gray-700 font-medium mb-2">a) Media Preparation and Strain Validation</p>
                <ul className="list-disc list-inside space-y-1 text-gray-600 text-sm ml-4">
                  <li>YPD liquid: 1% yeast extract, 2% peptone, 2% dextrose; YPD agar: +1.5% agar</li>
                  <li>Incubation: 30 °C, 16–18 h; Gram staining confirmed oval/elongated Gram-positive yeast, no contaminants</li>
                </ul>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-gray-700 font-medium mb-2">b) Plasmid Recovery and Maintenance</p>
                <ul className="list-disc list-inside space-y-1 text-gray-600 text-sm ml-4">
                  <li>E. coli TOP10 harboring pPICZαA/pPICZαC recovered into LB ± Zeocin™ (25–100 µg/mL)</li>
                  <li>37 °C, 150–250 rpm, 12–18 h; growth with antibiotic verified plasmid maintenance</li>
                </ul>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-gray-700 font-medium mb-2">c) Plasmid Extraction and Verification</p>
                <ul className="list-disc list-inside space-y-1 text-gray-600 text-sm ml-4">
                  <li>EZ-10 Spin Column minipreps; 260/280 &gt; 1.8; 1% agarose gel (90 V, 45 min)</li>
                  <li>Restriction mapping with EcoRI/XbaI to confirm integrity</li>
                </ul>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-gray-700 font-medium mb-2">d) Transformation of P. pastoris</p>
                <ul className="list-disc list-inside space-y-1 text-gray-600 text-sm ml-4">
                  <li>LiCl/PEG protocol; competent cells in 100 mM LiCl</li>
                  <li>Selection: YPDS + Zeocin™ (100 µg/mL), 2–4 days at 30 °C</li>
                  <li>Results: Successful transformation with empty vectors (both strains); EcoRI-linearized pPICZαA integrated in X-33</li>
                </ul>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-gray-700 font-medium mb-2">e) Recombinant Vector Construction Plan</p>
                <ul className="list-disc list-inside space-y-1 text-gray-600 text-sm ml-4">
                  <li>Digest vector and SP-A insert with EcoRI and XbaI; ligate with T4 DNA ligase</li>
                  <li>Transform into E. coli TOP10 and select on LB + Zeocin™ (25–100 µg/mL)</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SP-A Characterization Results */}
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <h3 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
          <span className="w-2 h-8 bg-yellow-500 rounded-full mr-3"></span>
          SP-A Characterization Results
        </h3>
        
        <div className="space-y-6">
          <div>
            <p className="text-gray-700 leading-relaxed mb-4">
              The experimental results confirmed that pPICZαA and pPICZαC vectors remained intact and functional in E. coli TOP10 and that Pichia pastoris strains X-33 (Mut⁺) and KM71 (Mutˢ) are viable and transformable using the LiCl/PEG method.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gray-50 p-4 rounded-lg">
              <h5 className="font-semibold text-gray-800 mb-2">A) Plasmid Maintenance in E. coli</h5>
              <p className="text-gray-600 text-sm">Growth on LB + Zeocin™ verified plasmid maintenance.</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <h5 className="font-semibold text-gray-800 mb-2">B) DNA Quality Assessment</h5>
              <p className="text-gray-600 text-sm">Minipreps with A₂₆₀/A₂₈₀ ≈ 2.0 confirmed acceptable purity.</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <h5 className="font-semibold text-gray-800 mb-2">C) Plasmid Integrity</h5>
              <p className="text-gray-600 text-sm">1% agarose gels showed defined plasmid bands with minor residual RNA.</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <h5 className="font-semibold text-gray-800 mb-2">D) Restriction Analysis</h5>
              <p className="text-gray-600 text-sm">EcoRI/XbaI digestions generated the expected patterns, confirming suitability for cloning.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-green-50 p-4 rounded-lg">
              <h5 className="font-semibold text-gray-800 mb-2">E) P. pastoris Transformation Success</h5>
              <p className="text-gray-600 text-sm">Both X-33 and KM71 were successfully transformed with linearized empty vectors.</p>
            </div>
            <div className="bg-green-50 p-4 rounded-lg">
              <h5 className="font-semibold text-gray-800 mb-2">F) Integration Confirmation</h5>
              <p className="text-gray-600 text-sm">EcoRI-linearized pPICZαA integration confirmed in X-33 by growth on YPDS + Zeocin™ at 24 h.</p>
            </div>
          </div>
        </div>
      </div>

      {/* SP-C Expression Cassette */}
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <h3 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
          <span className="w-2 h-8 bg-purple-500 rounded-full mr-3"></span>
          SP-C Expression Cassette (BBa_25I6WLL2)
        </h3>
        
        <div className="space-y-6">
          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Objective and Expected Function</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              The objective of this expression cassette is to enable the recombinant production of the pulmonary protein SP-C in Pichia pastoris 
              using the pPICZαA vector. The construct includes the following functional elements:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 mb-4">
              <li>The methanol-inducible AOX1 Promoter (BBa_K431007) for controlled expression</li>
              <li>The Saccharomyces cerevisiae α-factor signal peptide (BBa_K1800001) which directs secretion into the extracellular medium</li>
              <li>An optimized SP-C coding sequence (BBa_259K8CUB) adapted to the codon usage of P. pastoris while preserving amino acid identity</li>
              <li>A c-Myc epitope (BBa_T2008) and a 6×His tag (BBa_K3630006) at the C-terminus to facilitate detection and purification</li>
              <li>The AOX1 Terminator (BBa_K3196026) which ensures proper transcription termination</li>
            </ul>
            <p className="text-gray-700 leading-relaxed mb-4">
              The produced protein is expected to:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 mb-4">
              <li>Be correctly secreted into the extracellular medium</li>
              <li>Maintain its hydrophobic characteristics, essential for its insertion into lipid bilayers</li>
              <li>Retain the ability to reduce surface tension and stabilize lipid films at the air-liquid interface</li>
              <li>Be suitable for purification and characterization in functional and biophysical studies</li>
            </ul>
            <p className="text-gray-700 leading-relaxed">
              The choice of P. pastoris aims to favor scalability, the capacity for post-translational modifications, and the production of a product 
              suitable for structural and biophysical studies, as well as potential pre-clinical applications.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Design Rationale</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              The SP-C coding sequence was obtained from NCBI databases and validated against the reference sequence (FASTA: U02948.1). 
              Subsequently, it was codon-optimized to maximize expression efficiency in P. pastoris, avoiding mRNA secondary structures and 
              removing conflicting restriction sites (PstI, ClaI, BamHI, HindIII).
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              The optimized gene was cloned into the multiple cloning site of the pPICZαA vector, flanked by EcoRI and XbaI sites. The reading frame 
              was carefully verified to prevent frameshifts. A 6xHis tag was added to the C-terminus to allow purification via affinity chromatography.
            </p>
            <p className="text-gray-700 leading-relaxed">
              The entire design process was validated by in silico translation and alignment with the original human protein sequence, confirming 
              amino acid identity. Design record-keeping and traceability included restriction maps, reading frame validation, and documentation using specialized software.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Organization of the Composite Part</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              This Composite Part (BBa_25I6WLL2) is structured in the following subpart order to ensure its proper functioning:
            </p>
            <div className="bg-gray-50 p-4 rounded-lg mb-4">
              <p className="text-gray-700 font-medium mb-2">Subpart names:</p>
              <p className="text-gray-600 text-sm">
                AOX1 Promoter → Alpha-Factor Secretion Signal → SP-C CDS → c-Myc Epitope → 6×His Tag → AOX1 Terminator
              </p>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-gray-700 font-medium mb-2">Subpart codes in the iGEM Registry:</p>
              <p className="text-gray-600 text-sm">
                BBa_K431007 → BBa_K1800001 → BBa_259K8CUB → BBa_T2008 → BBa_K3630006 → BBa_K3196026
              </p>
            </div>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Biosafety Considerations</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              The SP-C protein is an endogenous human peptide, non-toxic and unrelated to virulence factors, classified at Biosafety Level 1 (BSL-1). 
              The hosts used, Escherichia coli TOP10 for cloning and Pichia pastoris X-33 and KM71 for expression, are non-pathogenic and commonly used in biotechnology.
            </p>
            <p className="text-gray-700 leading-relaxed">
              The selection marker used is Zeocin™, with a low risk of conferring clinically relevant resistance. Standard biosafety protocols for the handling, 
              waste disposal, and containment of modified organisms were applied throughout the process. Given the hydrophobic nature of SP-C and the anticipated 
              use of detergents during purification, solutions will be handled under a fume hood with appropriate personal protective equipment (PPE).
            </p>
          </div>
        </div>
      </div>

      {/* SP-C Experimental Design */}
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <h3 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
          <span className="w-2 h-8 bg-violet-500 rounded-full mr-3"></span>
          SP-C Experimental Design
        </h3>
        
        <div className="space-y-6">
          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Research Question</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              "Is it possible to efficiently express and secrete the human SP-C protein in Pichia pastoris (strains X-33 and KM71), 
              obtaining proper assembly and functionality comparable to that observed in native human SP-C?"
            </p>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">SP-C Expression and Purification Plan</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              Induction of mature SP-C protein expression under the AOX1 promoter in Pichia pastoris is planned. Given the extreme hydrophobicity of SP-C, 
              which is a transmembrane protein, primary analysis will focus on the intracellular/membrane-associated fraction, with evaluation of the secreted fraction.
            </p>
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-gray-700 font-medium mb-2">Procedure:</p>
              <div className="space-y-4">
                <div>
                  <p className="text-gray-700 font-medium mb-2">Growth phase (BMGY):</p>
                  <ul className="list-disc list-inside space-y-1 text-gray-600 text-sm ml-4">
                    <li>Inoculate a transformant colony into 5 mL of BMGY. Incubate for 16–18 h at 30°C, 250 rpm</li>
                    <li>Scale up to 50–200 mL of fresh BMGY and grow until OD₆₀₀ = 2–6</li>
                  </ul>
                </div>
                <div>
                  <p className="text-gray-700 font-medium mb-2">Induction phase (BMMY):</p>
                  <ul className="list-disc list-inside space-y-1 text-gray-600 text-sm ml-4">
                    <li>Centrifuge cells and resuspend in an equal volume of BMMY</li>
                    <li>Add methanol to a final concentration of 0.5% (v/v). Maintain induction with methanol additions every 24 h to keep concentration between 0.5% and 1%</li>
                    <li>Incubate for 72–96 h (X-33) or 96–120 h (KM71) at 30°C, 250 rpm</li>
                  </ul>
                </div>
                <div>
                  <p className="text-gray-700 font-medium mb-2">Recovery and purification:</p>
                  <ul className="list-disc list-inside space-y-1 text-gray-600 text-sm ml-4">
                    <li>For the secreted fraction: Centrifuge at 3000–5000 ×g for 10 min at 4°C, filter through 0.45 µm filter for analysis</li>
                    <li>For the intracellular/membrane fraction: Lyse using strong denaturing conditions (6-8 M urea or 6 M guanidine hydrochloride) to solubilize the highly hydrophobic SP-C</li>
                    <li>Centrifuge the lysate at high speed to obtain the soluble extract containing the solubilized SP-C</li>
                    <li>Purification via Ni-NTA affinity chromatography under denaturing conditions with binding buffer (50 mM NaH₂PO₄, 300 mM NaCl, 10 mM imidazole, 6-8 M urea, pH 8.0)</li>
                    <li>Wash with denaturing wash buffer containing 20–40 mM imidazole, elute with 250–500 mM imidazole</li>
                    <li>Analyze by Tricine-SDS-PAGE (optimal for the small, ~4 kDa SP-C protein) and Western Blot using anti-His and anti-c-Myc antibodies</li>
                    <li>Refolding protocols may be tested after purification</li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="bg-blue-50 p-4 rounded-lg mt-4">
              <p className="text-gray-700 font-medium mb-2">Planned Conditions:</p>
              <ul className="list-disc list-inside space-y-1 text-gray-600 text-sm">
                <li>Pre-inoculum: BMGY medium, 16–18 h, until OD₆₀₀ ≈ 2</li>
                <li>Induction: BMMY medium with 0.5–1% v/v methanol, 72–96 h (X-33) and 96–120 h (KM71)</li>
                <li>Scale: 50–200 mL cultures</li>
                <li>Monitoring: Sampling every 24 h for growth and expression analysis</li>
              </ul>
            </div>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Recombinant Vector Construction Plan</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              The cloning of the optimized SP-C CDS into the pPICZαA and pPICZαC vectors is proposed via restriction enzyme digestion and ligation.
            </p>
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-gray-700 font-medium mb-2">Procedure:</p>
              <ul className="list-disc list-inside space-y-2 text-gray-600 text-sm">
                <li>Vector digestion: 1 µg of plasmid, 2 µL of FastDigest buffer, 1 µL of each enzyme, nuclease-free water up to 20 µL. Incubate for 15 min at 37°C</li>
                <li>Purification of the linearized fragment using a purification kit</li>
                <li>Ligation with the SP-C insert (previously digested with the same enzymes) using T4 DNA ligase</li>
                <li>Transformation into E. coli TOP10 and selection on LB + Zeocin™ (25–100 µg/mL)</li>
              </ul>
            </div>
            <div className="bg-blue-50 p-4 rounded-lg mt-4">
              <p className="text-gray-700 font-medium mb-2">Planned Conditions:</p>
              <ul className="list-disc list-inside space-y-1 text-gray-600 text-sm">
                <li>Insert: SP-C flanked by EcoRI and XbaI restriction sites</li>
                <li>Enzymes: EcoRI, XbaI, and T4 DNA ligase</li>
                <li>Propagation: E. coli TOP10 in LB medium + Zeocin™ (25–100 µg/mL), 37°C, 250 rpm agitation</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* SP-B Expression Cassette */}
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <h3 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
          <span className="w-2 h-8 bg-green-500 rounded-full mr-3"></span>
          SP-B Expression Cassette (BBa_25EWPOZO)
        </h3>
        
        <div className="space-y-6">
          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Objective and Expected Function</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              The objective of this construct is to produce the pulmonary protein SP-B recombinantly in Pichia pastoris 
              using the pPICZαA vector. The expression cassette includes:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 mb-4">
              <li>The methanol-inducible AOX1 Promoter (BBa_K431007) for controlled expression</li>
              <li>The Saccharomyces cerevisiae α-factor signal peptide (BBa_K1800001) which directs secretion into the extracellular medium</li>
              <li>An optimized SP-B coding sequence (BBa_25V3PXG4) adapted to the codon usage of P. pastoris while preserving amino acid identity</li>
              <li>A c-Myc epitope (BBa_T2008) and a 6×His tag (BBa_K3630006) at the C-terminus to facilitate detection and purification</li>
              <li>The AOX1 Terminator (BBa_K3196026) which ensures proper transcription termination</li>
            </ul>
            <p className="text-gray-700 leading-relaxed mb-4">
              The recombinant SP-B is expected to:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 mb-4">
              <li>Fold correctly with its disulfide bonds formed</li>
              <li>Integrate into lipid layers and reduce surface tension at the air-liquid interface</li>
              <li>Act synergistically with SP-A and SP-C in the formation of a functional surfactant</li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Design Rationale</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              The coding sequence corresponding to nucleotides 17–1162 of the SFTPB gene was extracted and optimized for expression in P. pastoris, 
              derived from RefSeq NM_000542.5. Restriction sites (ClaI, XbaI, BamHI, HindIII) were removed, and the GC content was adjusted.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              Translation of the optimized sequence confirmed 1:1 amino acid identity with the mature SP-B peptide. The sequence was cloned between 
              the EcoRI and XbaI sites of pPICZαA, maintaining the correct reading frame and compatibility with the secretion and purification tags.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Organization of the Composite Part</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              This Composite Part (BBa_25EWPOZO) is structured in the following subpart order to ensure its proper functioning:
            </p>
            <div className="bg-gray-50 p-4 rounded-lg mb-4">
              <p className="text-gray-700 font-medium mb-2">Subpart names:</p>
              <p className="text-gray-600 text-sm">
                AOX1 Promoter → Alpha-Factor Secretion Signal → SP-B CDS → c-Myc Epitope → 6×His Tag → AOX1 Terminator
              </p>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-gray-700 font-medium mb-2">Subpart codes in the iGEM Registry:</p>
              <p className="text-gray-600 text-sm">
                BBa_K431007 → BBa_K1800001 → BBa_25V3PXG4 → BBa_T2008 → BBa_K3630006 → BBa_K3196026
              </p>
            </div>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Biosafety Considerations</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              SP-B is an endogenous, non-toxic human peptide (BSL-1). Escherichia coli TOP10 and P. pastoris X-33 and KM71 are safe hosts. 
              Zeocin™ was used as a selectable marker.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Handling and disposal were performed under Biosafety Level 1 (BSL-1) protocols. Due to the hydrophobicity of SP-B and the potential 
              use of detergents/solvents during purification, work was conducted under a fume hood with appropriate personal protective equipment (PPE).
            </p>
          </div>
        </div>
      </div>

      {/* SP-B Experimental Design */}
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <h3 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
          <span className="w-2 h-8 bg-emerald-500 rounded-full mr-3"></span>
          SP-B Experimental Design
        </h3>
        
        <div className="space-y-6">
          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Research Question</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              "Is it possible to efficiently express and secrete the mature human SP-B peptide in Pichia pastoris (strains X-33 and KM71), 
              obtaining proper assembly and functionality comparable to that observed in native human SP-B?"
            </p>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">SP-B Expression and Purification Plan</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              Induction of the SP-B peptide under the AOX1 promoter in P. pastoris is planned. Given the peptide's high hydrophobicity, 
              both the secreted fraction and the intracellular/membrane-associated fraction will be processed.
            </p>
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-gray-700 font-medium mb-2">Procedure:</p>
              <div className="space-y-4">
                <div>
                  <p className="text-gray-700 font-medium mb-2">Growth phase (BMGY):</p>
                  <ul className="list-disc list-inside space-y-1 text-gray-600 text-sm ml-4">
                    <li>Inoculate a transformant colony into 5 mL of BMGY. Incubate for 16–18 h at 30°C, 250 rpm</li>
                    <li>Scale up to 50–200 mL of fresh BMGY and grow until OD₆₀₀ = 2–6</li>
                  </ul>
                </div>
                <div>
                  <p className="text-gray-700 font-medium mb-2">Induction phase (BMMY):</p>
                  <ul className="list-disc list-inside space-y-1 text-gray-600 text-sm ml-4">
                    <li>Centrifuge cells and resuspend in an equal volume of BMMY</li>
                    <li>Add methanol to a final concentration of 0.5% (v/v). Maintain induction with methanol additions every 24 h to keep concentration between 0.5% and 1%</li>
                    <li>Incubate for 72–96 h (X-33) or 96–120 h (KM71) at 30°C, 250 rpm</li>
                  </ul>
                </div>
                <div>
                  <p className="text-gray-700 font-medium mb-2">Recovery and purification:</p>
                  <ul className="list-disc list-inside space-y-1 text-gray-600 text-sm ml-4">
                    <li>For the secreted fraction: Centrifuge at 3000–5000 ×g for 10 min at 4°C, filter through 0.45 µm filter</li>
                    <li>Concentrate by ultrafiltration using a 10 kDa molecular weight cut-off membrane</li>
                    <li>For the intracellular fraction: Lyse using native conditions (mild detergents) or denaturing conditions (urea or guanidine hydrochloride)</li>
                    <li>Purification via Ni-NTA affinity chromatography with binding buffer (50 mM NaH₂PO₄, 300 mM NaCl, 10 mM imidazole, pH 8.0)</li>
                    <li>Wash with 20–40 mM imidazole, elute with 250–500 mM imidazole</li>
                    <li>Analyze by Tricine-SDS-PAGE (optimized for small peptides) and Western Blot using anti-His and anti-c-Myc antibodies</li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="bg-blue-50 p-4 rounded-lg mt-4">
              <p className="text-gray-700 font-medium mb-2">Planned Conditions:</p>
              <ul className="list-disc list-inside space-y-1 text-gray-600 text-sm">
                <li>Pre-inoculum: BMGY, 16–18 h, until OD₆₀₀ ≈ 2</li>
                <li>Induction: BMMY with 0.5–1% v/v methanol, 72–96 h (X-33) and 96–120 h (KM71)</li>
                <li>Scale: 50–200 mL</li>
                <li>Monitoring: Sampling every 24 h, analysis of growth and expression</li>
              </ul>
            </div>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Recombinant Vector Construction Plan</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              The cloning of the optimized SP-B CDS into the pPICZαA and pPICZαC vectors is proposed via restriction enzyme digestion and ligation.
            </p>
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-gray-700 font-medium mb-2">Procedure:</p>
              <ul className="list-disc list-inside space-y-2 text-gray-600 text-sm">
                <li>Vector digestion: 1 µg of plasmid, 2 µL of FastDigest buffer, 1 µL of each enzyme, nuclease-free water up to 20 µL. Incubate for 15 min at 37°C</li>
                <li>Purification of the linearized fragment using a purification kit</li>
                <li>Ligation with the SP-B insert (previously digested with the same enzymes) using T4 DNA ligase</li>
                <li>Transformation into E. coli TOP10 and selection on LB + Zeocin™ (25–100 µg/mL)</li>
              </ul>
            </div>
            <div className="bg-blue-50 p-4 rounded-lg mt-4">
              <p className="text-gray-700 font-medium mb-2">Planned Conditions:</p>
              <ul className="list-disc list-inside space-y-1 text-gray-600 text-sm">
                <li>Insert: SP-B flanked by EcoRI and XbaI</li>
                <li>Enzymes: EcoRI, XbaI, and T4 DNA ligase</li>
                <li>Propagation: E. coli TOP10 in LB + Zeocin™ (25–100 µg/mL), 37°C, 250 rpm</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Characterization */}
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <h3 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
          <span className="w-2 h-8 bg-blue-500 rounded-full mr-3"></span>
          Characterization
        </h3>
        
        <div className="space-y-6">
          <div>
            <p className="text-gray-700 leading-relaxed mb-4">
              The experimental results confirmed that the pPICZαA and pPICZαC vectors are maintained intact and functional in Escherichia coli TOP10, 
              and that the Pichia pastoris strains X-33 (Mut⁺) and KM71 (Mutˢ) are viable and transformable using the LiCl/PEG chemical method.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gray-50 p-4 rounded-lg">
              <h5 className="font-semibold text-gray-800 mb-2">B) DNA Quality Assessment</h5>
              <p className="text-gray-600 text-sm">
                Minipreps yielded DNA concentrations of the pPICZαA and pPICZαC plasmids, with A₂₆₀/A₂₈₀ ratios near 2.0 confirming acceptable purity.
              </p>
            </div>
            
            <div className="bg-gray-50 p-4 rounded-lg">
              <h5 className="font-semibold text-gray-800 mb-2">C) Plasmid Integrity</h5>
              <p className="text-gray-600 text-sm">
                1% agarose gels showed defined bands for the pPICZαA and pPICZαC plasmids, confirming plasmid integrity with minor traces of residual RNA.
              </p>
            </div>
            
            <div className="bg-gray-50 p-4 rounded-lg">
              <h5 className="font-semibold text-gray-800 mb-2">D) Restriction Analysis</h5>
              <p className="text-gray-600 text-sm">
                Digestions with EcoRI and XbaI generated the expected patterns, confirming that the restriction sites are suitable for cloning.
              </p>
            </div>
            
            <div className="bg-gray-50 p-4 rounded-lg">
              <h5 className="font-semibold text-gray-800 mb-2">E) Transformation Success</h5>
              <p className="text-gray-600 text-sm">
                In P. pastoris, both X-33 and KM71 strains were successfully transformed with linearized empty vectors, confirming the efficiency of the chemical transformation protocol.
              </p>
            </div>
          </div>

          <div className="bg-green-50 p-4 rounded-lg">
            <h5 className="font-semibold text-gray-800 mb-2">F) Integration Confirmation</h5>
            <p className="text-gray-600 text-sm">
              Insertion of EcoRI-linearized pPICZαA was successfully achieved in X-33, with growth on YPDS + Zeocin™ after 24 hours of incubation.
            </p>
          </div>
        </div>
      </div>

      {/* SP-B Characterization */}
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <h3 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
          <span className="w-2 h-8 bg-teal-500 rounded-full mr-3"></span>
          SP-B Characterization Results
        </h3>
        
        <div className="space-y-6">
          <div>
            <p className="text-gray-700 leading-relaxed mb-4">
              The experimental results confirmed that the pPICZαA and pPICZαC vectors are maintained intact and functional in Escherichia coli TOP10, 
              and that the Pichia pastoris strains X-33 (Mut⁺) and KM71 (Mutˢ) are viable and transformable using the LiCl/PEG chemical method.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gray-50 p-4 rounded-lg">
              <h5 className="font-semibold text-gray-800 mb-2">A) Plasmid Maintenance in E. coli</h5>
              <p className="text-gray-600 text-sm">
                In E. coli, growth on LB + Zeocin™ verified plasmid maintenance.
              </p>
            </div>
            
            <div className="bg-gray-50 p-4 rounded-lg">
              <h5 className="font-semibold text-gray-800 mb-2">B) DNA Quality Assessment</h5>
              <p className="text-gray-600 text-sm">
                Minipreps yielded DNA concentrations of the pPICZαA and pPICZαC plasmids, with A₂₆₀/A₂₈₀ ratios near 2.0 confirming acceptable purity.
              </p>
            </div>
            
            <div className="bg-gray-50 p-4 rounded-lg">
              <h5 className="font-semibold text-gray-800 mb-2">C) Plasmid Integrity</h5>
              <p className="text-gray-600 text-sm">
                1% agarose gels showed defined bands for the pPICZαA and pPICZαC plasmids, confirming plasmid integrity with minor traces of residual RNA.
              </p>
            </div>
            
            <div className="bg-gray-50 p-4 rounded-lg">
              <h5 className="font-semibold text-gray-800 mb-2">D) Restriction Analysis</h5>
              <p className="text-gray-600 text-sm">
                Digestions with EcoRI and XbaI generated the expected patterns, confirming that the restriction sites are suitable for cloning.
              </p>
            </div>
          </div>

          <div className="bg-green-50 p-4 rounded-lg">
            <h5 className="font-semibold text-gray-800 mb-2">E) P. pastoris Transformation Success</h5>
            <p className="text-gray-600 text-sm">
              In P. pastoris, both X-33 and KM71 strains were successfully transformed with linearized empty vectors, confirming the efficiency of the chemical transformation protocol.
            </p>
          </div>
        </div>
      </div>

      {/* SP-C Characterization */}
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <h3 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
          <span className="w-2 h-8 bg-pink-500 rounded-full mr-3"></span>
          SP-C Characterization Results
        </h3>
        
        <div className="space-y-6">
          <div>
            <p className="text-gray-700 leading-relaxed mb-4">
              The experimental results confirmed that the pPICZαA and pPICZαC vectors are maintained intact and functional in Escherichia coli TOP10, 
              and that the Pichia pastoris strains X-33 (Mut⁺) and KM71 (Mutˢ) are viable and transformable using the LiCl/PEG chemical method.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gray-50 p-4 rounded-lg">
              <h5 className="font-semibold text-gray-800 mb-2">A) Plasmid Maintenance in E. coli</h5>
              <p className="text-gray-600 text-sm">
                In E. coli, growth on LB + Zeocin™ verified plasmid maintenance.
              </p>
            </div>
            
            <div className="bg-gray-50 p-4 rounded-lg">
              <h5 className="font-semibold text-gray-800 mb-2">B) DNA Quality Assessment</h5>
              <p className="text-gray-600 text-sm">
                Minipreps yielded DNA concentrations of the pPICZαA and pPICZαC plasmids, with A₂₆₀/A₂₈₀ ratios near 2.0 confirming acceptable purity.
              </p>
            </div>
            
            <div className="bg-gray-50 p-4 rounded-lg">
              <h5 className="font-semibold text-gray-800 mb-2">C) Plasmid Integrity</h5>
              <p className="text-gray-600 text-sm">
                1% agarose gels showed defined bands for the pPICZαA and pPICZαC plasmids, confirming plasmid integrity with minor traces of residual RNA.
              </p>
            </div>
            
            <div className="bg-gray-50 p-4 rounded-lg">
              <h5 className="font-semibold text-gray-800 mb-2">D) Restriction Analysis</h5>
              <p className="text-gray-600 text-sm">
                Digestions with EcoRI and XbaI generated the expected patterns, confirming that the restriction sites are suitable for cloning.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-green-50 p-4 rounded-lg">
              <h5 className="font-semibold text-gray-800 mb-2">E) P. pastoris Transformation Success</h5>
              <p className="text-gray-600 text-sm">
                In P. pastoris, both X-33 and KM71 strains were successfully transformed with linearized empty vectors, confirming the efficiency of the chemical transformation protocol.
              </p>
            </div>
            
            <div className="bg-green-50 p-4 rounded-lg">
              <h5 className="font-semibold text-gray-800 mb-2">F) Integration Confirmation</h5>
              <p className="text-gray-600 text-sm">
                Insertion of EcoRI-linearized pPICZαA was successfully achieved in X-33, with growth on YPDS + Zeocin™ after 24 hours of incubation.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Expected Results */}
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <h3 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
          <span className="w-2 h-8 bg-green-500 rounded-full mr-3"></span>
          Expected Results for Surfactant Proteins
        </h3>
        
        <div className="space-y-8">
          {/* SP-A Expected Results */}
          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">SP-A Expression and Purification</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              The recombinant expression of protein SP-A in Pichia pastoris (strains X-33 and KM71) using this Composite Part is expected to yield 
              the following measurable results, based on the literature and the proposed experimental design:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 mb-4">
              <li>Detectable secretion of SP-A into the BMMY culture supernatant after 72–96 hours (strain X-33) or 96–120 hours (strain KM71) of induction with 0.5–1% (v/v) methanol</li>
              <li>Purification via Ni-NTA affinity chromatography under native conditions (using a binding buffer containing 10 mM imidazole and elution with 250–500 mM imidazole) from 50–200 mL scale cultures</li>
              <li>Concentration of the secreted protein using ultrafiltration with a 30–50 kDa molecular weight cut-off membrane, suitable for the ~26–36 kDa SP-A monomer</li>
            </ul>
            <div>
              <h5 className="text-lg font-semibold text-gray-800 mb-2">SP-A Validation by SDS-PAGE and Western Blot</h5>
              <ul className="list-disc list-inside space-y-2 text-gray-700 mb-4">
                <li>SDS-PAGE analysis under reducing conditions should reveal a major band corresponding to the SP-A monomer in the range of ~26–36 kDa</li>
                <li>SDS-PAGE under non-reducing conditions will show characteristic SP-A oligomers, trimers (~75–100 kDa) and higher molecular weight hexamers, indicating proper folding and quaternary structure</li>
                <li>Protein identity confirmed by Western blot using anti-6xHis (BBa_K3630006) and anti-c-Myc (BBa_T2008) antibodies, producing specific signals at expected molecular weights for both monomeric and oligomeric conformations</li>
              </ul>
            </div>
          </div>

          {/* SP-B Expected Results */}
          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">SP-B Expression and Purification</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              The recombinant expression of the SP-B peptide in Pichia pastoris (strains X-33 and KM71) under the control of the AOX1 promoter is expected to yield 
              the following measurable results, based on the proposed experimental design:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 mb-4">
              <li>Due to the high hydrophobicity of SP-B, moderate production is anticipated, estimated to be between 1–10 mg/L</li>
              <li>The peptide is expected to be detectable in the secreted fraction, as well as in the intracellular or membrane-associated fraction, following 72–96 hours (X-33 strain) or 96–120 hours (KM71 strain) of induction with 0.5–1% (v/v) methanol</li>
              <li>Purification will be preferentially performed by Ni-NTA affinity chromatography. Given its tendency to aggregate, both native and denaturing conditions (using buffers with 6-8 M urea or guanidine HCl) will be evaluated for the insoluble fraction</li>
              <li>Concentration of the secreted supernatant will be achieved by ultrafiltration using a 10 kDa molecular weight cut-off membrane, which is suitable for the ~8-10 kDa peptide (including tags)</li>
            </ul>
            <div>
              <h5 className="text-lg font-semibold text-gray-800 mb-2">SP-B Validation by Tricine-SDS-PAGE and Western Blot</h5>
              <ul className="list-disc list-inside space-y-2 text-gray-700 mb-4">
                <li>Analysis by Tricine-SDS-PAGE, optimized for small peptides, should reveal a predominant band corresponding to the SP-B peptide in the ~8–10 kDa range (including the processed signal peptide and c-Myc/6xHis tags)</li>
                <li>Protein identity will be confirmed by Western Blot using anti-6xHis (BBa_K3630006) and anti-c-Myc (BBa_T2008) antibodies. A specific signal at the expected molecular weight is anticipated, which will validate the expression and integrity of the recombinant product</li>
              </ul>
            </div>
          </div>

          {/* SP-C Expected Results */}
          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">SP-C Expression and Purification</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              The recombinant expression of the SP-C protein in Pichia pastoris (strains X-33 and KM71) under the control of the AOX1 promoter is expected to yield 
              the following measurable results, based on the proposed experimental design:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 mb-4">
              <li>Due to the extreme hydrophobicity and transmembrane nature of SP-C, production efforts will focus primarily on the intracellular/membranous fraction. A low to moderate yield, in the range of 0.5–5 mg/L, is anticipated after 72–96 hours (X-33 strain) or 96–120 hours (KM71 strain) of induction with 0.5–1% (v/v) methanol</li>
              <li>The secreted fraction will be assessed secondarily</li>
              <li>For the secreted fraction (if detectable), the culture medium will be concentrated using ultrafiltration with a 10 kDa molecular weight cut-off membrane, suitable for the ~4.2 kDa peptide (including tags)</li>
              <li>Purification will necessarily be performed under denaturing conditions to solubilize the protein. Ni-NTA affinity chromatography will be employed using buffers containing 6-8 M urea or 6 M guanidine HCl. Elution will be carried out with an elution buffer containing 250–500 mM imidazole</li>
            </ul>
            <div>
              <h5 className="text-lg font-semibold text-gray-800 mb-2">SP-C Validation by Tricine-SDS-PAGE and Western Blot</h5>
              <ul className="list-disc list-inside space-y-2 text-gray-700 mb-4">
                <li>Analysis by Tricine-SDS-PAGE, essential for low molecular weight proteins, should reveal a predominant band corresponding to the SP-C protein in the ~4–5 kDa range (including the c-Myc/6xHis tags)</li>
                <li>Protein identity will be confirmed by Western Blot using anti-6xHis (BBa_K3630006) and anti-c-Myc (BBa_T2008) antibodies. A specific signal at the expected molecular weight is anticipated, which will validate the expression of the critically small recombinant peptide</li>
                <li>Given the nature of the peptide, mass spectrometry will be considered as a method for definitive confirmation of identity and precise molecular mass</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Applications */}
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <h3 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
          <span className="w-2 h-8 bg-purple-500 rounded-full mr-3"></span>
          Applications
        </h3>
        
        <div className="space-y-6">
          {/* SP-A Applications */}
          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">SP-A Applications</h4>
            <div className="space-y-4">
              <div className="bg-gray-50 p-4 rounded-lg">
                <h5 className="font-semibold text-gray-800 mb-2">SP-A Expression and Secretion Module in Pichia pastoris</h5>
                <p className="text-gray-600 text-sm">
                  Useful for producing the immunomodulatory subunit of human pulmonary surfactant, equipped with c-Myc and 6×His tags for detection and purification.
                </p>
              </div>
              
              <div className="bg-gray-50 p-4 rounded-lg">
                <h5 className="font-semibold text-gray-800 mb-2">Laboratory Reagent for Host-Pathogen Interaction Assays</h5>
                <p className="text-gray-600 text-sm">
                  Binding to glycans and PAMPs, agglutination, opsonization, and modulation of macrophages/dendritic cells in vitro.
                </p>
              </div>
              
              <div className="bg-gray-50 p-4 rounded-lg">
                <h5 className="font-semibold text-gray-800 mb-2">Drug/Antibody Screening Platform for Innate Immunity Modulation</h5>
                <p className="text-gray-600 text-sm">
                  Utilizing secreted and Ni-NTA-purified recombinant SP-A.
                </p>
              </div>
            </div>
          </div>

          {/* SP-B Applications */}
          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">SP-B Applications</h4>
            <div className="space-y-4">
              <div className="bg-gray-50 p-4 rounded-lg">
                <h5 className="font-semibold text-gray-800 mb-2">Expression and Secretion Module for SP-B in Pichia pastoris</h5>
                <p className="text-gray-600 text-sm">
                  Useful for producing the essential hydrophobic component of human pulmonary surfactant.
                </p>
              </div>
              
              <div className="bg-gray-50 p-4 rounded-lg">
                <h5 className="font-semibold text-gray-800 mb-2">Reagent for Biophysical Studies</h5>
                <p className="text-gray-600 text-sm">
                  Tool for investigating peptide-lipid interaction and measurement of surface tension-reducing properties (using a ring or Langmuir-Wilhelmy tensiometer).
                </p>
              </div>
              
              <div className="bg-gray-50 p-4 rounded-lg">
                <h5 className="font-semibold text-gray-800 mb-2">Surfactant Film Assembly Studies</h5>
                <p className="text-gray-600 text-sm">
                  Tool for investigating the role of SP-B in the assembly, organization, and expansion kinetics of surfactant films in vitro.
                </p>
              </div>
              
              <div className="bg-gray-50 p-4 rounded-lg">
                <h5 className="font-semibold text-gray-800 mb-2">Educational Module for Small Peptide Expression</h5>
                <p className="text-gray-600 text-sm">
                  Educational module for practicals on small peptide expression, purification challenges, and biophysical analysis.
                </p>
              </div>
            </div>
          </div>

          {/* SP-C Applications */}
          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">SP-C Applications</h4>
            <div className="space-y-4">
              <div className="bg-gray-50 p-4 rounded-lg">
                <h5 className="font-semibold text-gray-800 mb-2">SP-C Expression Module in Pichia pastoris</h5>
                <p className="text-gray-600 text-sm">
                  Useful for producing the essential hydrophobic transmembrane component of human pulmonary surfactant, equipped with c-Myc and 6×His tags for detection and purification.
                </p>
              </div>
              
              <div className="bg-gray-50 p-4 rounded-lg">
                <h5 className="font-semibold text-gray-800 mb-2">Laboratory Reagent for Biophysical Studies</h5>
                <p className="text-gray-600 text-sm">
                  Analysis of helical transmembrane peptide insertion, lipid-protein interactions, and measurement of surface tension-reducing properties in model systems.
                </p>
              </div>
              
              <div className="bg-gray-50 p-4 rounded-lg">
                <h5 className="font-semibold text-gray-800 mb-2">Tool for Investigating Film Stability</h5>
                <p className="text-gray-600 text-sm">
                  Studying the role of SP-C in the organization and kinetics of surfactant films in vitro.
                </p>
              </div>
              
              <div className="bg-gray-50 p-4 rounded-lg">
                <h5 className="font-semibold text-gray-800 mb-2">Educational Module for Membrane Protein Expression</h5>
                <p className="text-gray-600 text-sm">
                  Covering expression of highly hydrophobic proteins, membrane protein purification challenges, and analysis by Tricine-SDS-PAGE/Western Blot.
                </p>
              </div>
            </div>
          </div>

          {/* Combined Applications */}
          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Combined Surfactant Applications</h4>
            <div className="space-y-4">
              <div className="bg-blue-50 p-4 rounded-lg">
                <h5 className="font-semibold text-gray-800 mb-2">Recombinant Surfactant Component</h5>
                <p className="text-gray-600 text-sm">
                  Key component of recombinant surfactant, integrable with SP-A (BBa_25AZCCPH) and SP-C (BBa_259K8CUB) and phospholipids for the functional reconstitution of a complete synthetic pulmonary surfactant for research and therapeutic development.
                </p>
              </div>
              
              <div className="bg-blue-50 p-4 rounded-lg">
                <h5 className="font-semibold text-gray-800 mb-2">Secretory Unit in Multicassette Constructs under AOX1</h5>
                <p className="text-gray-600 text-sm">
                  Employing the α-factor signal peptide, compatible with the co-expression/co-culture of SP-A/SP-B/SP-C in bioreactors or flasks.
                </p>
              </div>
              
              <div className="bg-blue-50 p-4 rounded-lg">
                <h5 className="font-semibold text-gray-800 mb-2">Interchangeable Part in Modular Assemblies</h5>
                <p className="text-gray-600 text-sm">
                  Compatible with Golden Gate (Type IIS) and Gibson assembly for replacing secretion signals, tags, or CDS, while maintaining the reading frame.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Best Practices and Troubleshooting */}
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <h3 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
          <span className="w-2 h-8 bg-red-500 rounded-full mr-3"></span>
          Best Practices and Troubleshooting
        </h3>
        
        <div className="space-y-6">
          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">General Guidelines</h4>
            <ul className="list-disc list-inside space-y-2 text-gray-700 mb-4">
              <li>Verify the construct by full sequencing prior to transforming P. pastoris</li>
              <li>Validate expression in a 50 mL scale before scaling up</li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">SP-A Specific Issues and Solutions</h4>
            <div className="space-y-4">
              <div className="bg-yellow-50 p-4 rounded-lg">
                <h5 className="font-semibold text-gray-800 mb-2">Low Expression</h5>
                <ul className="list-disc list-inside space-y-1 text-gray-600 text-sm">
                  <li>Confirm linearization and integration</li>
                  <li>Check the integrity of the AOX1 promoter and α-factor signal sequence</li>
                  <li>Evaluate copy number by qPCR</li>
                  <li>Adjust methanol to 0.5% and reduce temperature to 25–28°C</li>
                </ul>
              </div>
              
              <div className="bg-yellow-50 p-4 rounded-lg">
                <h5 className="font-semibold text-gray-800 mb-2">Protein Degradation</h5>
                <ul className="list-disc list-inside space-y-1 text-gray-600 text-sm">
                  <li>Reduce temperature</li>
                  <li>Add protease inhibitors</li>
                  <li>Consider using protease-deficient strains</li>
                </ul>
              </div>
              
              <div className="bg-yellow-50 p-4 rounded-lg">
                <h5 className="font-semibold text-gray-800 mb-2">Protein Aggregation</h5>
                <ul className="list-disc list-inside space-y-1 text-gray-600 text-sm">
                  <li>Purify under mild conditions</li>
                  <li>Employ a denaturing-renaturing strategy with additives (e.g., L-arginine, glycerol)</li>
                  <li>Polish by Size Exclusion Chromatography (SEC)</li>
                </ul>
              </div>
              
              <div className="bg-yellow-50 p-4 rounded-lg">
                <h5 className="font-semibold text-gray-800 mb-2">Improving Oligomerization</h5>
                <ul className="list-disc list-inside space-y-1 text-gray-600 text-sm">
                  <li>Co-express chaperones/disulfide bond enzymes (e.g., PDI)</li>
                  <li>Utilize the KM71 strain for a more gradual induction</li>
                </ul>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">SP-B Specific Issues and Solutions</h4>
            <div className="space-y-4">
              <div className="bg-orange-50 p-4 rounded-lg">
                <h5 className="font-semibold text-gray-800 mb-2">Hydrophobicity and Aggregation</h5>
                <ul className="list-disc list-inside space-y-1 text-gray-600 text-sm">
                  <li>SP-B is very hydrophobic and prone to aggregation</li>
                  <li>Consider co-expression with chaperones</li>
                  <li>Optimize induction temperature (20-25°C)</li>
                  <li>Add mild chaotropic agents (e.g., glycerol) to the induction medium</li>
                </ul>
              </div>
              
              <div className="bg-orange-50 p-4 rounded-lg">
                <h5 className="font-semibold text-gray-800 mb-2">Low Secretion</h5>
                <ul className="list-disc list-inside space-y-1 text-gray-600 text-sm">
                  <li>Verify the processing of the α-factor signal peptide</li>
                  <li>Consider using protease-deficient strains (SMD1163, SMD1168)</li>
                </ul>
              </div>
              
              <div className="bg-orange-50 p-4 rounded-lg">
                <h5 className="font-semibold text-gray-800 mb-2">Purification Challenges</h5>
                <ul className="list-disc list-inside space-y-1 text-gray-600 text-sm">
                  <li>Standard affinity purification methods may not be optimal</li>
                  <li>Evaluate techniques such as organic solvent extraction</li>
                  <li>Consider size exclusion chromatography in mixed organic/aqueous solvents</li>
                  <li>Follow with HPLC purification</li>
                </ul>
              </div>
              
              <div className="bg-orange-50 p-4 rounded-lg">
                <h5 className="font-semibold text-gray-800 mb-2">Detection Issues</h5>
                <ul className="list-disc list-inside space-y-1 text-gray-600 text-sm">
                  <li>Western Blot detection may be difficult due to the small size</li>
                  <li>Use Tricine-SDS-PAGE gels and high-affinity antibodies</li>
                  <li>Confirm identity and correct disulfide bond formation by mass spectrometry</li>
                </ul>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">SP-C Specific Issues and Solutions</h4>
            <div className="space-y-4">
              <div className="bg-pink-50 p-4 rounded-lg">
                <h5 className="font-semibold text-gray-800 mb-2">Extreme Hydrophobicity and Insolubility</h5>
                <ul className="list-disc list-inside space-y-1 text-gray-600 text-sm">
                  <li>SP-C is extremely hydrophobic and prone to aggregation/insolubility</li>
                  <li>Purify under denaturing conditions (urea, guanidine hydrochloride)</li>
                  <li>Employ a controlled refolding strategy in the presence of lipids or additives (e.g., glycerol, L-arginine)</li>
                  <li>Consider using detergents (CHAPS, DDM) for solubilization</li>
                </ul>
              </div>
              
              <div className="bg-pink-50 p-4 rounded-lg">
                <h5 className="font-semibold text-gray-800 mb-2">Membrane Retention</h5>
                <ul className="list-disc list-inside space-y-1 text-gray-600 text-sm">
                  <li>SP-C may be retained in cell membranes due to its transmembrane nature</li>
                  <li>Focus on intracellular/membrane fraction for primary analysis</li>
                  <li>Use strong denaturing conditions for solubilization</li>
                </ul>
              </div>
              
              <div className="bg-pink-50 p-4 rounded-lg">
                <h5 className="font-semibold text-gray-800 mb-2">Folding and Membrane Insertion</h5>
                <ul className="list-disc list-inside space-y-1 text-gray-600 text-sm">
                  <li>Co-express chaperones to improve folding</li>
                  <li>Utilize the KM71 strain for a more gradual induction</li>
                  <li>Add model lipids early in the purification process</li>
                </ul>
              </div>
              
              <div className="bg-pink-50 p-4 rounded-lg">
                <h5 className="font-semibold text-gray-800 mb-2">Identity Confirmation</h5>
                <ul className="list-disc list-inside space-y-1 text-gray-600 text-sm">
                  <li>Confirm identity by mass spectrometry due to the small size</li>
                  <li>Use Tricine-SDS-PAGE for optimal resolution of small proteins</li>
                  <li>Consider functional assays for validation</li>
                </ul>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Quality Control</h4>
            <p className="text-gray-700 leading-relaxed">
              Confirm identity and Post-Translational Modifications (PTMs) by mass spectrometry and map glycosylation if the assay is dependent on it.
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
        
        <div className="space-y-8">
          {/* SP-A Discussion */}
          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">SP-A: Objective and Design Rationale</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              The progress achieved thus far confirms that the project's foundations are solid: the host strains have been validated, 
              the vectors maintain their integrity, and the experimental conditions permit the successful transformation of Pichia pastoris.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              The design focuses on preserving the protein's capacity to fold into trimers and hexamers, assembling into higher-order 
              complexes that are essential for its interaction with microbial carbohydrates, the modulation of macrophages and dendritic 
              cells, and the regulation of the inflammatory response in the lung.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">SP-A: Functionality Assessment and Success Criteria</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              The construct will be considered functional if it meets three key parameters:
            </p>
            <ol className="list-decimal list-inside space-y-2 text-gray-700 mb-4">
              <li>Stable and detectable expression of SP-A in the P. pastoris X-33 (Mut⁺) and KM71 (Mutˢ) strains throughout methanol induction</li>
              <li>Visualization of characteristic oligomeric species—trimers and hexamers—via SDS-PAGE analysis under non-reducing conditions, reflecting correct structural assembly</li>
              <li>Acquisition of specific signals in Western Blot assays using antibodies against the c-Myc and 6×His tags</li>
            </ol>
          </div>

          {/* SP-B Discussion */}
          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">SP-B: Objective and Design Rationale</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              The design of this part focuses on overcoming the inherent challenges of expressing small, highly hydrophobic peptides like SP-B. 
              The use of the Pichia pastoris secretion system with the α-factor signal aims to avoid intracellular toxicity and facilitate 
              peptide recovery from the culture medium.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              Codon optimization and the careful elimination of conflicting restriction sites ensure high expression efficiency and compatibility 
              with modern cloning platforms. The success of this construction would allow the production of a critical, yet difficult-to-obtain, 
              component for a fully human recombinant pulmonary surfactant.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">SP-B: Performance Evaluation and Success Criteria</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              The construction will be considered functional if:
            </p>
            <ol className="list-decimal list-inside space-y-2 text-gray-700 mb-4">
              <li>Secretion of the SP-B peptide is detected in the P. pastoris culture medium by Western Blot or HPLC</li>
              <li>The purified peptide is capable of integrating into lipoprotein complexes and significantly reducing surface tension in a Langmuir ring tensiometer, showing values close to those of natural or commercial synthetic surfactant</li>
              <li>It demonstrates biological activity in functional assays, such as enhancing lung compliance in ex vivo models</li>
            </ol>
          </div>

          {/* SP-C Discussion */}
          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">SP-C: Objective and Design Rationale</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              The progress achieved thus far confirms that the project's foundations are solid: the host strains have been validated, 
              the vectors maintain their integrity, and the experimental conditions permit the successful transformation of Pichia pastoris.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              The design focuses on preserving the protein's capacity to fold into its native alpha-helical transmembrane conformation, 
              which is essential for its integration into phospholipid monolayers and reduction of surface tension. To achieve this, 
              the inducible AOX1 promoter was used in combination with the S. cerevisiae α-factor signal sequence, a yeast-optimized 
              coding sequence, and C-terminal c-Myc and 6×His tags that enable immunological detection and affinity purification.
            </p>
            <p className="text-gray-700 leading-relaxed">
              This architecture aims to facilitate both the detection and the structural and functional validation of the protein, 
              which may be secreted or associated with membranes.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">SP-C: Functionality Assessment and Success Criteria</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              The construct will be considered functional if it meets three key parameters:
            </p>
            <ol className="list-decimal list-inside space-y-2 text-gray-700 mb-4">
              <li>Stable and detectable expression of SP-C in the X-33 (Mut⁺) and KM71 (Mutˢ) strains throughout methanol induction</li>
              <li>Visualization of the characteristic ~4.2 kDa polypeptide (plus tags) via SDS-PAGE/Western Blot analysis</li>
              <li>Acquisition of specific signals in Western Blot assays using antibodies against the c-Myc and 6×His tags. Functional success in reducing surface tension in lipid-based assays would be an ultimate validation</li>
            </ol>
          </div>

          {/* Combined Analysis */}
          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Production Versus Stability: Strain Comparison</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              <strong>SP-A:</strong> It is anticipated that the X-33 (Mut⁺) strain will offer a higher absolute yield of SP-A due to faster induction under the AOX1 promoter, 
              but with the risk of generating aggregates or misfolded proteins. In contrast, the KM71 (Mutˢ) strain, with its slower methanol metabolism, 
              may promote more efficient folding and homogeneous secretion, albeit with a lower total production level.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              <strong>SP-B:</strong> It is anticipated that the P. pastoris X-33 (Mut⁺) strain could offer higher initial yields of SP-B, but with a greater risk of aggregation 
              and misfolding due to the rapid expression rate. The KM71 (Mutˢ) strain, with a slower and more gradual induction, might favor better folding and lower aggregation, 
              crucial for the functionality of this hydrophobic peptide, although potentially at the expense of total yield.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              <strong>SP-C:</strong> It is anticipated that the X-33 (Mut⁺) strain will offer a higher absolute yield of SP-C due to faster induction under the AOX1 promoter, 
              but with the significant risk of generating aggregates or misfolded proteins due to its extreme hydrophobicity. In contrast, the KM71 (Mutˢ) strain, 
              with its slower methanol metabolism, may promote more efficient folding and membrane integration, albeit with a lower total production level. 
              This trade-off positions the SP-C part as adaptable based on experimental priority: quantity or structural quality.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Limitations and Technical Risks</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              <strong>SP-A:</strong> Inherent limitations of the system are acknowledged. The reliance on methanol as an inducer imposes critical oxygenation and batch control 
              conditions that can affect reproducibility. Furthermore, the differences in glycosylation patterns between yeast and humans could generate 
              heterogeneity in the recombinant protein, partially altering its immunological functionality.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              <strong>SP-B:</strong> The main limitations include the extreme hydrophobicity of SP-B, which can lead to low secretion, intracellular aggregation or aggregation 
              in the culture medium, and significant difficulties in its purification and handling. The correct formation of its disulfide bonds is essential for its activity 
              and may not occur efficiently in the extracellular space. Furthermore, its small size complicates detection and analysis.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              <strong>SP-C:</strong> Inherent limitations of the system are acknowledged. The reliance on methanol as an inducer imposes critical oxygenation and batch control 
              conditions. The extreme hydrophobicity of SP-C presents a major risk of aggregation, insolubility, and retention in the cell membrane, 
              complicating secretion and purification. Furthermore, the lack of a mammalian lipid environment during synthesis could affect the final structure. 
              These limitations can be monitored via SDS-PAGE/Western Blot and functional lipid interaction assays.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Potential Optimization Strategies</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              <strong>SP-A:</strong> Multiple avenues exist to optimize the production and quality of SP-A:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 mb-4">
              <li>Co-expression of chaperones such as PDI or calnexin to promote correct folding</li>
              <li>Use of Pichia strains with humanized glycosylation systems to increase fidelity of recombinant oligomers</li>
              <li>Milder induction conditions (temperature reduction, gradual methanol induction, cultivation in KM71)</li>
              <li>Additives in purification buffers (arginine, glycerol) to stabilize multimers</li>
            </ul>
            <p className="text-gray-700 leading-relaxed mb-4">
              <strong>SP-B:</strong> To overcome these challenges, strategies such as the following could be explored:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 mb-4">
              <li>Fusion to a solubility partner (e.g., GST, MBP) followed by in vitro proteolytic cleavage</li>
              <li>Expression in cell-free systems</li>
              <li>Co-expression with surfactant lipids</li>
              <li>Use of P. pastoris strains with enhanced cytosolic redox for disulfide bond formation</li>
              <li>Optimization of purification protocols including organic solvent systems</li>
            </ul>
            <p className="text-gray-700 leading-relaxed mb-4">
              <strong>SP-C:</strong> Multiple avenues exist to optimize the production and quality of SP-C:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 mb-4">
              <li>Co-expression of chaperones to promote correct folding</li>
              <li>Use of lower induction temperatures (20-25°C) to reduce aggregation</li>
              <li>Purification and refolding in the presence of lipids or lipid-mimicking detergents (e.g., DDM, nanodiscs)</li>
              <li>Fusion to a soluble partner tag followed by cleavage in case of assembly issues</li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Ethical and Biosafety Considerations</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              All surfactant protein parts (SP-A, SP-B, and SP-C) derive from non-pathogenic endogenous human proteins and are classified as Biosafety Level 1 (BSL-1). 
              They do not represent dual-use research of concern (DURC) risks.
            </p>
            <p className="text-gray-700 leading-relaxed">
              The primary technical risk is associated with the use of methanol as an inducer and potentially hazardous detergents or solvents during purification, 
              which must be handled in accordance with chemical safety regulations. Furthermore, the importance of maintaining complete sequence traceability, 
              rigorous experiment documentation, and the proper disposal of biological and chemical waste is emphasized, thereby ensuring the safe and responsible development of the parts.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompositePartsDocumentation;

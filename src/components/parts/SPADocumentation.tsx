import React from 'react';

const SPADocumentation: React.FC = () => {
  return (
    <div className="space-y-8">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-lg border-l-4 border-blue-500">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Parts Documentation</h2>
        <h3 className="text-2xl font-semibold text-gray-700 mb-2">SP-A (Pulmonary Surfactant A Protein)</h3>
        <p className="text-lg text-gray-600">coding sequence – BBa_25AZCCPH</p>
      </div>

      {/* Objective and Expected Function */}
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <h3 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
          <span className="w-2 h-8 bg-blue-500 rounded-full mr-3"></span>
          Objective and Expected Function
        </h3>
        <div className="prose max-w-none">
          <p className="text-gray-700 leading-relaxed mb-4">
            The central goal of this part is the recombinant expression of SP-A protein in the eukaryotic host Pichia pastoris X-33 (Mut⁺)
            and KM71 (Mutˢ). The aim was to produce a functional polypeptide capable of retaining the known structural and biological
            properties of the human protein, particularly its immunomodulatory and structural functions, including trimer
            oligomerization and the formation of "bouquet-like" complexes. These structures are crucial for SP-A activity in pulmonary
            homeostasis, immune modulation, and recognition/agglutination of pathogens.
          </p>
          <p className="text-gray-700 leading-relaxed">
            The ultimate purpose is not only experimental production but also the potential integration into recombinant pulmonary
            surfactant formulations with therapeutic relevance for respiratory diseases.
          </p>
        </div>
      </div>

      {/* Design */}
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <h3 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
          <span className="w-2 h-8 bg-green-500 rounded-full mr-3"></span>
          Design
        </h3>
        
        <div className="space-y-6">
          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Design Rationale</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              The coding sequence (CDS) of SP-A was optimized for P. pastoris while retaining a 1:1 amino acid identity with the reference
              transcript (RefSeq AAA36632.1, gene SFTPA1). Codon optimization increased the Codon Adaptation Index from 0.77 to 0.81 and
              adjusted GC content to 40.41%, within the recommended range for yeast expression. Alignments confirmed that the optimized CDS
              translated identically to the human reference protein.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Genetic Elements and Architecture</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              The construct was based on the pPICZα vector (variants A and C):
            </p>
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="font-mono text-sm text-gray-800">
                AOX1 promoter → α-factor secretion signal (Kex2/Ste13) → optimized SP-A CDS → c-Myc epitope → 6xHis tag → AOX1 terminator.
              </p>
            </div>
            <p className="text-gray-700 leading-relaxed mt-4">
              This design enables inducible control, correct secretion, and straightforward purification. Restriction sites (EcoRI, XbaI) were selected
              for diagnostic purposes.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Problems During Design</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              An in silico analysis detected a frameshift due to an extra nucleotide between α-factor and CDS, which was manually corrected. The
              repetitive collagen-like domain of SP-A was also identified as potentially unstable; codon optimization reduced recombination risk
              while maintaining amino acid sequence. Compatibility issues with RFC1000 and RFC10 assembly standards were solved by removing
              unwanted backbone sequences.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Biosafety Considerations</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              This construct is classified as BSL-1 since the sequence is an endogenous human gene without pathogenicity or toxicity. Host
              organisms used: E. coli TOP10 (storage) and P. pastoris X-33/KM71 (expression), all considered safe. Selection marker: Zeocin
              resistance, which is not a frontline clinical antibiotic.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Known Limitations</h4>
            <p className="text-gray-700 leading-relaxed">
              Differences in glycosylation compared to human proteins, potential variations in folding/assembly, dependency on methanol-
              inducible AOX1 promoter, and semi-random genomic integration (leading to clone heterogeneity).
            </p>
          </div>
        </div>
      </div>

      {/* Research Hypothesis */}
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <h3 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
          <span className="w-2 h-8 bg-purple-500 rounded-full mr-3"></span>
          Research Hypothesis
        </h3>
        <div className="prose max-w-none">
          <p className="text-gray-700 leading-relaxed mb-4">Our research question was:</p>
          <div className="bg-purple-50 p-4 rounded-lg border-l-4 border-purple-300">
            <p className="text-gray-800 font-medium italic">
              "Is it possible to efficiently express and secrete human SP-A in Pichia pastoris (X-33 and KM71 strains) while obtaining
              correct assembly and functionality comparable to native SP-A?"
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
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Experimental Summary</h4>
            
            <div className="space-y-4">
              <div>
                <h5 className="text-lg font-semibold text-gray-700 mb-2">Preparation of media and validation of strains</h5>
                <p className="text-gray-600 text-sm mb-2">
                  The Pichia pastoris strains X-33 (Mut⁺) and KM71 (Mutˢ) were cultivated in liquid YPD medium and agar, confirming their morphology
                  and integrity by Gram staining.
                </p>
                <div className="bg-gray-50 p-3 rounded-lg text-sm">
                  <p><strong>Culture conditions:</strong></p>
                  <p>Medium: YPD (1% yeast extract, 2% peptone, 2% dextrose, 1.5% agar in plates).</p>
                  <p>Temperature: 30 °C. Time: 16 h.</p>
                  <p><strong>Controls:</strong> Negative: no bacterial contamination was observed. Validation: positive Gram staining, oval/elongated cells without irregularities.</p>
                </div>
              </div>

              <div>
                <h5 className="text-lg font-semibold text-gray-700 mb-2">Plasmid recovery and maintenance</h5>
                <p className="text-gray-600 text-sm mb-2">
                  E. coli TOP10 bacteria carrying pPICZαA and pPICZαC were recovered in LB medium, verifying their resistance to Zeocin and
                  plasmid preservation.
                </p>
                <div className="bg-gray-50 p-3 rounded-lg text-sm">
                  <p><strong>Culture conditions:</strong></p>
                  <p>Medium: LB ± Zeocin (100 µg/mL). Temperature: 37 °C. Agitation: 150 rpm.</p>
                  <p><strong>Controls:</strong> Positive: growth in the presence of antibiotic confirmed plasmid presence. Negative: no growth observed in plasmid-free controls.</p>
                </div>
              </div>

              <div>
                <h5 className="text-lg font-semibold text-gray-700 mb-2">Plasmid extraction and verification</h5>
                <p className="text-gray-600 text-sm mb-2">
                  Minipreps (EZ-10 Spin Column) of pPICZαA and pPICZαC were performed, obtaining intact DNA. Concentration was quantified by
                  nanophotometer and verified on a 1% agarose gel.
                </p>
                <div className="bg-gray-50 p-3 rounded-lg text-sm">
                  <p><strong>Conditions:</strong></p>
                  <p>Inoculum: 1.5–3 mL. Electrophoresis: 90 V, 45 min. Concentration: 85–306 ng/µL depending on sample.</p>
                  <p><strong>Controls:</strong> Visual validation in agarose gel. Confirmation of integrity with restriction digestions (EcoRI, XbaI).</p>
                </div>
              </div>

              <div>
                <h5 className="text-lg font-semibold text-gray-700 mb-2">Transformation of Pichia pastoris</h5>
                <p className="text-gray-600 text-sm mb-2">
                  X-33 and KM71 strains were transformed with linearized pPICZαA and pPICZαC using the LiCl/PEG chemical method.
                </p>
                <div className="bg-gray-50 p-3 rounded-lg text-sm">
                  <p><strong>Culture conditions:</strong></p>
                  <p>Competence: 100 mM LiCl. Transformation: linearized plasmid DNA + carrier DNA.</p>
                  <p>Incubation: 30 °C and 42 °C, recovery in YPD. Selection: YPDS + Zeocin (100 µg/mL), 2–4 days.</p>
                  <p><strong>Results:</strong> Successful transformation with empty vectors in both strains (August 28). Insertion confirmed in X-33 with pPICZαA digested with EcoRI (September 3).</p>
                  <p><strong>Controls:</strong> Negative: cells without DNA did not grow in selective medium. Validation: colony PCR planned to confirm genomic integration.</p>
                </div>
              </div>

              <div>
                <h5 className="text-lg font-semibold text-gray-700 mb-2">Plan for construction of recombinant vectors</h5>
                <p className="text-gray-600 text-sm mb-2">
                  The cloning of the optimized SP-A CDS into pPICZαA and pPICZαC vectors by restriction and ligation is planned.
                </p>
                <div className="bg-gray-50 p-3 rounded-lg text-sm">
                  <p><strong>Planned conditions:</strong></p>
                  <p>Insert: SP-A flanked by EcoRI and XbaI. Enzymes: EcoRI, XbaI, and T4 DNA ligase.</p>
                  <p>Propagation: E. coli TOP10 in LB + Zeocin (25–100 µg/mL), 37 °C, 250 rpm.</p>
                  <p><strong>Controls:</strong> Negative: cells with empty vector. Positive: clones confirmed by miniprep, restriction digestion, and PCR.</p>
                </div>
              </div>

              <div>
                <h5 className="text-lg font-semibold text-gray-700 mb-2">Plan for expression and purification of SP-A</h5>
                <p className="text-gray-600 text-sm mb-2">
                  Induction of SP-A protein under AOX1 promoter in P. pastoris is planned.
                </p>
                <div className="bg-gray-50 p-3 rounded-lg text-sm">
                  <p><strong>Planned conditions:</strong></p>
                  <p>Pre-inoculum: BMGY, 16–18 h, until OD₆₀₀ ≈ 2.</p>
                  <p>Induction: BMMY with 0.5–1% v/v methanol, 72–96 h (X-33) and 96–120 h (KM71). Scale: 50–200 mL.</p>
                  <p>Monitoring: sampling every 24 h, growth and expression analysis.</p>
                  <p><strong>Analysis:</strong> Recovery of secreted fractions by centrifugation and filtration (0.45 µm). SDS-PAGE and Western Blot with anti-His and anti-c-Myc. Purification by Ni-NTA chromatography, elution with 250–500 mM imidazole.</p>
                  <p><strong>Controls:</strong> Negative: strains with empty vector. Positive: α-factor::GFP (if available).</p>
                </div>
                <p className="text-gray-600 text-sm mt-2">
                  The experimental design for characterization will be oriented at two levels: expression and quantification of SP-A (I) and
                  determination of its structural quality (trimerization-oligomerization verified through native electrophoresis (Native PAGE) and SDS-
                  PAGE (II). A size-exclusion chromatography (SEC) stage will ideally be included as a polishing step after affinity purification.
                </p>
              </div>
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
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Results obtained</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              The experimental results confirmed that the vectors pPICZαA and pPICZαC remain intact and functional in E. coli TOP10, and that the
              Pichia pastoris strains X-33 (Mut⁺) and KM71 (Mutˢ) are viable and transformable through the LiCl/PEG chemical method.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              In E. coli, growth in LB + Zeocin verified the preservation of plasmids. Minipreps produced DNA concentrations between 85–306 ng/µL,
              with A260/A280 ratios close to 2.0, confirming acceptable purity. One percent agarose gels showed defined bands of the pPICZαA
              and C plasmids, with plasmid integrity confirmed and minor traces of residual RNA. Digestions with EcoRI and XbaI generated the
              expected patterns, confirming that the restriction sites are suitable for cloning.
            </p>
            <p className="text-gray-700 leading-relaxed">
              In P. pastoris, both X-33 and KM71 were successfully transformed with linearized empty vectors, confirming the efficiency of the
              chemical transformation protocol. Insertion of EcoRI-linearized pPICZαA was successfully achieved in X-33, with growth in YPDS +
              Zeocin after 36 h of incubation.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Data to be obtained</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              Cell growth estimated by OD₆₀₀ and quantification of secreted protein (mg/L, normalized to biomass). Evaluation of purity
              and oligomeric state by SDS-PAGE under reducing and non-reducing conditions. Specific confirmation by Western Blot
              with anti-His and anti-c-Myc antibodies. SEC profiles under native conditions: chromatograms at 280 nm calibrated with
              molecular weight standards, peak assignment to apparent masses, integration of area under the curve (AUC), collection
              of discrete fractions (monomer, trimer, oligomers).
            </p>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Quantitative results and expected metrics</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              It is expected that the X-33 strain will reach densities of 18–22 OD₆₀₀ in 96 h and produce 20–25 mg/L of SP-A, stabilizing
              at around 120 h. In contrast, KM71 would reach 12–15 OD₆₀₀ in 120 h, with yields of 15–20 mg/L and slower kinetics but with a
              higher proportion of stable oligomers. Western Blot with anti-His and anti-c-Myc antibodies will show bands of 28–36
              kDa, correlated with concentrations obtained by Bradford assay.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              In SEC, X-33 will show a more heterogeneous profile (40% trimers and 50–55% larger oligomers), while in KM71 up to 70% of the area
              under the curve will correspond to oligomers &gt;200 kDa. The initial purity of secreted samples will be 40–50%, increasing to 75–85%
              after Ni-NTA purification, with yields of 12–15 mg/L in X-33 and 9–12 mg/L in KM71. After SEC, 8–10 mg/L and 7–9 mg/L are expected to
              be recovered, respectively, with fractions above 90% structural homogeneity.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Normalization and standards</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              All measurements will be normalized to OD600 to compare strains and conditions. Bradford assays will be calibrated with BSA
              standard curves, and in Western Blot intensities will be normalized against loading controls and standards of known quantity. SEC
              will use molecular weight calibrators and His-tagged proteins as purification controls.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Data format and accessibility</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              Raw and processed data will be deposited in open repositories (GitHub or Zenodo), organized by date and strain. Files will include
              metadata on induction, Bradford readings, densitometry, and functional results, as well as high-quality gel and blot images. Analysis
              scripts in R and Python will accompany datasets to ensure reproducibility and traceability.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Visualizations and modeling</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              Expression graphs, SEC chromatograms, and oligomeric state comparisons will be generated, with error bars and 95% confidence
              intervals. Kinetic modeling will follow logistic curves, estimating parameters such as K½ (56 h in X-33 and 74 h in KM71) and Hill
              coefficient to describe differences in accumulation kinetics.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Reproducibility and robustness</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              Each condition will be repeated in three biological replicates with three technical replicates each. The aim is variation below 15% in
              yield and below 10% in functional parameters, supported by documented SOPs and internal controls in each run.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Comparisons with other parts</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              SP-A will be compared with SP-B and SP-C under identical conditions, evaluating differences in expression, yield, and proper folding.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Artifacts and limitations</h4>
            <p className="text-gray-700 leading-relaxed">
              Potential issues include the appearance of aggregates in non-reducing SDS-PAGE, oxidative stress in X-33, or aggregation during
              purification. To mitigate these, pre-clarification conditions, stabilization with detergents and glycerol, lower induction temperatures,
              and optimized buffers will be applied. As a limitation, in vivo functionality and complete interactions with lipids and other surfactant
              proteins will not be evaluated at this stage.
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
              The SP-A part was conceived as a functional module applicable in different research and synthetic biology contexts, and
              its use is proposed for one or several of the following purposes:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>Expression and secretion module of SP-A in Pichia pastoris, useful to produce the immunomodulatory subunit of human pulmonary surfactant with c-Myc and 6×His tags for detection and purification.</li>
              <li>Component of recombinant surfactant, integrable with SP-B (BBa_25V3PXG4) and SP-C (BBa_259K8CUB) for functional reconstitution of pulmonary surfactant in research.</li>
              <li>Laboratory reagent for host-pathogen interaction assays, for binding to glycans and PAMPs, agglutination, opsonization, and modulation of macrophages/dendritic cells in vitro.</li>
              <li>Screening platform for drugs/antibodies that modulate innate immunity, using recombinant SP-A secreted and purified by Ni-NTA.</li>
              <li>Secretion unit in multi-cassette constructs under AOX1 with α-factor signal, compatible with co-expression/co-culture of SP-A/SP-B/SP-C in bioreactors or flasks.</li>
              <li>Educational module for training on secretion, Kex2/Ste13 processing, yeast glycosylation, and analysis by SDS-PAGE/Western blot.</li>
              <li>Interchangeable part in modular assemblies, compatible with Golden Gate (Type IIS) and Gibson for replacing secretion signal, tags, or CDS, maintaining the reading frame.</li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Operational instructions</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              Expression is recommended in Pichia pastoris using pPICZαA or pPICZαC vectors under the AOX1 promoter, with α-factor signal,
              optimized SP-A CDS, c-Myc epitope, and His₆ tag. For cloning and maintenance, E. coli TOP10 will be used. Linearized genomic
              integration is suggested to generate stable clones: multicopy clones when yield is prioritized and single-copy when improved
              folding and assembly are desired, especially in the KM71 strain. Alternatively, modular assemblies such as Golden Gate or Gibson
              may be applied.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              Culture should begin in BMGY (30 °C, 250 rpm, 16–18 h), scaled up to 50–200 mL, and after reaching OD₆₀₀ = 2–6 induced in BMMY
              with 0.5–1% methanol, renewing every 24 h. The recommended temperature is 28–30 °C with adequate oxygenation (air/volume
              ratio 4–5:1). Electroporation is prioritized for transformation; alternatively, the LiCl/PEG method may be used with linearized DNA and
              selection in Zeocin (100 µg/mL in P. pastoris). Clone verification will be performed by colony PCR and Sanger sequencing. For rapid
              testing, small-scale expressions (50 mL) with SDS-PAGE and Western blot analysis at 24–96 h are recommended.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Assembly examples and maps</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              A representative cassette for pPICZα includes: AOX1 promoter, α-factor signal (Kex2/Ste13), optimized SP-A, c-Myc epitope, His₆, and
              AOX1 terminator, along with Zeocin resistance and E. coli origin of replication. For Golden Gate assemblies, it is recommended to
              flank the CDS with Type IIS sites (e.g., BsmBI), while in BioBrick RFC10, the generated scars must be documented to avoid reading
              frame shifts.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Expected yield and critical conditions</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              In flasks with BMMY and 0.5–1% methanol, X-33 can produce 20–25 mg/L of SP-A in 72–96 h, while KM71 produces 15–20 mg/L in 96–
              120 h, with a higher proportion of higher-order oligomers (&gt;200 kDa, up to ~70%). Yield must be normalized to OD₆₀₀ and reported with
              standard deviation. Critical conditions that may reduce production include excess methanol (&gt;1%), lack of oxygen, temperatures
              above 30–32 °C, proteolysis in the supernatant, or defective vector integration. In such cases, it is recommended to lower the
              temperature, adjust methanol feeding, improve aeration, use protease-deficient strains, and confirm construct integrity.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Scalability and host transfer</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              The part is scalable to bioreactors under standard AOX1 regimes (glycerol phase followed by methanol induction), requiring strict
              control of DO and methanol feeding. For other hosts, codon optimization and replacement of the α signal with native signals must
              be performed; in bacteria, only in vitro refolding strategies or partial domain expression would be viable, since E. coli lacks suitable
              glycosylation and secretion pathways.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Availability and cost</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              The approximate cost of synthesizing an insert of ~1 kb varies depending on included services (cloning, optimization), so
              it is recommended to request quotes from multiple providers. The main consumables are Zeocin, Ni-NTA resin,
              BMGY/BMMY media, methanol, anti-His/c-Myc antibodies, and basic chromatography and analysis equipment. At small
              scale (50–200 mL) costs are moderate but increase considerably at liter-scale.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Regulatory compliance and biosafety</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              SP-A is classified as BSL-1, considering that the use of methanol requires chemical safety measures due to its
              flammability. Clinical application requires compliance with GMP regulations, preclinical and clinical studies, and
              regulatory approvals, so it cannot be used as a therapeutic product at this stage of development.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Best practices and troubleshooting</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              Verify the construct by full sequencing before transforming Pichia. Validate expression in 50 mL prior to scaling up.
              If expression is low: confirm linearization and integration, check AOX1 and α-signal integrity, evaluate copy number by qPCR,
              adjust methanol to 0.5% and reduce temperature to 25–28 °C.
              If degradation occurs: lower temperature, add protease inhibitors, consider protease-deficient strains.
              If aggregation occurs: purify under mild conditions or use a denaturation–renaturation strategy with additives (L-arginine,
              glycerol) and polish with SEC.
              To improve oligomerization: co-express chaperones/disulfide bond enzymes (e.g., PDI) and/or use KM71 for more gradual
              induction.
              Confirm identity and PTMs by mass spectrometry and map glycosylation if the assay depends on it.
            </p>
            <p className="text-gray-700 leading-relaxed">
              The preliminary results support this strategy: the pPICZαA/C vectors remained intact in E. coli, the X-33 and KM71 strains proved
              viable and transformable, and consistent protocols for plasmid recovery and verification were established. These advances confirm
              that the experimental foundations of the project are solid.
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
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Evaluation of functionality and success criteria</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              The construct will be considered functional if it meets three key parameters: first, stable and detectable expression of SP-A in the X-
              33 (Mut⁺) and KM71 (Mutˢ) strains throughout methanol induction; second, visualization of characteristic oligomeric species
              (monomers, trimers, and hexamers) by SDS-PAGE and analysis under non-reducing conditions, reflecting correct structural
              assembly; and third, the detection of specific signals in Western blot with antibodies directed against the c-Myc and 6×His tags.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Production versus stability: strain comparison</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              It is anticipated that the X-33 (Mut⁺) strain will provide a higher absolute yield of SP-A, due to faster induction under AOX1, but with
              the risk of generating aggregates or misfolded proteins. In contrast, the KM71 (Mutˢ) strain, with a slower methanol metabolism,
              could favor more efficient folding and homogeneous secretion, although with a lower total production level. This balance between
              quantity and quality positions the SP-A part as adaptable depending on the experimental priority: large-scale production or correct
              structural assembly.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Possible optimization strategies</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              There are multiple routes to optimize SP-A production and quality. Co-expression of chaperones such as PDI or calnexin could
              promote correct folding. The use of Pichia strains with humanized glycosylation systems could also be considered, increasing the
              fidelity of recombinant oligomers. In case of assembly problems, gentler induction conditions (lowering temperature, gradual
              induction with methanol, culturing in KM71) or additives in purification buffers (arginine, glycerol) could be explored to stabilize
              multimers. These measures would increase both the yield and the functionality of the produced protein.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-800 mb-3">Relevance and outlook</h4>
            <p className="text-gray-700 leading-relaxed">
              SP-A produced in Pichia pastoris can serve as a tool in studies of innate immunity, in host-pathogen interaction models, and as an
              essential component in recombinant surfactant formulations for biomedical applications. Although limitations remain (such as
              differences in glycosylation and lack of in vivo validation), the SP-A part represents a significant step toward the reconstitution of
              functional pulmonary surfactant systems and opens new opportunities for integration with SP-B and SP-C in future developments.
            </p>
          </div>
        </div>
      </div>

      {/* References */}
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <h3 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
          <span className="w-2 h-8 bg-gray-500 rounded-full mr-3"></span>
          References
        </h3>
        <div className="prose max-w-none">
          <div className="space-y-2 text-sm text-gray-600">
            <div>Ahmad, M., Hirz, M., Pichler, H., & Schwab, H. (2014). Protein expression in Pichia pastoris: recent achievements and perspectives for heterologous protein production. <em>Applied Microbiology and Biotechnology</em>, 98, 5301–5317.</div>
            <div>Agrawal, V., Jaiswal, M. K., Beaman, K. D., & Hirsch, E. (2018). Surfactant protein A suppresses preterm delivery induced by live E. coli in mice. <em>Biology of Reproduction</em>, 99(3), 546–555. https://doi.org/10.1093/biolre/ioy074</div>
            <div>Blanco Hidalgo, O. (2004). Anti-inflammatory properties of pulmonary surfactant and its clinical application. <em>Biotecnología Aplicada</em>, 21(2), 70-76.</div>
            <div>Cañadas, O., Olmeda, B., Alonso, A., & Pérez-Gil, J. (2020). Lipid–protein and protein–protein interactions in the pulmonary surfactant system and their role in lung homeostasis. <em>International Journal of Molecular Sciences</em>, 21(10), 3708. https://doi.org/10.3390/ijms21103708</div>
            <div>Carrillo-Esper R, Vázquez-De Anda GF, Mejía-Pérez CI, Delaye-Aguilar MG, Pérez-Castañeda AI, Briones-Garduño JC, et al. Fifty years since the description of acute respiratory distress syndrome. <em>Gac México</em>. October 28, 2019;154(2):724.</div>
            <div>Cedzyński, M., & Świerzko, A. S. (2024). The role of pulmonary collectins, surfactant protein A (SP-A) and surfactant protein D (SP-D) in cancer. <em>Cancers</em>, 16(18), 3116. https://doi.org/10.3390/cancers16183116</div>
            <div>Cregg, J. M. (Ed.). (2007). <em>Pichia pastoris Protocols</em> (2nd ed.). Humana Press. https://doi.org/10.1007/978-1-59745-456-8</div>
            <div>Crouch, E. & Wright, J. R. (2001). Surfactant proteins A and D and pulmonary host defense. <em>Annual Review of Physiology</em>, 67, 613–638. https://doi.org/10.1146/annurev.physiol.67.040403.100100</div>
            <div>El-Gendy, N., Kaviratna, A., Berkland, C., & Dhar, P. (2013). Delivery and performance of surfactant replacement therapies to treat pulmonary disorders. <em>Therapeutic Delivery</em>, 4(8), 951–980. https://doi.org/10.4155/tde.13.72</div>
            <div>Ergün, B. G., Laçın, K., Çaloğlu, B., et al. (2022). Second generation Pichia pastoris strain and bioprocess designs. <em>Biotechnology for Biofuels</em>, 15, 150. https://doi.org/10.1186/s13068-022-02234-7</div>
            <div>Fischer, R., & Schillberg, S. (2004). <em>Molecular farming: Plant-made pharmaceuticals and technical proteins</em>. Wiley-VCH.</div>
            <div>Gellissen, G., Melber, K., Janowicz, Z., & Dahlems, U. (1992). Heterologous protein production in methylotrophic yeast. <em>Applied Microbiology and Biotechnology</em>.</div>
            <div>Gil, F., Cabré, E.J., Pastor, C., Estrada, P., & Perez-Gil, J. (2009). Expression of different recombinant forms of the precursor of human pulmonary surfactant protein B (pro SP-B) in Pichia pastoris. In A. Méndez-Villa.</div>
            <div>Halliday, H. L. (2008). Surfactants: past, present and future. <em>Journal of Perinatology</em>, 28(Suppl 1), S47–S56. https://doi.org/10.1038/jp.2008.50</div>
            <div>Hawgood, S. (2004). Surfactant protein B: structure and function. <em>Biology of the Neonate</em>, 85(4), 285–289. https://doi.org/10.1159/000078169</div>
            <div>Karbalaei, M., Rezaee, S. A., & Farsiani, H. (2020). Pichia pastoris: A highly successful expression system for optimal synthesis of heterologous proteins. <em>Journal of Cellular Physiology</em>, 235(1), 1–15. https://doi.org/10.1002/jcp.29583</div>
            <div>Kantipudi, S., Harder, D., Bonetti, S., Fotiadis, D., & Jeckelmann, J.-M. (2021). Pichia pastoris and the recombinant human heterodimeric amino acid transporter 4F2hc-LAT1: From clone selection to pure protein. <em>Methods and Protocols</em>, 4(3), 51. https://doi.org/10.3390/mps4030051</div>
            <div>King, R. J. (1982). Pulmonary surfactant. <em>Journal of Applied Physiology: Respiratory, Environmental and Exercise Physiology</em>, 53(1), 1–8. https://doi.org/10.1152/jappl.1982.53.1.1</div>
            <div>Krainer, F. W., Dietzsch, C., Hajek, T., Herwig, C., Spadiut, O., & Glieder, A. (2012). Recombinant protein expression in Pichia pastoris strains with an engineered methanol utilization pathway. <em>Microbial Cell Factories</em>, 11, 22. https://doi.org/10.1186/1475-2859-11-22</div>
            <div>Life Technologies Corporation. (2010). EasySelect™ Pichia pastoris Expression Kit: User Manual (Rev. 18 June 2010, Manual part no. 25-0172). https://assets.thermofisher.com/TFS-Assets/LSG/manuals/easyselect_man.pdf</div>
            <div>Mastropietro, G., Aw, R., & Polizzi, K. M. (2021). Expression of proteins in Pichia pastoris. In <em>Methods in Enzymology</em> (Vol. 660, pp. 53-80). Elsevier. https://doi.org/10.1016/bs.mie.2021.07.004</div>
            <div>Park, Y.-K., Vandermies, M., Soudier, P., et al. (2019). Efficient expression vectors and host strain… <em>Microbial Cell Factories</em>, 18, 167. https://doi.org/10.1186/s12934-019-1218-6</div>
            <div>Praylucka, A., Akcapinar, G. B., Bonazza, K., Meilo-de Sousa, M., Mach-Aigner, A. R., & others. (2017). Comparative physiochemical analysis of hydrophobins produced in Escherichia coli and Pichia pastoris. <em>Colloids and Surfaces B: Biointerfaces</em>.</div>
            <div>Sánchez Ramírez, C., & Torres Torretti, J. (2004). Pulmonary surfactant. <em>Revista Pediatría Electrónica</em>, 1(1), 1-6. https://www.pediatria.cl/revistas/01_1/surfactante_pulmonar.pdf</div>
            <div>Salgado, D., Fischer, R., Schillberg, S., Twyman, R., & Rasche, S. (2014). Comparative evaluation of heterologous production systems for recombinant pulmonary surfactant protein D. <em>Frontiers in Immunology</em>.</div>
            <div>Sigma Aldrich. (2016). Protein mass spectrometry. https://www.thermofisher.com/mx/es/home/life-science/protein-biology/protein-biology-learning-center/protein-biology-resource-library/pierce-protein-methods/overview-mass-spectrometry.html</div>
            <div>Thermo Fisher Scientific - MX. (2025). Overview of Mass Spectrometry Thermofisher.com. https://www.thermofisher.com/mx/es/home/life-science/protein-biology/protein-biology-learning-center/protein-biology-resource-library/pierce-protein-methods/overview-mass-spectrometry.html</div>
            <div>Vogl, T., & Glieder, A. (2013). Regulation of Pichia pastoris promoters and its consequences for protein production. <em>New Biotechnology</em>, 30(4), 385–404. https://doi.org/10.1016/j.nbt.2012.10.002</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SPADocumentation;
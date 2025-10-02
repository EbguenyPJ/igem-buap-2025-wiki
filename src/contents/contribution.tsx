import { useEffect } from "react";

export function Contribution() {
  useEffect(() => {
    const mainEl = document.querySelector("main") as HTMLElement | null;
    if (!mainEl) return;
    const removedClasses: string[] = [];
    ["h-screen", "items-center", "justify-center"].forEach(cls => {
      if (mainEl.classList.contains(cls)) {
        mainEl.classList.remove(cls);
        removedClasses.push(cls);
      }
    });
    const prev = {
      height: mainEl.style.height,
      alignItems: mainEl.style.alignItems,
      justifyContent: mainEl.style.justifyContent,
    };
    mainEl.style.height = "auto";
    mainEl.style.alignItems = "stretch";
    mainEl.style.justifyContent = "flex-start";
    return () => {
      removedClasses.forEach(c => mainEl.classList.add(c));
      mainEl.style.height = prev.height;
      mainEl.style.alignItems = prev.alignItems;
      mainEl.style.justifyContent = prev.justifyContent;
    };
  }, []);

  return (
    <div className="font-poppins">
      {/* Main Title */}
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
            <h1 className="text-2xl md:text-4xl lg:text-6xl font-unbounded font-semibold text-white">Contribution</h1>
          </div>
        </div>
      </header>

      <div className="w-full px-4 md:px-8 lg:px-24 py-4 md:py-8 bg-white">
        {/* WHY WE CHOSE OUR iGEM PROJECT SECTION */}
        <section className="mb-16 md:mb-20">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-3xl md:text-4xl font-unbounded font-semibold text-primary mb-4">Why We Chose Our iGEM Project?</h2>
            <div className="w-24 md:w-32 h-1 bg-primary mx-auto mb-6 rounded-full"></div>
          </div>
          
          <div className="bg-white rounded-2xl p-6 md:p-8 shadow-2xl border border-gray-100">
            <p className="text-base md:text-lg leading-relaxed font-poppins text-primary/90">
              We chose pulmonary surfactant as our project because of its great potential and the significant opportunities it offers. We believe it has not yet been sufficiently explored and that it can lay the foundation for future teams to further develop our idea. Beyond being innovative in many respects, we also consider it to have a major environmental, humanitarian, and health impact. Our goal is to reduce socioeconomic barriers so that this treatment becomes accessible to everyone and has a meaningful effect on people's health. Although pulmonary surfactant is a scientifically supported therapy, research is still underway regarding its applications in various treatments and its role in multiple pathologies. In addition, we aim to follow the 3R principles (replace, reduce, refine), thus contributing to a positive environmental impact by reducing the number of animals used in the conventional production of pulmonary surfactant.
            </p>
          </div>
        </section>

        {/* DOCUMENTED CONTRIBUTIONS SECTION */}
        <section className="mb-16 md:mb-20">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-3xl md:text-4xl font-unbounded font-semibold text-primary mb-4">Documented Contributions for Future Teams</h2>
            <div className="w-24 md:w-32 h-1 bg-primary mx-auto mb-6 rounded-full"></div>
          </div>
          
          <div className="bg-white rounded-2xl p-6 md:p-8 shadow-2xl border border-gray-100">
            <p className="text-base md:text-lg leading-relaxed font-poppins text-primary/90">
              Our team made a useful contribution to future iGEM teams by creating six new Parts in the Registry: three Basic Parts and three Composite Parts. These contributions are clearly documented in the Registry with detailed Part Documentation, including design rationale, characterization data, and potential applications. By expanding the availability of well-documented Parts, we aim to support future teams in building upon our work and advancing their own synthetic biology projects.
            </p>
          </div>
        </section>

        {/* OUR NEW PARTS SECTION */}
        <section className="mb-16 md:mb-20">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-3xl md:text-4xl font-unbounded font-semibold text-primary mb-4">Our New Parts</h2>
            <div className="w-24 md:w-32 h-1 bg-primary mx-auto mb-6 rounded-full"></div>
          </div>

          {/* SIMPLE PARTS */}
          <div className="mb-12">
            <h3 className="text-2xl md:text-3xl font-unbounded font-semibold text-primary mb-6 border-b-2 border-primary pb-2">
              Simple Parts
            </h3>
            
            {/* Desktop Table View */}
            <div className="hidden lg:block overflow-x-auto">
              <table className="w-full bg-white border border-gray-200 rounded-lg shadow-sm">
                <thead className="bg-primary text-white">
                  <tr>
                    <th className="px-4 py-3 text-left font-semibold">Accession Number</th>
                    <th className="px-4 py-3 text-left font-semibold">Part Type</th>
                    <th className="px-4 py-3 text-left font-semibold">Length</th>
                    <th className="px-4 py-3 text-left font-semibold">Status</th>
                    <th className="px-4 py-3 text-left font-semibold">Description</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="px-4 py-3 font-mono text-sm">BBa_25AZCCPH</td>
                    <td className="px-4 py-3">SP-A (pulmonary surfactant A protein) coding sequence</td>
                    <td className="px-4 py-3">833 kb</td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs font-semibold">Registered</span>
                    </td>
                    <td className="px-4 py-3 text-sm text-primary/80">
                      SP-A is the most abundant hydrophilic collectin of pulmonary surfactant, encoded by the SFTPA1 and SFTPA2 paralogs at 10q22–q23. Its proximal promoters integrate signals from NKX2-1/TTF-1, FOXA/HNF-3, C/EBP, SP1, and AP-1. Its calcium-dependent CRD domain allows it to recognize carbohydrates from pathogens, promoting their binding to receptors such as SP-R210 and calreticulin/CD91 to activate phagocytosis. By interacting with PAMPs and TLR2/TLR4/CD14, it modulates immune signaling towards anti-inflammatory profiles, decreasing the activation of NF-κB/AP-1, TNF-α, and NADPH oxidase. In type II pneumocytes, it regulates lamellar body dynamics.
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="px-4 py-3 font-mono text-sm">BBa_25V3PXG4</td>
                    <td className="px-4 py-3">SP-B (pulmonary surfactant B protein) coding sequence</td>
                    <td className="px-4 py-3">1143 kb</td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs font-semibold">Registered</span>
                    </td>
                    <td className="px-4 py-3 text-sm text-primary/80">
                      SP-B is a highly hydrophobic protein critical for the biophysical function of pulmonary surfactant, encoded by SFTPB at 2p11.2. Its precursor (~381 aa, ~42 kDa) undergoes sequential proteolytic cleavage and partial glycosylation within lamellar bodies of type II pneumocytes to yield the mature ~79-aa (~8–9 kDa) peptide. Structurally, SP-B is rich in amphipathic α-helices that facilitate insertion into lipid bilayers and the alveolar phospholipid monolayer, promoting lateral diffusion and redistribution of dipalmitoylphosphatidylcholine (DPPC). It interacts cooperatively with SP-C, stabilizing the film under cyclic compression-expansion and modulating viscoelastic properties. At the molecular level, SP-B binds anionic phospholipids and surfactant-associated proteins, forming transient lipid–protein complexes essential for film spreading.
                    </td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="px-4 py-3 font-mono text-sm">BBa_259K8CUB</td>
                    <td className="px-4 py-3">SP-C (pulmonary surfactant C protein) coding sequence</td>
                    <td className="px-4 py-3">602 kb</td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs font-semibold">Registered</span>
                    </td>
                    <td className="px-4 py-3 text-sm text-primary/80">
                      SP-C is one of the most hydrophobic peptides in biology, encoded by SFTPC at 8p21. The 197-aa precursor (proSP-C) is proteolytically processed in lamellar bodies to yield a mature ~35-aa (~4 kDa) transmembrane α-helix, which is virtually insoluble in water. Molecularly, the α-helical conformation embeds parallel to the acyl chains of DPPC, enhancing packing and stabilizing the alveolar monolayer against surface tension collapse. SP-C dynamically promotes phospholipid reorganization during respiratory cycles, contributing to film elasticity and rapid spread. SP-C also serves as a molecular model for studying protein misfolding, amyloidogenesis, and membrane–protein interactions.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Mobile Card View */}
            <div className="lg:hidden space-y-4">
              {/* SP-A Card */}
              <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
                <div className="flex flex-col space-y-3">
                  <div className="flex justify-between items-start">
                    <div className="font-mono text-sm font-semibold text-primary">BBa_25AZCCPH</div>
                    <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs font-semibold">Registered</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-primary mb-1">SP-A (pulmonary surfactant A protein) coding sequence</h4>
                    <p className="text-sm text-primary/60 mb-2">Length: 833 kb</p>
                    <p className="text-sm text-primary/80">
                      SP-A is the most abundant hydrophilic collectin of pulmonary surfactant, encoded by the SFTPA1 and SFTPA2 paralogs at 10q22–q23. Its proximal promoters integrate signals from NKX2-1/TTF-1, FOXA/HNF-3, C/EBP, SP1, and AP-1. Its calcium-dependent CRD domain allows it to recognize carbohydrates from pathogens, promoting their binding to receptors such as SP-R210 and calreticulin/CD91 to activate phagocytosis.
                    </p>
                  </div>
                </div>
              </div>

              {/* SP-B Card */}
              <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
                <div className="flex flex-col space-y-3">
                  <div className="flex justify-between items-start">
                    <div className="font-mono text-sm font-semibold text-primary">BBa_25V3PXG4</div>
                    <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs font-semibold">Registered</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-primary mb-1">SP-B (pulmonary surfactant B protein) coding sequence</h4>
                    <p className="text-sm text-primary/60 mb-2">Length: 1143 kb</p>
                    <p className="text-sm text-primary/80">
                      SP-B is a highly hydrophobic protein critical for the biophysical function of pulmonary surfactant, encoded by SFTPB at 2p11.2. Its precursor (~381 aa, ~42 kDa) undergoes sequential proteolytic cleavage and partial glycosylation within lamellar bodies of type II pneumocytes to yield the mature ~79-aa (~8–9 kDa) peptide.
                    </p>
                  </div>
                </div>
              </div>

              {/* SP-C Card */}
              <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
                <div className="flex flex-col space-y-3">
                  <div className="flex justify-between items-start">
                    <div className="font-mono text-sm font-semibold text-primary">BBa_259K8CUB</div>
                    <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs font-semibold">Registered</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-primary mb-1">SP-C (pulmonary surfactant C protein) coding sequence</h4>
                    <p className="text-sm text-primary/60 mb-2">Length: 602 kb</p>
                    <p className="text-sm text-primary/80">
                      SP-C is one of the most hydrophobic peptides in biology, encoded by SFTPC at 8p21. The 197-aa precursor (proSP-C) is proteolytically processed in lamellar bodies to yield a mature ~35-aa (~4 kDa) transmembrane α-helix, which is virtually insoluble in water.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* COMPOSITE PARTS */}
          <div className="mb-12">
            <h3 className="text-2xl md:text-3xl font-unbounded font-semibold text-primary mb-6 border-b-2 border-primary pb-2">
              Composite Parts
            </h3>
            
            {/* Desktop Table View */}
            <div className="hidden lg:block overflow-x-auto">
              <table className="w-full bg-white border border-gray-200 rounded-lg shadow-sm">
                <thead className="bg-primary text-white">
                  <tr>
                    <th className="px-4 py-3 text-left font-semibold">Accession Number</th>
                    <th className="px-4 py-3 text-left font-semibold">Part Type</th>
                    <th className="px-4 py-3 text-left font-semibold">Length</th>
                    <th className="px-4 py-3 text-left font-semibold">Status</th>
                    <th className="px-4 py-3 text-left font-semibold">Description</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="px-4 py-3 font-mono text-sm">BBa_25VKTGER</td>
                    <td className="px-4 py-3">SP-A under System-inducible</td>
                    <td className="px-4 py-3">2373 kb</td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs font-semibold">Registered</span>
                    </td>
                    <td className="px-4 py-3 text-sm text-primary/80">
                      Encodes human surfactant protein A (SP-A) under the methanol-inducible AOX1 promoter. The α-factor signal peptide directs secretion of the protein into the extracellular medium. The cMYC and 6×His tags allow detection and purification. Transcription is terminated by the AOX1 terminator. Upon methanol induction, Pichia pastoris expresses and secretes SP-A for downstream functional or biochemical assays.
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="px-4 py-3 font-mono text-sm">BBa_25EWPOZO</td>
                    <td className="px-4 py-3">SP-B under System-inducible</td>
                    <td className="px-4 py-3">2690 kb</td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs font-semibold">Registered</span>
                    </td>
                    <td className="px-4 py-3 text-sm text-primary/80">
                      Encodes human surfactant protein B (SP-B) under the methanol-inducible AOX1 promoter. The α-factor signal peptide directs secretion of the protein into the extracellular medium. The cMYC and 6×His tags allow detection and purification. Transcription is terminated by the AOX1 terminator. Upon methanol induction, Pichia pastoris expresses and secretes SP-B for downstream functional or biochemical assays.
                    </td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="px-4 py-3 font-mono text-sm">BBa_25I6WLL2</td>
                    <td className="px-4 py-3">SP-C under System-inducible</td>
                    <td className="px-4 py-3">2140 kb</td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs font-semibold">Registered</span>
                    </td>
                    <td className="px-4 py-3 text-sm text-primary/80">
                      Encodes human surfactant protein C (SP-C) under the methanol-inducible AOX1 promoter. The α-factor signal peptide directs secretion of the protein into the extracellular medium. The cMYC and 6×His tags allow detection and purification. Transcription is terminated by the AOX1 terminator. Upon methanol induction, Pichia pastoris expresses and secretes SP-C for downstream functional or biochemical assays.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Mobile Card View */}
            <div className="lg:hidden space-y-4">
              {/* SP-A Card */}
              <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
                <div className="flex flex-col space-y-3">
                  <div className="flex justify-between items-start">
                    <div className="font-mono text-sm font-semibold text-primary">BBa_25VKTGER</div>
                    <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs font-semibold">Registered</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-primary mb-1">SP-A under System-inducible</h4>
                    <p className="text-sm text-primary/60 mb-2">Length: 2373 kb</p>
                    <p className="text-sm text-primary/80">
                      Encodes human surfactant protein A (SP-A) under the methanol-inducible AOX1 promoter. The α-factor signal peptide directs secretion of the protein into the extracellular medium. The cMYC and 6×His tags allow detection and purification.
                    </p>
                  </div>
                </div>
              </div>

              {/* SP-B Card */}
              <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
                <div className="flex flex-col space-y-3">
                  <div className="flex justify-between items-start">
                    <div className="font-mono text-sm font-semibold text-primary">BBa_25EWPOZO</div>
                    <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs font-semibold">Registered</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-primary mb-1">SP-B under System-inducible</h4>
                    <p className="text-sm text-primary/60 mb-2">Length: 2690 kb</p>
                    <p className="text-sm text-primary/80">
                      Encodes human surfactant protein B (SP-B) under the methanol-inducible AOX1 promoter. The α-factor signal peptide directs secretion of the protein into the extracellular medium. The cMYC and 6×His tags allow detection and purification.
                    </p>
                  </div>
                </div>
              </div>

              {/* SP-C Card */}
              <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
                <div className="flex flex-col space-y-3">
                  <div className="flex justify-between items-start">
                    <div className="font-mono text-sm font-semibold text-primary">BBa_25I6WLL2</div>
                    <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs font-semibold">Registered</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-primary mb-1">SP-C under System-inducible</h4>
                    <p className="text-sm text-primary/60 mb-2">Length: 2140 kb</p>
                    <p className="text-sm text-primary/80">
                      Encodes human surfactant protein C (SP-C) under the methanol-inducible AOX1 promoter. The α-factor signal peptide directs secretion of the protein into the extracellular medium. The cMYC and 6×His tags allow detection and purification.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

import { useState } from 'react';
import SPADocumentation from '../components/parts/SPADocumentation';
import SPBDocumentation from '../components/parts/SPBDocumentation';
import SPCDocumentation from '../components/parts/SPCDocumentation';
import CompositePartsDocumentation from '@/components/parts/CompositePartsDocumentation';


export function Parts() {
  const [activeTab, setActiveTab] = useState<'overview' | 'spa' | 'spb' | 'spc' | 'composite'>('overview');

  const parts = [
    {
      accession: "BBa_K431007",
      type: "Promoter",
      length: 940,
      status: "",
      description:
        "Alcohol Oxidase 1 promoter. Pichia pastoris initially gained attention as an expression system after recognition of its methylotrophic capabilities and the high levels of alcohol oxidase (AOX) present when induced by methanol. By isolating the promoter (PAOX1) responsible for AOX1 production, this system can be utilized to obtain high yields of heterologous protein. The promoter provides not only high expression but very tight regulation as well. Vectors providing protein expression under the control of PAOX1 are the primary system used for P. pastoris.",
    },
    {
      accession: "BBa_K1800001",
      type: "Secretion Signal",
      length: 267,
      status: "",
      description:
        "Alpha-Factor Secretion Signal. The factor secretion signal is a N-terminal secretion signal from S. cerevisiae alpha factor intended to be used to create fusion proteins.",
    },
    {
      accession: "BBa_T2008",
      type: "Tag",
      length: 30,
      status: "",
      description:
        "c-Myc special internal domain (EQKLISEEDL). This is a c-Myc tag special internal domain designed to be within a protein. c-Myc tags are a type of affinity tag that can be used to purify and/or measure the quantity of proteins.",
    },
    {
      accession: "BBa_K3630006",
      type: "Tag",
      length: 18,
      status: "",
      description:
        "A polyhistidine-tag is an amino acid motif in proteins that typically consists of at least six histidine (His) residues, often at the N- or C-terminus of the protein.",
    },
    {
      accession: "BBa_K3196026",
      type: "Terminator",
      length: 247,
      status: "",
      description:
        "AOX1 Terminator. A Terminator used to terminate transcription. The Terminator is derived from the AOX gene of Pichia pastoris.",
    },
    {
      accession: "BBa_25AZCCPH",
      type: "SP-A (pulmonary surfactant A protein) coding sequence",
      length: 833,
      status: "",
      description: 
        "SP-A is the most abundant hydrophilic collectin of pulmonary surfactant, encoded by the SFTPA1 and SFTPA2 paralogs at 10q22–q23. Its proximal promoters integrate signals from NKX2-1/TTF-1, FOXA/HNF-3, C/EBP, SP1, and AP-1. Its calcium-dependent CRD domain allows it to recognize carbohydrates from pathogens, promoting their binding to receptors such as SP-R210 and calreticulin/CD91 to activate phagocytosis. By interacting with PAMPs and TLR2/TLR4/CD14, it modulates immune signaling towards anti-inflammatory profiles, decreasing the activation of NF-κB/AP-1, TNF-α, and NADPH oxidase. In type II pneumocytes, it regulates lamellar body dynamics.",
    },
    {
      accession: "BBa_25V3PXG4",
      type: "SP-B (pulmonary surfactant B protein) coding sequence",
      length: 1143,
      status: "",
      description:
        "SP-B is a highly hydrophobic protein critical for the biophysical function of pulmonary surfactant, encoded by SFTPB at 2p11.2. Its precursor (~381 aa, ~42 kDa) undergoes sequential proteolytic cleavage and partial glycosylation within lamellar bodies of type II pneumocytes to yield the mature ~79-aa (~8–9 kDa) peptide. Structurally, SP-B is rich in amphipathic α-helices that facilitate insertion into lipid bilayers and the alveolar phospholipid monolayer, promoting lateral diffusion and redistribution of dipalmitoylphosphatidylcholine (DPPC). It interacts cooperatively with SP-C, stabilizing the film under cyclic compression-expansion and modulating viscoelastic properties. At the molecular level, SP-B binds anionic phospholipids and surfactant-associated proteins, forming transient lipid–protein complexes essential for film spreading.",
    },
    {
      accession: "BBa_259K8CUB",
      type: "SP-C (pulmonary surfactant C protein) coding sequence",
      length: 602,
      status: "",
      description:
        "SP-C is one of the most hydrophobic peptides in biology, encoded by SFTPC at 8p21. The 197-aa precursor (proSP-C) is proteolytically processed in lamellar bodies to yield a mature ~35-aa (~4 kDa) transmembrane α-helix, which is virtually insoluble in water. Molecularly, the α-helical conformation embeds parallel to the acyl chains of DPPC, enhancing packing and stabilizing the alveolar monolayer against surface tension collapse. SP-C dynamically promotes phospholipid reorganization during respiratory cycles, contributing to film elasticity and rapid spread. SP-C also serves as a molecular model for studying protein misfolding, amyloidogenesis, and membrane–protein interactions.",
    },
  ];

  return (
    <div className="max-w-6xl mx-auto mt-24 mb-20">
      <h1 className="font-Poppins mb-6 text-center text-4xl font-bold text-primary">Parts</h1>
      
      {/* Navigation Tabs */}
      <div className="mb-8">
        <div className="flex justify-center">
          <div className="bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setActiveTab('overview')}
              className={`px-6 py-2 rounded-md font-medium transition-colors ${
                activeTab === 'overview'
                  ? 'bg-white text-primary shadow-sm'
                  : 'text-gray-600 hover:text-primary'
              }`}
            >
              Overview
            </button>
            <button
              onClick={() => setActiveTab('spa')}
              className={`px-6 py-2 rounded-md font-medium transition-colors ${
                activeTab === 'spa'
                  ? 'bg-white text-primary shadow-sm'
                  : 'text-gray-600 hover:text-primary'
              }`}
            >
              SP-A Documentation
            </button>
            <button
              onClick={() => setActiveTab('spb')}
              className={`px-6 py-2 rounded-md font-medium transition-colors ${
                activeTab === 'spb'
                  ? 'bg-white text-primary shadow-sm'
                  : 'text-gray-600 hover:text-primary'
              }`}
            >
              SP-B Documentation
            </button>
            <button
              onClick={() => setActiveTab('spc')}
              className={`px-6 py-2 rounded-md font-medium transition-colors ${
                activeTab === 'spc'
                  ? 'bg-white text-primary shadow-sm'
                  : 'text-gray-600 hover:text-primary'
              }`}
            >
              SP-C Documentation
            </button>
            <button
              onClick={() => setActiveTab('composite')}
              className={`px-6 py-2 rounded-md font-medium transition-colors ${
                activeTab === 'composite'
                  ? 'bg-white text-primary shadow-sm'
                  : 'text-gray-600 hover:text-primary'
              }`}
            >
              Composite parts
            </button>
          </div>
        </div>
      </div>

      {/* Content based on active tab */}
      {activeTab === 'overview' && (
        <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-md">
          <table className="w-full text-xs md:text-sm min-w-[800px] table-fixed">
            {/* Encabezado con degradado */}
            <thead className="bg-gradient-to-r from-primary to-blue-900 text-white">
              <tr>
                <th className="p-2 md:p-3 text-center font-semibold w-[120px]">Accession Number</th>
                <th className="p-2 md:p-3 text-center font-semibold w-[100px]">Part Type</th>
                <th className="p-2 md:p-3 text-center font-semibold w-[80px]">Length</th>
                <th className="p-2 md:p-3 text-center font-semibold w-[80px]">Status</th>
                <th className="p-2 md:p-3 text-center font-semibold w-auto">Description</th>
              </tr>
            </thead>

            {/* Cuerpo de la tabla */}
            <tbody>
              {parts.map((part, index) => (
                <tr key={index} className="border-t transition-colors hover:bg-blue-50">
                  <td className="p-2 md:p-3 text-center font-semibold text-gray-800 text-xs md:text-sm break-words">{part.accession}</td>
                  <td className="p-2 md:p-3 text-center text-gray-600 text-xs md:text-sm break-words">{part.type}</td>
                  <td className="p-2 md:p-3 text-center text-xs md:text-sm">{part.length}</td>
                  <td className="p-2 md:p-3 text-center text-gray-500 italic text-xs md:text-sm">{part.status}</td>
                  <td className="p-2 md:p-3 text-justify leading-relaxed text-gray-700 text-xs md:text-sm break-words">
                    {part.description}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'spa' && <SPADocumentation />}
      {activeTab === 'spb' && <SPBDocumentation />}
      {activeTab === 'spc' && <SPCDocumentation />}
      {activeTab === 'composite' && <CompositePartsDocumentation />}
    </div>
  );
}

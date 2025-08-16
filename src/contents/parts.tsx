export function Parts() {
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
        "A polyhistidine-tag is an amino acid motif in proteins that typically consists of at least six histidine (His) residues, often at the N- or C-terminus of the protein...",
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
      accession: "– (a registrar)",
      type: "Codificante SP-A",
      length: 833,
      status: "",
      description: "",
    },
    {
      accession: "–",
      type: "Codificante SP-B",
      length: 1143,
      status: "",
      description: "",
    },
    {
      accession: "–",
      type: "Codificante SP-C",
      length: 602,
      status: "",
      description: "",
    },
  ];

  return (
    <div className="max-w-6xl mx-auto mt-24">
      <h1 className="font-Poppins mb-6 text-center text-4xl font-bold text-primary">Parts</h1>
      
      <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-md">
        <table className="w-full text-sm">
          {/* Encabezado con degradado */}
          <thead className="bg-gradient-to-r from-primary to-blue-900 text-white">
            <tr>
              <th className="p-3 text-center font-semibold">Accession Number</th>
              <th className="p-3 text-center font-semibold">Part Type</th>
              <th className="p-3 text-center font-semibold">Length</th>
              <th className="p-3 w-20 text-center font-semibold">Status</th>
              <th className="p-3 text-center font-semibold">Description</th>
            </tr>
          </thead>

          {/* Cuerpo de la tabla */}
          <tbody>
            {parts.map((part, index) => (
              <tr key={index} className="border-t transition-colors hover:bg-blue-50">
                <td className="p-3 text-center font-semibold text-gray-800">{part.accession}</td>
                <td className="p-3 text-center text-gray-600">{part.type}</td>
                <td className="p-3 text-center">{part.length}</td>
                <td className="p-3 text-center text-gray-500 italic">{part.status}</td>
                <td className="p-3 text-justify leading-relaxed text-gray-700">
                  {part.description}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

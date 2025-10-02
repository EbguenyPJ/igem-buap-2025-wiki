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
    figure6: "https://static.igem.wiki/teams/5575/bitacola/fi6.webp",
    figure7: "https://static.igem.wiki/teams/5575/bitacola/fi7.webp",
    figure8: "https://static.igem.wiki/teams/5575/bitacola/f8.webp",
    figure9: "https://static.igem.wiki/teams/5575/bitacola/fi9-one-percent-agarose-gel-showing-the-bands-corresponding-to-plasmids-ppicz-a-and-c-digested-with-ecori.webp",
    figure10: "https://static.igem.wiki/teams/5575/bitacola/fi9-one-percent-agarose-gel-showing-the-bands-corresponding-to-plasmids-ppicz-a-and-c-digested-with-ecori.webp",
    figure11: "https://static.igem.wiki/teams/5575/bitacola/fi11-post-transformation-results-in-pichia-pastoris.webp"
  };

  const notebookEntries = [
    {
      date: "Tuesday, August 5th, 2025",
      title: "YPD Media Preparation",
      content: "Liquid and agar YPD media were prepared for Pichia pastoris culturing using the following concentrations:",
      details: [
        "YPD Components (for 1 L):",
        "• Yeast extract: 10 g (1%)",
        "• Peptone: 20 g (2%)",
        "• Dextrose: 20 g (2%)",
        "• Bacteriological agar: 15 g (1.5%) only for the plates"
      ],
      image: images.figure1,
      imageCaption: "Figure 1. Visualization of Pichia pastoris after Gram staining. A) Pichia pastoris X-33, B) Pichia pastoris KM71. Both strains appear Gram positive (taking on a violet/blue color) with the appearance of oval/elongated cells grouped in clusters or aggregates."
    },
    {
      date: "Wednesday, August 6th, 2025",
      title: "E. coli Recovery and LB Medium Preparation",
      content: "150 ml of LB medium were prepared and used for the recovery of Escherichia coli TOP10, which was previously used for the storage and clonation of the pPICZα A and C plasmids.",
      details: [
        "• Four tubes with 10ml of LB were inoculated (two of them with Zeocin 100µg/mL) with E. coli TOP10 harboring pPICZα A and pPICZα C",
        "• The tubes were incubated at 37°C at 150 rpm",
        "• LB plates with Zeocin (100 µg/mL) were prepared"
      ],
      image: images.figure2,
      imageCaption: "Figure 2. Colonies of E. coli TOP10 carrying pPICZα A. Proper growth of E. coli TOP10 with the pPICZαA vector is observed under Zeocin selection."
    },
    {
      date: "Thursday, August 7th, 2025",
      title: "Plasmid Extraction and Cryopreservation",
      content: "After 18 hours of incubation, the tubes were examined. The turbidity of the medium indicated cellular growth despite the presence of the antibiotic, confirming that the plasmids pPICZα A and C are still maintained.",
      details: [
        "• Extraction of the pPICZα A and C plasmids was performed using the EZ-10 Spin Column DNA Minipreps Kit (BS413)",
        "• Two 50 µL tubes were obtained, one with the A plasmid and the other with the C plasmid",
        "• 2 mL of inoculum were pelleted for cryopreservation in 1 mL of LB medium + 15% glycerol and stored at -70 °C"
      ],
      image: images.figure3,
      imageCaption: "Figure 3. Colonies of E. coli TOP10 carrying pPICZα C. Proper growth of E. coli TOP10 with the pPICZαC vector is observed under Zeocin selection."
    },
    {
      date: "Monday, August 11th, 2025",
      title: "Agarose Gel Electrophoresis",
      content: "A 1% agarose gel was prepared to compare the presence and integrity of the pPICZα A and C plasmids. The gel was run for 45 minutes at 90 V.",
      details: [
        "• Plasmid integrity was confirmed, but residual RNA was observed",
        "• It was decided to add RNAse to all subsequent enzymatic digestions"
      ],
      image: images.figure4,
      imageCaption: "Figure 4. 1% agarose gel with pPICZα A and pPICZα C corresponding bands. Intact preparations with a trace of RNA."
    },
    {
      date: "Friday, August 15th, 2025",
      title: "EcoRI Enzymatic Digestion",
      content: "Enzymatic digestion was performed using the EcoRI FastDigest enzyme (from Thermo Scientific) on the pPICZα A and C plasmids.",
      details: [
        "Reaction mix preparation:",
        "• Plasmid: 1.5 uL to 1 μL/mL",
        "• Buffer 10x: 2 μL",
        "• RNAse: 0.2 μL",
        "• EcoRI: 0.3 μL",
        "• Nuclease free water: 16.1 μL",
        "• Incubation: 37°C for 20 minutes"
      ],
      image: images.figure5,
      imageCaption: "Figure 5. 1% agarose gel showing the corresponding bands of the pPICZα A AND C plasmids both digested with EcoRI and maintained integer."
    },
    {
      date: "Tuesday, August 12th, 2025",
      title: "Plasmid Quantification",
      content: "The quantification of plasmids was performed on a nanophotometer, obtaining the following results:",
      details: [
        "The quantification was performed using a nanophotometer to assess plasmid purity and concentration."
      ],
      tables: [
        {
          title: "Plasmid Quantification Results",
          headers: ["Sample", "A260/A280", "A260/230", "Concentration"],
          rows: [
            ["pPICZα A", "2.027", "2.064", "112 ng/μL"],
            ["pPICZα C", "2.028", "1.986", "146 ng/μL"]
          ]
        }
      ]
    },
    {
      date: "Monday, August 18th, 2025",
      title: "TBE Buffer and Media Preparation",
      content: "TBE 5X was prepared. To prepare 1 L the following amounts were used:",
      details: [
        "TBE 5X Components:",
        "• Sterilized distilled water: 1 L",
        "• Tris base: 54 g",
        "• Boric Acid: 27.5 g",
        "• EDTA 0.5 M (pH 8.0): 20 mL",
        "",
        "Additional media prepared:",
        "• YPD agar with Zeocin at 100 μg/mL",
        "• YPD with Zeocin at 100 μg/mL (250 mL)",
        "• YPD for pre-inoculation (30 mL for tubes)"
      ]
    },
    {
      date: "Wednesday, August 20th, 2025",
      title: "Plasmid Extraction and Gel Verification",
      content: "An inoculum of E. coli TOP10 harboring the pPICZα A and C plasmids was prepared for subsequent plasmid extraction.",
      details: [
        "• Two 10 ml tubes of LB medium were inoculated with A or C vector at 100 µg/mL",
        "• Plasmid DNA was extracted using EZ-10 Spin Column DNA Kit Minipreps",
        "• Four 50 µl tubes of purified plasmid DNA were obtained",
        "• A 1% agarose gel was run to verify plasmid identity"
      ],
      image: images.figure6,
      imageCaption: "Figure 6. One-percent agarose gel electrophoresis of plasmid minipreps. Four purified plasmid DNA samples were loaded: pPICZα A (Tube 1 and Tube 2) and pPICZα C (Tube 1 and Tube 2)."
    },
    {
      date: "Friday, August 22nd, 2025",
      title: "XbaI Digestion",
      content: "Digestion of the pPICZα A and pPICZα C plasmids was carried out with XbaI FastDigest (Thermo Scientific).",
      details: [
        "Reaction mix preparation:",
        "• Plasmid: 1.5 μL to 1 μg/mL",
        "• Buffer 10x: 2 μL",
        "• RNAse: 0.2 μL",
        "• XbaI: 0.2 μL",
        "• Nuclease free water: 16.1 μL",
        "• Incubation: 37°C for 20 minutes"
      ],
      image: images.figure7,
      imageCaption: "Figure 7. Validation by 1% agarose gel electrophoresis of the rapid digestion with XbaI (FastDigest, Thermo Scientific) of purified pPICZα A and pPICZα C vectors."
    },
    {
      date: "Monday, August 25th, 2025",
      title: "YPD Medium and Plasmid Quantification",
      content: "250 mL of YPD medium was prepared in two flasks, one with 150ml and one with 100 mL.",
      details: [
        "YPD Medium Components:",
        "• Distilled water: 100 mL / 150 mL",
        "• Yeast extract: 1 g / 1.5 g",
        "• Peptone: 2 g / 3 g",
        "• Dextrose: 2 g / 3 g"
      ],
      tables: [
        {
          title: "Plasmid Quantification Results",
          headers: ["Vector", "260/280 ratio", "260/230 ratio", "Concentration"],
          rows: [
            ["pPICZα A tube 1", "2.060", "2.283", "137 ng/μL"],
            ["pPICZα A tube 2", "1.943", "1.161", "306 ng/μL"],
            ["pPICZα C tube 1", "1.850", "1.267", "197 ng/μL"],
            ["pPICZα C tube 2", "1.921", "1.943", "85.3 ng/μL"]
          ]
        }
      ]
    },
    {
      date: "Tuesday, August 26th, 2025",
      title: "P. pastoris Inoculation",
      content: "P. pastoris X-33 y KM71 was inoculated, each one with 50 mL of YPD, and the incubation was settled at 30 °C and 130 rpm at 19:00 h."
    },
    {
      date: "Wednesday, August 27th, 2025",
      title: "OD600 Measurements and Transformation",
      content: "After 13 hours of incubation, an initial OD600 reading was taken from a 1:10 dilution.",
      details: [
        "• Competent cells of Pichia pastoris X-33 and KM71 were prepared with LiCl",
        "• Transformation was performed using pPICZα A and C plasmids digested with XbaI",
        "• Cells were incubated at 30°C for 36 hours"
      ],
      tables: [
        {
          title: "First OD600 Measurement Results",
          headers: ["Sample", "Optic density X10", "Optic density"],
          rows: [
            ["P. pastoris KM-71", "0.018", "0.18"],
            ["P. pastoris X-33", "0.044", "0.44"]
          ]
        },
        {
          title: "Second OD600 Measurement Results",
          headers: ["Sample", "Optic density X10", "Optic density"],
          rows: [
            ["P. pastoris KM-71", "0.055", "0.55"],
            ["P. pastoris X-33", "0.076", "0.76"]
          ]
        }
      ],
      image: images.figure8,
      imageCaption: "Figure 8. Post‑transformation results of Pichia pastoris. (A) P. pastoris KM71 after 36 hours of incubation. Successful transformation with the pPICZα A vector digested with XbaI. (B) P. pastoris X-33 after 36 hours of incubation."
    },
    {
      date: "Thursday, August 28th, 2025",
      title: "Successful Transformation Confirmation",
      content: "Successful transformation of the two P. pastoris strains was achieved using the XbaI digested empty plasmid."
    },
    {
      date: "Monday, September 1st, 2025",
      title: "EcoRI Digestion for Second Transformation",
      content: "Digestion of the pPICZα A and C plasmids was performed using the EcoRI FastDigest enzyme (from Thermo Scientific).",
      details: [
        "Reaction mix preparation:",
        "pPICZα A:",
        "• Buffer 10x: 2 μL",
        "• EcoRI: 0.3 μL",
        "• Plasmid: 7.3 μL to 1 μL/mL",
        "• Nuclease free water: 10.4 μL",
        "",
        "pPICZα C:",
        "• Buffer 10x: 2 μL",
        "• EcoRI: 0.3 μL",
        "• Plasmid: 5.1 μL to 1 μL/mL",
        "• Nuclease free water: 12.6 μL",
        "",
        "• Incubation: 37°C for 15 minutes"
      ],
      image: images.figure9,
      imageCaption: "Figure 9. One-percent agarose gel showing the bands corresponding to plasmids pPICZα A and C digested with EcoRI."
    },
    {
      date: "Tuesday, September 2nd, 2025",
      title: "OD600 Measurements and X-33 Transformation",
      content: "After 16 hours of incubation, the first OD600 measurement was taken. A 1:10 dilution was prepared for each strain.",
      details: [
        "• Because KM71 strain had high optical density, only X-33 strain was used",
        "• P. pastoris X-33 competent cells were prepared with LiCl",
        "• Transformation was performed using EcoRI-digested pPICZα A plasmid"
      ],
      tables: [
        {
          title: "First OD600 Measurement Results",
          headers: ["Sample", "Measurement", "X10"],
          rows: [
            ["KM-71", "0.043", "0.43"],
            ["X-33", "0.093", "0.93"]
          ]
        },
        {
          title: "Second OD600 Measurement Results",
          headers: ["Sample", "Measurement", "X10"],
          rows: [
            ["KM-71", "0.340", "3.4"],
            ["X-33", "0.100", "1.00"]
          ]
        }
      ],
      image: images.figure10,
      imageCaption: "Figure 10. 1% agarose gel showing the analysis of the pPICZα C plasmid under digested and intact conditions."
    },
    {
      date: "Wednesday, September 3rd, 2025",
      title: "Final Transformation Success",
      content: "The insertion of the empty vector digested by EcoRI in Pichia pastoris X-33 was performed successfully.",
      image: images.figure11,
      imageCaption: "Figure 11. Posttransformation results in Pichia pastoris. After 24 hours of incubation, colonies are observed for the strain P. pastoris X33, indicating a successful transformation using the pPICZα A vector previously digested with the restriction enzyme EcoRI."
    }
  ];

  return (
    <><div className="space-y-8">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-6 rounded-lg border-l-4 border-indigo-500">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">iGEM BUAP - Puebla #5575</h2>
        <h3 className="text-2xl font-semibold text-gray-700 mb-2">Digital Lab Notebook</h3>
        <p className="text-lg text-gray-600">Chronological record of laboratory activities and experimental procedures</p>
      </div>

      {/* Timeline */}
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <h3 className="text-2xl font-semibold text-gray-800 mb-6 flex items-center">
          <span className="w-2 h-8 bg-indigo-500 rounded-full mr-3"></span>
          Laboratory Timeline
        </h3>

        <div className="space-y-6">
          {notebookEntries.map((entry, index) => (
            <div key={index} className="border-l-4 border-indigo-200 pl-6 pb-6 relative">
              <div className="absolute -left-2 top-0 w-4 h-4 bg-indigo-500 rounded-full"></div>

              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="flex justify-between items-start mb-3">
                  <h4 className="text-lg font-semibold text-gray-800">{entry.title}</h4>
                  <span className="text-sm text-indigo-600 font-medium bg-indigo-100 px-3 py-1 rounded-full">
                    {entry.date}
                  </span>
                </div>

                <p className="text-gray-700 mb-3">{entry.content}</p>

                {entry.details && (
                  <div className="mb-4">
                    {entry.details.map((detail, detailIndex) => {
                      // Check if this detail line contains table data (has | separator)
                      if (detail.includes('|') && !detail.startsWith('•')) {
                        return null; // Skip table rows, they'll be handled separately
                      }
                      return (
                        <p key={detailIndex} className="text-sm text-gray-600 mb-1">
                          {detail}
                        </p>
                      );
                    })}

                    {/* Render tables if present */}
                    {entry.tables && entry.tables.map((table, tableIndex) => (
                      <div key={tableIndex} className="mt-4">
                        <h5 className="text-lg font-semibold text-gray-800 p-4 bg-gray-50 border-b">{table.title}</h5>
                        <div className="overflow-x-auto">
                          <table className="w-full text-sm">
                            <thead className="bg-gray-100">
                              <tr>
                                {table.headers.map((header, headerIndex) => (
                                  <th key={headerIndex} className="p-3 text-left font-semibold">{header}</th>
                                ))}
                              </tr>
                            </thead>
                            <tbody>
                              {table.rows.map((row, rowIndex) => (
                                <tr key={rowIndex} className="border-t">
                                  {row.map((cell, cellIndex) => (
                                    <td key={cellIndex} className="p-3">{cell}</td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {entry.image && (
                  <div className="mb-4">
                    <img
                      src={entry.image}
                      alt={`Figure ${index + 1}`}
                      className="w-full max-w-md mx-auto rounded-lg border shadow-sm" />
                    <p className="text-xs text-gray-500 mt-2 text-center italic">
                      {entry.imageCaption}
                    </p>
                  </div>
                )}
              </div>
            </div>
          ))}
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
    </div><div className="mt-12 space-y-4">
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
                src="https://static.igem.wiki/teams/5575/wikisresource/experimentsdocuments/detection-and-purification-of-c-myc-tagged-proteins-according-to-the-ppicz-manual-1-compressed.pdf"
                title="Experimental Results and Progress"
                className="w-full h-full rounded-xl" />
            </div>
          </CardContent>
        </Card>
      </div></>
  );
};

export default NotebookDocumentation;

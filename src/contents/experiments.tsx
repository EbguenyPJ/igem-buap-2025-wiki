import { ChevronDown, AlertTriangle, Info } from "lucide-react";
import { useState } from "react";
import PDFViewer from "../components/shared/PDFViewer";

type SectionItem = {
  title: React.ReactNode;
  content: React.ReactNode;
};

type Step = {
  text: string;
  note?: {
    text: string;
    type: "warning" | "info";
  };
  substeps?: string[];
};

type Recipe = {
  section?: string;
  title: string;
  ingredients?: string[];
  steps: Step[];
  aditional?: {
    text: string;
    type: "warning" | "info";
  };
  extraContent?: {
    title?: string;
    items: string[];
  }[];
};

export function Experiments() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [selectedPDF, setSelectedPDF] = useState<{url: string, title: string} | null>(null);

  // GENETIC PROFILES
  const geneticProfiles: SectionItem[] = [
    {
      title: <p>X33 (Mut⁺, prototrophic)</p>,
      content: (
        <div>
          <p className="mb-2.5">
            Ancestor of CBS7435, with both AOX1 and AOX2 genes intact → Mut⁺ phenotype, efficient
            use of methanol as carbon.
          </p>
          <p className="mb-2.5">
            Prototrophic genotype: does not require histidine or arginine supplementation.
          </p>
          <p className="mb-2.5">
            Identified point mutation: K8E in the Rvb1p helicase — may influence DNA repair and
            overall expression.
          </p>
          <div className="mt-5">
            <b>
              <em>Advantages:</em>
            </b>
            <ul className="ml-6 list-disc">
              <li>Rapid growth in methanol (doubling time ~46 h).</li>
              <li>High productivity in some heterologous systems.</li>
            </ul>
          </div>
        </div>
      ),
    },
    {
      title: <p>KM71 / KM71H (Mutˢ, auxotrophic)</p>,
      content: (
        <div>
          <p>
            Derived from GS115: AOX1 replaced by ARG4, making it Mutˢ (slow methanol metabolism
            mutation).
          </p>
          <div className="mt-5">
            <b>
              <em>Phenotypic phenomena:</em>
            </b>
            <ul className="ml-6 list-disc">
              <li>
                Slow growth in methanol (doubling time ~18 h) → greater expression control, lower
                stress.
              </li>
              <li>High productivity in some heterologous systems.</li>
            </ul>
          </div>
        </div>
      ),
    },
  ];

  // PROTOCOLS
  const protocolLinks = [
    {
      title: "Detection and purification of c-Myc-tagged proteins",
      url: "https://static.igem.wiki/teams/5575/wikisresource/experimentsdocuments/detection-and-purification-of-c-myc-tagged-proteins-according-to-the-ppicz-manual-1-compressed.pdf"
    },
    {
      title: "Digestion of pPicZalfa vectors with EcoRI and XbaI",
      url: "https://static.igem.wiki/teams/5575/wikisresource/experimentsdocuments/digestion-of-ppiczalfa-vectors-with-ecori-and-xbai-compressed.pdf"
    },
    {
      title: "Extraction and purification of pPICZ alpha A, B, and C plasmids in E. coli TOP10 using the EZ-10 Spin Column Plasmid DNA minipreps kit",
      url: "https://static.igem.wiki/teams/5575/wikisresource/experimentsdocuments/extraction-and-purification-of-ppicz-alpha-a-b-and-c-plasmids-in-e-coli-top10-using-the-ez-10-spin-column-plasmid-dna-minipreps-kit-bs413-compressed.pdf"
    },
    {
      title: "Heavy Labeling of Recombinant Proteins in Pichia pastoris",
      url: "https://static.igem.wiki/teams/5575/wikisresource/experimentsdocuments/heavy-labeling-of-recombinant-proteins-in-pichia-pastoris-1-compressed.pdf"
    },
    {
      title: "Induction of expression in Pichia pastoris with the AOX1 promoter",
      url: "https://static.igem.wiki/teams/5575/wikisresource/experimentsdocuments/induction-of-expression-in-pichia-pastoris-with-the-aox1-promoter-1-compressed.pdf"
    },
    {
      title: "Preparation of competent cells with lithium chloride (LiCl) and transformation",
      url: "https://static.igem.wiki/teams/5575/wikisresource/experimentsdocuments/preparation-of-competent-cells-with-lithium-chloride-licl-and-transformation-protocol-compressed.pdf"
    },
    {
      title: "Preparation of Liquid and Solid YPD Medium",
      url: "https://static.igem.wiki/teams/5575/wikisresource/experimentsdocuments/preparation-of-liquid-and-solid-ypd-medium-compressed.pdf"
    },
    {
      title: "Purification and Quantification of Recombinant Proteins in Pichia pastoris",
      url: "https://static.igem.wiki/teams/5575/wikisresource/experimentsdocuments/purification-and-quantification-of-recombinant-proteins-in-pichia-pastoris-1-compressed.pdf"
    }
  ];

  // COOK BOOK
  const recipes: Recipe[] = [
    {
      section: "Basic Agar",
      title: "YPD agar (yeast extract - peptone - dextrose) (1 liter)",
      ingredients: ["1% yeast extract – 10g", "2% peptone – 20g", "2% dextrose (glucose) – 20g"],
      steps: [
        {
          text: "Dissolve 10g of yeast extract and 20g of peptone in 900mL of water.",
          note: {
            text: "Add 20g of agar if you're preparing slants or YPD plates.",
            type: "warning",
          },
        },
        { text: "Sterilize in autoclave." },
        { text: "Add 100mL of 10X dextrose solution." },
        {
          text: "Cool the liquid medium to room temperature.",
          note: {
            text: "The slants or YPD plates should be stored in refrigeration.",
            type: "info",
          },
        },
      ],
    },
    {
      title: "1M Potassium phosphate buffer, 6.0 pH",
      steps: [
        {
          text: "Combine 132 mL of 1M K₂HPO₄ with 868 mL of 1M KH₂PO₄ and confirm that the pH is 6.0 ± 0.1.",
          note: {
            text: "If it's necessary to adjust the pH, use phosphoric acid or KOH.",
            type: "warning",
          },
        },
        {
          text: "Sterilize in autoclave and store at room temperature.",
          note: {
            text: "The shelf life of this solution is longer than one year.",
            type: "info",
          },
        },
      ],
    },
    {
      title: "Minimal Medium with Glycerol (MGY)",
      ingredients: [
        "1.34% YNB (Yeast Nitrogen Base)",
        "1% glycerol",
        "4 × 10⁻⁵% biotin",
        "0.004% histidine",
      ],
      steps: [
        {
          text: "Aseptically, combine 800 mL of autoclaved water with:",
          substeps: ["100 mL of 10X YNB", "2 mL of 500X biotin", "100 mL of 10X glycerol (GY)"],
        },
        {
          text: "For growth of his4 strains in this medium, a histidine-containing version (called MGYH) can be prepared by adding 10 mL of a 100X histidine stock solution.",
        },
        {
          text: "Store at 4°C.",
          note: {
            text: "The shelf life of this solution is approximately two months.",
            type: "info",
          },
        },
      ],
    },
    {
      title: "Regeneration Medium with Dextrose + Histidine (1 liter)",
      ingredients: [
        "1 M sorbitol",
        "2% dextrose",
        "1.34% YNB (Yeast Nitrogen Base)",
        "4 × 10⁻⁵% biotin",
        "0.005% amino acid mixture",
        "0.004% histidine",
      ],
      steps: [
        { text: "Dissolve 186 g of sorbitol in 700 mL of water and continue with step 2." },
        { text: "Autoclave for 20 minutes on a liquid cycle." },
        { text: "Cool and maintain the liquid medium in a 45°C water bath." },
        {
          text: "Prepare, also at 45°C, a mixture of the following stock solutions:",
          substeps: [
            "100 mL of 10X dextrose (10X D)",
            "100 mL of 10X YNB",
            "2 mL of 500X biotin (500X B)",
            "10 mL of 100X amino acids (100X AA)",
            "88 mL of sterile water",
          ],
        },
        { text: "Add this mixture to the sorbitol solution." },
        {
          text: "For the growth of his4 strains, add 10 mL of 100X histidine (100X H) to the mixture from step 4.",
        },
        {
          text: "Store the liquid medium at 4°C.",
          note: {
            text: "The medium remains in a good state for several months.",
            type: "info",
          },
        },
      ],
    },
    {
      title: "RDB and RDHB Agar Plates",
      steps: [
        { text: "Dissolve 186 g of sorbitol in 700 mL of water and add 20 g of agar." },
        { text: "Autoclave for 20 minutes on a liquid cycle." },
        {
          text: "Place the autoclaved solution in a 60°C water bath before adding the prewarmed stock solution mixture.",
          note: {
            text: "This will prevent the medium from thickening too much and making mixing the reagents difficult.",
            type: "info",
          },
        },
        {
          text: "Prepare the prewarmed (45°C) mixture indicated in Step 4 for the RD and RDH liquid medium (see instructions above).",
        },
        {
          text: "Add this mixture to the sorbitol/agar solution.",
          note: {
            text: "If selecting His⁺ transformants, do not add histidine.",
            type: "warning",
          },
        },
        { text: "Pour the plates immediately after mixing the solutions from Step 4." },
        {
          text: "Store the plates at 4°C.",
          note: {
            text: "The shelf life is several months.",
            type: "info",
          },
        },
      ],
    },
    {
      title: "RD and RDH Top Agar",
      steps: [
        { text: "Dissolve 186 g of sorbitol in 700 mL of water and add 10 g of agar or agarose." },
        { text: "Autoclave for 20 minutes on a liquid cycle." },
        {
          text: "Place the autoclaved solution in a 60°C water bath before adding the prewarmed stock solution mixture.",
          note: {
            text: "This prevents the medium from thickening too much to mix the reagents.",
            type: "info",
          },
        },
        {
          text: "Prepare the prewarmed (45°C) mixture indicated in Step 4 of the RD and RDH liquid medium (see previous page) and add it to the sorbitol/agar solution.",
          note: {
            text: "If His⁺ transformants are selected, do not add histidine.",
            type: "warning",
          },
        },
        { text: "After adding the solutions from Step 4, maintain the mixture at 45°C." },
        { text: "During transformation, use this molten solution at 45°C." },
        {
          text: "Store top agar at 4°C.",
          note: {
            text: "Shelf life: several months.",
            type: "info",
          },
        },
      ],
    },
    {
      title: "Glycerol Buffered Minimal Medium / Methanol Buffered Minimal Medium (1 liter)",
      ingredients: [
        "100 mM potassium phosphate buffer, pH 6.0",
        "1.34% YNB (Yeast Nitrogen Base)",
        "4 × 10⁻⁵% biotin",
        "1% glycerol (BMG) or 0.5% methanol (BMM)",
      ],
      steps: [
        { text: "Autoclave 700 mL of water for 20 min (liquid cycle)." },
        {
          text: "Cool to room temperature, then add and mix:",
          substeps: [
            "100 mL of 1 M potassium phosphate buffer, pH 6.0",
            "100 mL of 10X YNB",
            "2 mL of 500X biotin",
            "100 mL of 10X glycerol (or substitute with 100 mL of 10X methanol for BMM)",
          ],
        },
        {
          text: "Store at 4°C.",
          note: {
            text: "Shelf life: approximately 2 months.",
            type: "info",
          },
        },
      ],
    },
    {
      title: "Glycerol Buffered Complex Medium / Methanol Buffered Complex Medium (1 liter)",
      ingredients: [
        "1% yeast extract",
        "2% peptone",
        "100 mM potassium phosphate buffer, pH 6.0",
        "1.34% YNB",
        "4 × 10⁻⁵% biotin",
        "1% glycerol (BMGY) or 0.5% methanol (BMMY)",
      ],
      steps: [
        { text: "Dissolve 10 g of yeast extract and 20 g of peptone in 700 mL of water." },
        { text: "Autoclave for 20 min (liquid cycle)." },
        {
          text: "Cool to room temperature, then add:",
          substeps: [
            "100 mL of 1 M potassium phosphate buffer, pH 6.0",
            "100 mL of 10X YNB",
            "2 mL of 500X biotin",
            "100 mL of 10X glycerol (or substitute with 100 mL of 10X methanol for BMMY)",
          ],
        },
        {
          text: "Store at 4°C.",
          note: {
            text: "Shelf life: approximately 2 months.",
            type: "info",
          },
        },
      ],
    },
    {
      title: "Minimal Medium with Dextrose / + Histidine (1 liter)",
      ingredients: ["1.34% YNB", "4 × 10⁻⁵% Biotin", "2% Dextrose"],
      steps: [
        { text: "Autoclave 800 mL of water for 20 min (liquid cycle)." },
        {
          text: "Cool to ~60°C and add:",
          substeps: ["100 mL of 10X YNB", "2 mL of 500X Biotin", "100 mL of 10X Dextrose"],
        },
        { text: "For MDH, add 10 mL of 100X Histidine." },
        { text: "For plates, add 15 g of agar in step 1 and follow the rest of the procedure." },
        { text: "Pour immediately if using plates." },
        {
          text: "Shelf life:",
          note: {
            text: "Several months at 4°C.",
            type: "info",
          },
        },
      ],
    },
    {
      title: "Minimal Medium with Methanol / + Histidine (1 liter)",
      ingredients: ["1.34% YNB", "4 × 10⁻⁵% Biotin", "0.5% Methanol"],
      steps: [
        { text: "Autoclave 800 mL of water for 20 min (liquid cycle)." },
        {
          text: "Cool to ~60°C and add:",
          substeps: ["100 mL of 10X YNB", "2 mL of 500X Biotin", "100 mL of 10X Methanol"],
        },
        { text: "For MMH, add 10 mL of 100X Histidine." },
        { text: "For plates, add 15 g of agar in step 1 and continue." },
        { text: "Pour immediately if using plates." },
        {
          text: "Shelf life:",
          note: {
            text: "Several months at 4°C.",
            type: "info",
          },
        },
      ],
    },
    {
      title: "Breaking Buffer (1 liter)",
      ingredients: [
        "50 mM sodium phosphate, pH 7.4",
        "1 mM PMSF or other protease inhibitors",
        "1 mM EDTA",
        "5% glycerol",
      ],
      steps: [
        {
          text: "Separately prepare the stock solution of protease inhibitors according to the manufacturer's instructions and store it appropriately.",
        },
        {
          text: "For 1 liter, dissolve in 900 mL of deionized water:",
          substeps: ["6 g of monobasic sodium phosphate", "372 mg of EDTA", "50 mL of glycerol"],
        },
        { text: "Adjust pH with NaOH to 7.4 and make up to 1 liter." },
        {
          text: "Store at 4°C.",
          note: {
            text: "Add the protease inhibitors just before use.",
            type: "warning",
          },
        },
      ],
    },
    //////////
    {
      section: "Competent Cells",
      title: "Solution I (WASH)",
      aditional: {
        text: "Used to wash cells after culture.",
        type: "info",
      },
      ingredients: ["10 mM Tris-HCl (pH 8.0)", "1 mM EDTA", "Sterile distilled water"],
      steps: [
        { text: "Tris base: 0.121 g (for 10 mM)" },
        { text: "Disodium EDTA (Na₂EDTA·2H₂O): 0.037 g (for 1 mM)" },
        { text: "Adjust pH to 8.0 with HCl" },
        { text: "Adjust volume to 100 mL with distilled water" },
        { text: "Sterilize by filtration (0.22 µm) or autoclave" },
        { text: "Store at 4°C" },
      ],
    },
    {
      title: "Solution III (Final Resuspension)",
      aditional: {
        text: "Use just before plating the transformed cells.",
        type: "info",
      },
      ingredients: ["10 mM Tris-HCl (pH 7.5)", "1 mM EDTA", "Sterile distilled water"],
      steps: [
        { text: "Tris base: 0.121 g (for 10 mM)" },
        { text: "EDTA: 0.037 g (for 1 mM)" },
        { text: "Adjust pH to 7.5 with HCl" },
        { text: "Make up to 100 mL with distilled water" },
        { text: "Sterilize (filtration or autoclave)" },
        { text: "Store at 4°C" },
      ],
    },
    {
      title: "LiCl Solution (Competition Preparation)",
      steps: [
        {
          text: "1 M LiCl in distilled and deionized water. Sterilize by filtration. Dilute as needed with sterile water.",
        },
        {
          text: "50% PEG-3350 (polyethylene glycol) in distilled and deionized water. Sterilize by filtration. Store in a tightly capped bottle.",
        },
        { text: "Denatured and fragmented salmon sperm DNA at 2 mg/mL in TE Buffer, pH 8.0." },
        {
          text: "(10 mM Tris-HCl, pH 8.0, 1.0 mM EDTA). Store at –20°C.",
          note: {
            text: "For 100 ml - 1 M LiCl (M3 protocol of Kumar et al., 2020).",
            type: "info",
          },
        },
      ],
      extraContent: [
        {
          title: "Possible Uses:",
          items: [
            "100 mM LiCl → for mild treatments (Invitrogen)",
            "1 M LiCl → for optimized treatment (M3)",
          ],
        },
      ],
    },
    {
      section: "Preparation of Terrific Broth (E. coli culture medium)",
      title: "Formula per liter:",
      ingredients: [
        "Tryptone: 12g",
        "Yeast extract: 24g",
        "Glycerol: 4mL",
        "Monocalcium phosphate (KH₂PO₄): ~2.31g",
        "Dicalcium phosphate (K₂HPO₄): ~12.54g",
      ],
      steps: [
        {
          text: "Dissolve the dry ingredients (except the glycerol) in ~900mL of distilled water.",
        },
        { text: "Add the 4mL of glycerol." },
        { text: "Make up with distilled water to a total volume of 1L." },
        { text: "Sterilize by autoclaving at 121°C for 15 minutes." },
        { text: "The expected final pH is around from 7.2±0.2 at 25°C." },
      ],
    },
    //////////
  ];

  // Helpers
  const toggleOpen = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const handleClickPDF = (url: string, title: string) => {
    setSelectedPDF({url, title});
  };

  const closePDFViewer = () => {
    setSelectedPDF(null);
  };

  const getNoteStyle = (type: "warning" | "info") => {
    if (type === "warning") {
      return {
        icon: <AlertTriangle className="h-5 w-5 text-yellow-500" />,
        bg: "bg-yellow-50",
        border: "border-yellow-300",
        text: "text-yellow-700",
      };
    }
    return {
      icon: <Info className="h-5 w-5 text-blue-900" />,
      bg: "bg-blue-50",
      border: "border-blue-300",
      text: "text-blue-900",
    };
  };

  const getAditionalStyle = (type: "warning" | "info") => {
    if (type === "warning") {
      return {
        icon: <AlertTriangle className="h-5 w-5 text-yellow-500" />,
        bg: "bg-yellow-50",
        border: "border-yellow-300",
        text: "text-yellow-700",
      };
    }
    return {
      icon: <Info className="h-5 w-5 text-blue-900" />,
      bg: "bg-blue-50",
      border: "border-blue-300",
      text: "text-blue-900",
    };
  };

  return (
    <>
      {/* PDF Viewer Modal */}
      {selectedPDF && (
        <PDFViewer
          url={selectedPDF.url}
          title={selectedPDF.title}
          onClose={closePDFViewer}
        />
      )}

      <div className="mx-auto mt-16 md:mt-24 mb-16 md:mb-20 max-w-6xl px-4 md:px-8">
      <h1 className="font-Poppins mb-6 md:mb-10 text-center text-2xl md:text-4xl font-bold text-primary">
        Experiments
      </h1>

      {/*GENETIC PROFILE */}
      <div className="mb-6 md:mb-10">
        <section className="mb-3 md:mb-5 border-b-2 border-primary">
          <h2 className="font-poppins pb-2 text-lg md:text-2xl font-semibold text-primary">GENETIC PROFILE</h2>
        </section>

        {geneticProfiles.map((profile, index) => (
          <div key={index} className="mb-4 w-full">
            <div
              className="flex w-full cursor-pointer items-center justify-between bg-[#e8f0ff] p-3"
              onClick={() => toggleOpen(index)}
            >
              <p className="font-Poppins font-bold text-primary">{profile.title}</p>
              <ChevronDown
                className={`transform text-primary transition-transform duration-200 ${
                  openIndex === index ? "rotate-180" : "rotate-0"
                }`}
              />
            </div>

            {openIndex === index && (
              <div className="mx-auto w-[99%] bg-white p-3">{profile.content}</div>
            )}
          </div>
        ))}
      </div>

      {/*PROTOCOLS */}
      <div className="mb-6 md:mb-10">
        <section className="mb-3 md:mb-5 border-b-2 border-primary">
          <h2 className="font-poppins pb-2 text-lg md:text-2xl font-semibold text-primary">PROTOCOLS</h2>
        </section>

        <div className="grid gap-4 md:grid-cols-2">
          {protocolLinks.map((protocol, index) => (
            <div
              key={index}
              className="transform rounded-lg border border-gray-200 bg-white p-4 shadow-sm transition-all hover:scale-[1.02] hover:shadow-lg cursor-pointer"
              onClick={() => handleClickPDF(protocol.url, protocol.title)}
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <h3 className="text-sm md:text-base font-semibold text-gray-800 mb-2 line-clamp-2">
                    {protocol.title}
                  </h3>
                  <p className="text-xs text-gray-500">Click to view PDF</p>
                </div>
                <div className="ml-3 flex-shrink-0">
                  <svg
                    className="h-6 w-6 text-red-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"
                    />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/*COOK BOOK */}
      <div>
        <section className="mb-3 md:mb-5 border-b-2 border-primary">
          <h2 className="font-poppins pb-2 text-lg md:text-2xl font-semibold text-primary">
            <em>PICHIA PASTORIS</em> COOK BOOK
          </h2>
        </section>

        {recipes.map((recipe, rIndex) => (
          <>
            <h3 className="mb-3 md:mb-4 text-lg md:text-2xl font-semibold text-primary">{recipe.section}</h3>
            <div key={rIndex} className="mb-6 md:mb-8">
              <div className="transform rounded-2xl border border-gray-200 bg-white p-4 md:p-6 shadow-sm transition-all hover:scale-[1.01] hover:shadow-lg">
                <p className="mb-3 text-lg font-semibold text-gray-800">{recipe.title}</p>

                {/* Aditional notes */}
                {recipe.aditional && (
                  <div
                    className={`mb-4 flex items-start gap-2 rounded-md border-l-4 p-3 ${
                      getAditionalStyle(recipe.aditional.type).bg
                    } ${getAditionalStyle(recipe.aditional.type).border}`}
                  >
                    {getAditionalStyle(recipe.aditional.type).icon}
                    <span className={`text-sm ${getAditionalStyle(recipe.aditional.type).text}`}>
                      {recipe.aditional.text}
                    </span>
                  </div>
                )}

                {/* Ingredientes */}
                {recipe.ingredients && recipe.ingredients.length > 0 && (
                  <ul className="mb-6 list-inside list-disc space-y-1 text-gray-700">
                    {recipe.ingredients.map((ing, i) => (
                      <li key={i}>{ing}</li>
                    ))}
                  </ul>
                )}

                {/* Extra info*/}
                {recipe.extraContent && recipe.extraContent.length > 0 && (
                  <div className="mb-6 space-y-4">
                    {recipe.extraContent.map((block, bIndex) => (
                      <div key={bIndex}>
                        {block.title && (
                          <p className="mb-2 text-lg font-semibold text-gray-800">{block.title}</p>
                        )}
                        <ul className="list-inside list-disc space-y-1 text-gray-700">
                          {block.items.map((item, i) => (
                            <li key={i}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}

                {/* Preparación */}
                <p className="mb-4 text-lg font-semibold text-gray-800">Preparation</p>

                <div className="space-y-4">
                  {recipe.steps.map((step, sIndex) => (
                    <div key={sIndex} className="flex flex-col gap-2">
                      {/* Paso numerado */}
                      <div className="flex items-start gap-3">
                        <div className="flex h-7 w-7 min-h-[28px] min-w-[28px] items-center justify-center rounded-full bg-primary/85 font-bold text-white text-sm">
                          {sIndex + 1}
                        </div>
                        <p className="text-gray-700">{step.text}</p>
                      </div>
                      {step.substeps && (
                        <ul className="mt-0 ml-15 list-[lower-alpha]">
                          {step.substeps.map((sub, index) => (
                            <li key={index} className="text-gray-600">
                              {sub}
                            </li>
                          ))}
                        </ul>
                      )}

                      {/* Nota */}
                      {step.note && (
                        <div
                          className={`ml-10 flex items-start gap-2 rounded-md border-l-4 p-3 ${
                            getNoteStyle(step.note.type).bg
                          } ${getNoteStyle(step.note.type).border}`}
                        >
                          {getNoteStyle(step.note.type).icon}
                          <span className={`text-sm ${getNoteStyle(step.note.type).text}`}>
                            {step.note.text}
                          </span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </>
        ))}
      </div>
      </div>
    </>
  );
}

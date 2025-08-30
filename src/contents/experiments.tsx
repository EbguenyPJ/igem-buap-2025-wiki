import { cvJuan, test } from "@/assets/pdf";
import { ChevronDown, AlertTriangle, Info } from "lucide-react";
import { useState } from "react";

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
};

type Recipe = {
  title: string;
  ingredients?: string[];
  steps: Step[];
};

export function Experiments() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  // GENETIC PROFILES
  const geneticProfiles: SectionItem[] = [
    {
      title: <p>X33 (Mut⁺, prototrophic)</p>,
      content: (
        <div>
          <p className="mb-2.5">
            Ancestor of CBS7435, with both AOX1 and AOX2 genes intact → Mut⁺ phenotype,
            efficient use of methanol as carbon.
          </p>
          <p className="mb-2.5">
            Prototrophic genotype: does not require histidine or arginine supplementation.
          </p>
          <p className="mb-2.5">
            Identified point mutation: K8E in the Rvb1p helicase — may influence DNA repair
            and overall expression.
          </p>
          <div className="mt-5">
            <em>Advantages:</em>
            <ul className="list-disc ml-6">
              <li>Rapid growth in methanol (doubling time ~46 h).</li>
              <li>High productivity in some heterologous systems.</li>
            </ul>
          </div>
        </div>
      )
    },
    {
      title: <p>KM71 / KM71H (Mutˢ, auxotrophic)</p>,
      content: (
        <div>
          <p>
            Derived from GS115: AOX1 replaced by ARG4, making it Mutˢ (slow methanol metabolism mutation).
          </p>
          <div className="mt-5">
            <em>Phenotypic phenomena:</em>
            <ul className="list-disc ml-6">
              <li>
                Slow growth in methanol (doubling time ~18 h) → greater expression control, lower stress.
              </li>
              <li>High productivity in some heterologous systems.</li>
            </ul>
          </div>
        </div>
      )
    },
  ];

  // PROTOCOLS
  const protocolLinks = [
    { title: "PDF 1", url: cvJuan },
    { title: "PDF 2", url: test },
  ];

  // COOK BOOK
  const recipes: Recipe[] = [
    {
      title: "YPD agar (yeast extract - peptone - dextrose) (1 liter)",
      ingredients: [
        "1% yeast extract – 10g",
        "2% peptone – 20g",
        "2% dextrose (glucose) – 20g",
      ],
      steps: [
        {
          text: "Dissolve 10g of yeast extract and 20g of peptone in 900mL of water",
          note: {
            text: "Add 20g of agar if you're preparing slants or YPD plates",
            type: "warning",
          },
        },
        { text: "Sterilize in autoclave" },
        { text: "Add 100mL of 10X dextrose solution" },
        {
          text: "Cool the liquid medium to room temperature",
          note: {
            text: "The slants or YPD plates should be stored in refrigeration",
            type: "info",
          },
        },
      ],
    },
    {
      title: "1M Potassium phosphate buffer, 6.0 pH",
      steps: [
        {
          text: "Combine 132 mL of 1M K₂HPO₄ with 868 mL of 1M KH₂PO₄ and confirm that the pH is 6.0 ± 0.1",
          note: {
            text: "If it's necessary to adjust the pH, use phosphoric acid or KOH",
            type: "warning",
          },
        },
        {
          text: "Sterilize in autoclave and store at room temperature",
          note: {
            text: "The shelf life of this solution is longer than one year",
            type: "info",
          },
        },
      ],
    }
  ];

  // Helpers
  const toggleOpen = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const handleClickPDF = (url: string) => {
    window.open(url, "_blank");
  };

  const getNoteStyle = (type: "warning" | "info") => {
    if (type === "warning") {
      return {
        icon: <AlertTriangle className="w-5 h-5 text-yellow-500" />,
        bg: "bg-yellow-50",
        border: "border-yellow-300",
        text: "text-yellow-700",
      };
    }
    return {
      icon: <Info className="w-5 h-5 text-blue-900" />,
      bg: "bg-blue-50",
      border: "border-blue-300",
      text: "text-blue-900",
    };
  };

  return (
    <div className="max-w-6xl mx-auto mt-24 mb-20">
      <h1 className="font-Poppins mb-10 text-center text-4xl font-bold text-primary">
        Experiments
      </h1>

      {/*GENETIC PROFILE */}
      <div className="mb-10">
        <section className="mb-5 border-b-2 border-primary">
          <h2 className="font-poppins pb-2 text-2xl font-semibold text-primary">
            GENETIC PROFILE
          </h2>
        </section>

        {geneticProfiles.map((profile, index) => (
          <div key={index} className="mb-4 w-full">
            <div
              className="flex w-full cursor-pointer items-center justify-between bg-[#e8f0ff] p-3"
              onClick={() => toggleOpen(index)}
            >
              <p className="font-Poppins font-bold text-primary">
                {profile.title}
              </p>
              <ChevronDown
                className={`transform text-primary transition-transform duration-200 ${
                  openIndex === index ? "rotate-180" : "rotate-0"
                }`}
              />
            </div>

            {openIndex === index && (
              <div className="mx-auto w-[99%]  bg-white p-3">
                {profile.content}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* PROTOCOLS */}
      <div className="mb-10">
        <section className="mb-5 border-b-2 border-primary">
          <h2 className="font-poppins pb-2 text-2xl font-semibold text-primary">
            PROTOCOLS
          </h2>
        </section>

        {protocolLinks.map((protocol, index) => (
          <section
            key={index}
            onClick={() => handleClickPDF(protocol.url)}
            className="mb-4 w-full cursor-pointer bg-[#e8f0ff] p-3 hover:bg-[#cbe4ff]"
          >
            <p className="font-Poppins font-bold text-primary">
              {protocol.title}
            </p>
          </section>
        ))}
      </div>

      {/*COOK BOOK */}
      <div>
        <section className="mb-5 border-b-2 border-primary">
          <h2 className="font-poppins pb-2 text-2xl font-semibold text-primary">
            <em>PICHIA PASTORIS</em> COOK BOOK
          </h2>
        </section>
        <div>
          <h3 className="text-2xl font-semibold text-primary mb-4">
              Basic Agar
          </h3>  
        </div>  
        {recipes.map((recipe, rIndex) => (
          <div key={rIndex} className="mb-8">
            <div className="bg-white rounded-2xl shadow-sm transition-all transform hover:scale-[1.01] hover:shadow-lg border border-gray-200 p-6">
              <p className="text-lg font-semibold text-gray-800 mb-3">
                {recipe.title}
              </p>

              {/* Ingredientes */}
              {recipe.ingredients && recipe.ingredients.length > 0 && (
                <ul className="list-disc list-inside text-gray-700 space-y-1 mb-6">
                  {recipe.ingredients.map((ing, i) => (
                    <li key={i}>{ing}</li>
                  ))}
                </ul>
              )}

              {/* Preparación */}
              <p className="text-lg font-semibold text-gray-800 mb-4">
                Preparation
              </p>

              <div className="space-y-4">
                {recipe.steps.map((step, sIndex) => (
                  <div key={sIndex} className="flex flex-col gap-2">
                    {/* Paso numerado */}
                    <div className="flex items-start gap-3">
                      <div className="flex items-center justify-center w-7 h-7 rounded-full bg-primary/85 text-white font-bold">
                        {sIndex + 1}
                      </div>
                      <p className="text-gray-700">{step.text}</p>
                    </div>

                    {/* Nota */}
                    {step.note && (
                      <div
                        className={`ml-10 flex items-start gap-2 border-l-4 p-3 rounded-md ${
                          getNoteStyle(step.note.type).bg
                        } ${getNoteStyle(step.note.type).border}`}
                      >
                        {getNoteStyle(step.note.type).icon}
                        <span
                          className={`text-sm ${
                            getNoteStyle(step.note.type).text
                          }`}
                        >
                          {step.note.text}
                        </span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

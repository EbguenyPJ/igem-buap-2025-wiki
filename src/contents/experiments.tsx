import { cvJuan, test } from "@/assets/pdf";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

export function Experiments() {
  // Estado para los desplegables de Genetic Profile
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  // Cuadros de GENETIC PROFILE
  const geneticProfiles = [
    { title: <em>Pichia pastoris</em> + " Genetic Profile" },
    { title: <em>Pichia pastoris</em> + " Genetic Profile 2" },
  ];

  // PDFs de PROTOCOLS
  const protocolLinks = [
    { title: " PDF 1", url: cvJuan },
    { title: " PDF 2", url: test },
  ];

  // Función para toggle de los desplegables
  const toggleOpen = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  // Función para abrir PDFs
  const handleClickPDF = (url: string) => {
    window.open(url, "_blank");
  };

  return (
    <div className="w-full">
      <div>
        <h1 className="font-Poppins mb-10 text-center text-4xl font-bold text-primary">
          Experiments
        </h1>
      </div>

      {/* GENETIC PROFILE */}
      <div className="mb-10">
        <section className="mb-5 border-b-4 border-primary">
          <h2 className="font-Poppins pb-2 text-xl font-bold text-primary">GENETIC PROFILE</h2>
        </section>

        {geneticProfiles.map((profile, index) => (
          <div key={index} className="mb-4 w-full">
            <div
              className="flex w-full cursor-pointer items-center justify-between bg-[#cbe4ff] p-3"
              onClick={() => toggleOpen(index)}
            >
              <p className="font-Poppins font-bold text-primary">{profile.title}</p>
              {/* Flecha animada */}
              <ChevronDown
                className={`transform text-primary transition-transform duration-200 ${
                  openIndex === index ? "rotate-180" : "rotate-0"
                }`}
              />
            </div>

            {openIndex === index && (
              <div className="mx-auto w-[99%] bg-gray-100 p-3">
                Este es el texto que quiero mostrar cuando se despliega la sección.
              </div>
            )}
          </div>
        ))}
      </div>

      {/* PROTOCOLS */}
      <div>
        <section className="mb-5 border-b-4 border-primary">
          <h2 className="font-Poppins pb-2 text-xl font-bold text-primary">PROTOCOLS</h2>
        </section>

        {protocolLinks.map((protocol, index) => (
          <section
            key={index}
            onClick={() => handleClickPDF(protocol.url)}
            className="mb-4 w-full cursor-pointer bg-[#cbe4ff] p-3 hover:bg-blue-300"
          >
            <p className="font-Poppins font-bold text-primary">{protocol.title}</p>
          </section>
        ))}
      </div>
    </div>
  );
}

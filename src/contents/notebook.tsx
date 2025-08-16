import { Inspirations, InspirationLink } from "../components/Inspirations";

const MENU = [
  { content: "May" },
  { content: "June" },
  { content: "July" },
  { content: "August" },
  { content: "September" },
  { content: "October" },
];

const MenuItem = ({ content }: { content: string }) => {
  return (
    <a
      href={`#${content.toLowerCase()}`}
      className="block cursor-pointer p-2 rounded font-Poppins font-bold text-left text-black"
    >
      {content}
    </a>
  );
};

export function Notebook() {
  const links: InspirationLink[] = [
    { year: 2024, teamName: "Heidelberg", pageName: "experiments" },
    { year: 2024, teamName: "Marburg", pageName: "experiments" },
    { year: 2024, teamName: "EPFL", pageName: "experiments" },
    { year: 2023, teamName: "Estonia-TUIT", pageName: "experiments" },
  ];

  return (
    <>
      <div className="relative flex h-full flex-col items-center py-10">
        <h1 className="mb-10 text-center text-4xl font-bold text-black">Notebook</h1>

        <div className="grid grid-cols-6">
          <section className="sticky top-20 col-span-1 self-start">
            {MENU.map(item => (
              <MenuItem key={item.content} content={item.content} />
            ))}
          </section>

          <div className="col-span-5 w-full rounded-xl bg-[#dce9fa] p-6 shadow-md">
            <section id="may" className="w-full bg-amber-700 p-6">
              <h2 className="font-Poppins mb-4 text-3xl font-bold text-primary">MAY 2025</h2>
              <p className="text-sm leading-relaxed text-gray-700">
                Los parámetros clave (rendimiento, solubilidad y actividad biológica) se compararán
                entre los tres sistemas de expresión. El rendimiento se cuantificará mediante ELISA
                o ensayos de BCA, mientras que la solubilidad se evaluará por fraccionamiento
                celular y SEC-HPLC. La actividad biológica se determinará mediante los ensayos de
                Langmuir-Wilhelmy. Los datos se analizarán estadísticamente utilizando ANOVA de una
                vía (p {"<"} 0.05) en GraphPad Prism.
                <br />
                <br />
                <strong>Regulaciones Bioéticas y Manejo de Bioseguridad</strong>
                <br />
                El proyecto cumplirá con las normativas establecidas para manipulación genética y
                microbiana, adoptando las medidas de bioseguridad nivel 1 y 2 según el tipo de
                microorganismo. Se garantizará la integridad del personal mediante capacitación y
                equipos de protección. No se emplearán organismos patógenos ni se liberarán agentes
                modificados al ambiente.
              </p>
            </section>

            <section id="june" className="w-full p-6">
              <h2 className="font-Poppins mb-4 text-3xl font-bold text-primary">JUNE 2025</h2>
              <p className="text-sm leading-relaxed text-gray-700">Text</p>
            </section>

            <section id="july" className="w-full p-6">
              <h2 className="font-Poppins mb-4 text-3xl font-bold text-primary">JULY 2025</h2>
              <p className="text-sm leading-relaxed text-gray-700">Text</p>
            </section>

            <section id="august" className="w-full p-6">
              <h2 className="font-Poppins mb-4 text-3xl font-bold text-primary">AUGUST 2025</h2>
              <p className="text-sm leading-relaxed text-gray-700">Text</p>
            </section>

            <section id="september" className="w-full p-6">
              <h2 className="font-Poppins mb-4 text-3xl font-bold text-primary">SEPTEMBER 2025</h2>
              <p className="text-sm leading-relaxed text-gray-700">Text</p>
            </section>

            <section id="october" className="w-full p-6">
              <h2 className="font-Poppins mb-4 text-3xl font-bold text-primary">OCTOBER 2025</h2>
              <p className="text-sm leading-relaxed text-gray-700">Text</p>
            </section>
          </div>
        </div>
      </div>
    </>
  );
}

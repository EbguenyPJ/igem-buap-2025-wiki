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
      <style>{`
        html {
          scroll-behavior: smooth;
        }
      `}</style>

      <div>
        <h1 className="mb-10 text-center text-4xl font-bold text-primary font-Poppins">Notebook</h1>
      </div>
      <div className="flex min-h-screen">
        {/* Sidebar */}
        <aside className="flex w-48 flex-col p-4 justify-center">
          <nav className="flex flex-col gap-3 text-left">
            {MENU.map((item) => (
              <MenuItem key={item.content} content={item.content} />
            ))}
          </nav>
        </aside>

        {/* Main content */}
        <main className="flex flex-1 flex-col items-center p-4 space-y-16 max-w-3xl">
          {/* Cada sección con id para scroll */}
          <div className="rounded-xl bg-[#dce9fa] p-6 shadow-md w-full">
            <section id="may" className="p-6 w-full">
              <h2 className="mb-4 text-3xl font-bold text-primary font-Poppins">MAY 2025</h2>
              <p className="text-sm leading-relaxed text-gray-700">
                Los parámetros clave (rendimiento, solubilidad y actividad biológica) se compararán
                entre los tres sistemas de expresión. El rendimiento se cuantificará mediante ELISA o
                ensayos de BCA, mientras que la solubilidad se evaluará por fraccionamiento celular y
                SEC-HPLC. La actividad biológica se determinará mediante los ensayos de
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

            <section id="june" className="p-6 w-full">
              <h2 className="mb-4 text-3xl font-bold text-primary font-Poppins">JUNE 2025</h2>
              <p className="text-sm leading-relaxed text-gray-700">Text</p>
            </section>

            <section id="july" className="p-6 w-full">
              <h2 className="mb-4 text-3xl font-bold text-primary font-Poppins">JULY 2025</h2>
              <p className="text-sm leading-relaxed text-gray-700">Text</p>
            </section>

            <section id="august" className="p-6 w-full">
              <h2 className="mb-4 text-3xl font-bold text-primary font-Poppins">AUGUST 2025</h2>
              <p className="text-sm leading-relaxed text-gray-700">Text</p>
            </section>

            <section id="september" className="p-6 w-full">
              <h2 className="mb-4 text-3xl font-bold text-primary font-Poppins">SEPTEMBER 2025</h2>
              <p className="text-sm leading-relaxed text-gray-700">Text</p>
            </section>

            <section id="october" className="p-6 w-full">
              <h2 className="mb-4 text-3xl font-bold text-primary font-Poppins">OCTOBER 2025</h2>
              <p className="text-sm leading-relaxed text-gray-700">Text</p>
            </section>
          </div>
        </main>
      </div>
    </>
  );
}

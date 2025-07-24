import Card from "@/components/human_practices/Card";
import { Inspirations, InspirationLink } from "../components/Inspirations";
import { Award, BookOpen, UsersRound } from "lucide-react";
import talaveraBackground from '@/assets/talaveraback.svg'

export function HumanPractices() {
  const links: InspirationLink[] = [
    { year: 2024, teamName: "JU-Krakow", pageName: "human-practices" },
    { year: 2024, teamName: "EPFL", pageName: "human-practices" },
    { year: 2024, teamName: "Freiburg", pageName: "human-practices" },
    { year: 2024, teamName: "Marburg", pageName: "human-practices" },
    { year: 2024, teamName: "CJUH-JLU-China", pageName: "human-practices" },
    { year: 2024, teamName: "Stanford", pageName: "human-practices" },
  ];

  return (
    <>
      <div className="relative flex flex-col justify-center items-center gap-4 px-14">
        <img src={talaveraBackground} className="absolute -top-4 opacity-40 mask-t-from-80% mask-b-from-5%"/>
        <h1 className="font-semibold text-4xl text-primary">Human Practices</h1>
        <p className="font-medium text-xl italic text-primary">
          "Biotecnología que respira cultura, ética y compromiso social"
        </p>
        <p className="font-normal text-lg text-center text-primary/70">
          El proyecto iGEM BUAP 2025 nació de la inquietud de un grupo de
          estudiantes comprometidos con la ciencia, la salud y su comunidad. El
          14 de noviembre de 2024, inspirados por el deseo de transformar la
          curiosidad en acción, iniciamos la propuesta de incorporarnos a iGEM
          con la meta de crear algo que no solo resolviera un problema médico
          real, sino que también tocara vidas y ofreciera soluciones accesibles.
          Nuestra elección: el surfactante pulmonar. Esta decisión no fue
          casual. Nos basamos en revisiones científicas y entrevistas con
          profesionales de la salud que indicaban la urgente necesidad de contar
          con alternativas viables, sostenibles y accesibles para tratar
          enfermedades asociadas a la disfunción del surfactante, desde el
          síndrome de dificultad respiratoria neonatal hasta patologías
          pulmonares crónicas en adultos. Así, construimos una propuesta que
          conjuga la biología sintética con el compromiso social. Nuestro
          trabajo se articula desde tres pilares fundamentales.
        </p>
         <div className="container grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-15">
        <Card
          icon={BookOpen}
          title="Educación y comunicación"
          list={[
            "Talleres escolares desde primaria hasta preparatoria",
            "Extracción de ADN con materiales caseros",
            "Cápsulas audiovisuales y contenido digital",
            "Charlas sobre biotecnología y ética",
          ]}
        />
        <Card
          icon={UsersRound}
          title="Impacto social"
          list={[
            "Enfoque en patologías del surfactante pulmonar",
            "Entrevistas con profesionales médicos", "Materiales de apoyo para familias", "Análisis de plataformas de expresión",
          ]}
        />
        <Card
          icon={Award}
          title="Sustentabilidad y Bioética"
          list={[
            "Diseño de bioproductos sostenibles",
            "Ciencia colaborativa y acceso abierto",
            "Orientación hacia el bienestar común",
            "Enfoque libre de derivados animales",
          ]}
        />
      </div>
      </div>
     
    </>
  );
}

import { Inspirations, InspirationLink } from "../components/Inspirations";

export function Experiments() {
  const links: InspirationLink[] = [
    { year: 2024, teamName: "Heidelberg", pageName: "experiments" },
    { year: 2024, teamName: "Marburg", pageName: "experiments" },
    { year: 2024, teamName: "EPFL", pageName: "experiments" },
    { year: 2023, teamName: "Estonia-TUIT", pageName: "experiments" },
  ];

  return (
    <>
      <div>
        <h1 className="mb-10 text-center text-4xl font-bold text-black">Experiments</h1>
      </div>
      <div className="grid min-w-6xl grid-cols-3 gap-4">
        <div className="col-span-1 flex flex-col gap-2 rounded-md bg-primary/5 p-4">
          
        </div>
        <section className="col-span-2 bg-amber-100"></section>
      </div>
    </>
  );
}

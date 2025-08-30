import { AdvisorProfileCard } from "@/components/attributions/AdvisorProfileCard";
import { advisors, extraAdvisors } from "@/consts/attributions-advisors";


export function Advisors() {
  return (
<<<<<<< HEAD
    <div className="space-y-16 px-4 md:px-8">
      <section>
      <h1 className="mb-10 text-center text-4xl font-bold text-primary">Principal Researchers</h1>
=======
    <section className="flex h-full flex-col items-center py-10">
      <h1 className="mb-10 text-center text-4xl font-bold text-black">Advisors</h1>

>>>>>>> 5d34349a37b6760bb702ea2563437624c4f16aeb
      <div className="grid grid-cols-1 gap-8 px-8 md:grid-cols-2">
        {advisors.map(advisor => (
          <AdvisorProfileCard key={advisor.name} {...advisor} />
        ))}
      </div>
    </section>

    <section>
      <h1 className="mb-10 text-center text-4xl font-bold tex-primary">Advisors</h1>
      <div className="grid grid-cols-1 gap-8 px-8 md:grid-cols-2">
        {extraAdvisors.map(advisor=> (
          <AdvisorProfileCard key={advisor.name} {...advisor} />
        ))}
      </div>
    </section>
    </div>
  );
}

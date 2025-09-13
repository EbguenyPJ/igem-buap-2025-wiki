import { AdvisorProfileCard } from "@/components/attributions/AdvisorProfileCard";
import { advisors, extraAdvisors } from "@/consts/attributions-advisors";


export function Advisors() {
  return (
    <div className="space-y-16 px-4 md:px-8">
      <section>
      <h1 className="mt-10 mb-10 text-center text-4xl font-bold text-primary">Principal Researchers</h1>
      <div className="grid grid-cols-1 gap-8 px-8 md:grid-cols-2">
        {advisors.map(advisor => (
          <AdvisorProfileCard key={advisor.name} {...advisor} />
        ))}
      </div>
    </section>

    <section>
      <h1 className="mb-10 text-center text-4xl font-bold text-primary">Advisors</h1>
      <div className="grid grid-cols-1 gap-8 px-8 md:grid-cols-2">
        {extraAdvisors.map(advisor=> (
          <AdvisorProfileCard key={advisor.name} {...advisor} />
        ))}
      </div>
    </section>
    </div>
  );
}

import { AdvisorProfileCard } from "./../components/attributions/AdvisorProfileCard";
import { advisors } from "./../consts/attributions-advisors";

export function Advisors() {
  return (
    <section className="py-5">
      <h1 className="mb-10 text-3xl font-bold text-black">Principal Researchers</h1>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        {advisors.map(advisor => (
          <AdvisorProfileCard key={advisor.name} {...advisor} />
        ))}
      </div>
    </section>
  );
}

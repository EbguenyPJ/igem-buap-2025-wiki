import { AdvisorProfileCard } from "@/components/attributions/AdvisorProfileCard";
import { advisors } from "@/consts/attributions-advisors";

export function Advisors() {
  return (
    <section className="flex h-full flex-col items-center py-10">
      <h1 className="mb-10 text-center text-4xl font-bold text-black">Advisors</h1>

      <div className="grid grid-cols-1 gap-8 px-8 md:grid-cols-2">
        {advisors.map(advisor => (
          <AdvisorProfileCard key={advisor.name} {...advisor} />
        ))}
      </div>
    </section>
  );
}

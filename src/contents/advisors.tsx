import { AdvisorProfileCard } from "@/components/attributions/AdvisorProfileCard";
import { advisors } from "@/consts/attributions-advisors";

export function Advisors() {
  return (
    <section className="grid grid-cols-1 gap-8 px-8 md:grid-cols-2">
      {advisors.map(advisor => (
        <AdvisorProfileCard key={advisor.name} {...advisor} />
      ))}
    </section>
  );
}

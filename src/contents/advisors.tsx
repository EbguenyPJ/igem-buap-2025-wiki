import { AdvisorProfileCard } from "@/components/attributions/AdvisorProfileCard";
import { advisors } from "@/consts/attributions-advisors";

export function Advisors() {
  return (
    <section>
      <h1 className="mx-auto mb-10 max-w-[300px] text-center text-4xl font-bold text-black">
        Principal Researchers
      </h1>

      <div className="grid grid-cols-1 gap-8 px-8 md:grid-cols-2">
        {advisors.map(advisor => (
          <AdvisorProfileCard key={advisor.name} {...advisor} />
        ))}
      </div>
    </section>
  );
}

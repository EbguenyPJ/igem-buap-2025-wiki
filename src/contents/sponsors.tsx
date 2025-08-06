import { sponsors } from "@/consts/attributions-sponsors";
import { SponsorCard } from "@/components/attributions/SponsorCard";
import { TochtliGratefulAvatar } from "@/components/visuals/TochtliGratefulAvatar";

export function Sponsors() {
  return (
    <section>
      <h1 className="mx-auto mb-10 max-w-[300px] text-center text-4xl font-bold text-black">
        Collaborators
      </h1>

      <div className="relative grid grid-cols-1 gap-8 px-8 md:grid-cols-3">
        {sponsors.map(sponsor => (
          <SponsorCard key={sponsor.name} {...sponsor} />
        ))}
        <TochtliGratefulAvatar />
      </div>
    </section>
  );
}

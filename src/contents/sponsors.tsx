import { sponsors } from "@/consts/attributions-sponsors";
import { SponsorCard } from "@/components/attributions/SponsorCard";
import { TochtliGratefulAvatar } from "@/components/visuals/TochtliGratefulAvatar";

export function Sponsors() {
  return (
    <section>
      <h1 className="mb-10 text-center text-4xl font-bold text-black">Sponsors</h1>

      <div className="relative grid grid-cols-1 gap-8 px-8 md:grid-cols-3">
        {sponsors.map(sponsor => (
          <SponsorCard key={sponsor.name} {...sponsor} />
        ))}
        <TochtliGratefulAvatar />
      </div>
    </section>
  );
}

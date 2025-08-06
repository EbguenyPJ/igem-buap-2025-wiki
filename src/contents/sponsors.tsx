import { sponsors } from "@/consts/attributions-sponsors";
import { SponsorCard } from "@/components/attributions/SponsorCard";
import { TochtliGratefulAvatar } from "@/components/visuals/TochtliGratefulAvatar";

export function Sponsors() {
  return (
    <section className="relative grid grid-cols-1 gap-8 px-8 md:grid-cols-3">
      {sponsors.map(sponsor => (
        <SponsorCard key={sponsor.name} {...sponsor} />
      ))}
      <TochtliGratefulAvatar />
    </section>
  );
}

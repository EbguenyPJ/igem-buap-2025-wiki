import { sponsors } from "./../consts/attributions-sponsors";
import { SponsorCard } from "./../components/attributions/SponsorCard";
import { TochtliAvatar } from "./../components/visuals/TochtliAvatar";

export function Sponsors() {
  return (
    <section className="py-5">
      <h1 className="mb-10 text-3xl font-bold text-black">Sponsors</h1>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
        {sponsors.map(sponsor => (
          <SponsorCard key={sponsor.name} {...sponsor} />
        ))}
        <TochtliAvatar className="right-8 bottom-8" />
        <TochtliAvatar className="bottom-8 left-8" />
      </div>
    </section>
  );
}

const tochtliGratefulAvatar = "https://static.igem.wiki/teams/5575/wikisresource/tochtli-grateful.webp";
import { SponsorCard } from "@/components/attributions/SponsorCard";
import { TochtliAvatar } from "@/components/visuals/TochtliAvatar";
import { sponsors } from "@/consts/attributions-sponsors";

export function Sponsors() {
  return (
    <section className="flex h-full flex-col items-center py-10">
      <h1 className="mb-10 text-center text-4xl font-bold text-primary">Sponsors</h1>

      <div className="relative grid grid-cols-1 gap-8 px-8 md:grid-cols-3">
        {sponsors.map(sponsor => (
          <SponsorCard key={sponsor.name} {...sponsor} />
        ))}
        <TochtliAvatar
          className="pointer-events-none absolute right-[-1.5rem] bottom-2 hidden h-40 w-auto animate-bounce drop-shadow-md select-none md:bottom-4 md:block lg:right-[-2rem] lg:bottom-0 lg:h-56 xl:right-[5rem]"
          imageSrc={tochtliGratefulAvatar}
          altText="Tochtli Grateful"
        />
      </div>
    </section>
  );
}

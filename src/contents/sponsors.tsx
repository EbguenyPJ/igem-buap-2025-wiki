import tochtliGratefulAvatar from "@/assets/images/avatar/tochtli-grateful.png";
import { SponsorCard } from "@/components/attributions/SponsorCard";
import { TochtliAvatar } from "@/components/visuals/TochtliAvatar";
import { sponsors } from "@/consts/attributions-sponsors";

export function Sponsors() {
  return (
    <section className="flex h-full flex-col items-center py-10">
      <h1 className="mb-10 text-center text-4xl font-bold text-black">Sponsors</h1>

      <div className="relative grid grid-cols-1 gap-8 px-8 md:grid-cols-3">
        {sponsors.map(sponsor => (
          <SponsorCard key={sponsor.name} {...sponsor} />
        ))}
        <TochtliAvatar
          className="hidden md:block absolute bottom-2 md:bottom-4 lg:bottom-0 right-[-1.5rem] lg:right-[-2rem] xl:right-[5rem] h-40 lg:h-56 w-auto pointer-events-none select-none drop-shadow-md animate-bounce"
          imageSrc={tochtliGratefulAvatar}
          altText="Tochtli Grateful"
        />
      </div>
    </section>
  );
}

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
          className="fixed top-[50%] right-24 h-60 w-auto animate-bounce"
          imageSrc={tochtliGratefulAvatar}
          altText="Tochtli Grateful"
        />
      </div>
    </section>
  );
}

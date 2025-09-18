import { Member } from "@/types/member";
import { Badge } from "@/components/ui/badge";
import { TochtliAvatar } from "@/components/visuals/TochtliAvatar";
const tochtliWithPichia = "https://static.igem.wiki/teams/5575/wikisresource/tochtli-with-pichia.webp";

export function MemberCard({ name, avatarUrl, personalQuote, academicProfile, ...rest }: Member) {
  return (
    <article className="group overflow-hidden rounded-xl bg-igem-card-bg transition-all duration-500 hover:shadow-lg">
      <header className="flex flex-col items-center justify-center p-4">
        <figure className="relative">
          <TochtliAvatar
            imageSrc={tochtliWithPichia}
            altText="Tochtli With Pichia"
            className="pointer-events-none absolute bottom-0 left-[-36px] h-auto w-20 object-contain select-none"
          />
          <img
            src={avatarUrl}
            alt={`${name} - Profile Picture`}
            className="h-auto w-56 overflow-hidden rounded-md object-cover"
          />
        </figure>
        <hgroup className="mt-2 space-y-2 text-center leading-2.5">
          <Badge variant={"colaborator"}>{rest.role}</Badge>
          <h3 className="text-lg leading-5 font-semibold">{name}</h3>
          <q className="text-xs italic">{personalQuote}</q>
        </hgroup>
      </header>

      <div className="max-h-0 overflow-hidden transition-all duration-500 ease-in-out group-hover:max-h-96">
        <p className="p-4 text-justify text-xs leading-relaxed text-muted-foreground">
          {academicProfile}
        </p>
      </div>
    </article>
  );
}

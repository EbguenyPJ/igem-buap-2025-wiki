import { Member } from "@/types/member";
import { Badge } from "@/components/ui/badge";

export function MemberCard({ name, avatarUrl, personalQuote, academicProfile, ...rest }: Member) {
  return (
    <article className="group overflow-hidden rounded-xl bg-igem-card-bg transition-all duration-500 hover:shadow-lg">
      <header className="flex flex-col items-center justify-center p-4">
        <img
          src={avatarUrl}
          alt={`${name} - Profile Picture`}
          className="h-auto w-56 overflow-hidden rounded-md object-cover"
        />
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

import { Team } from "@/types/team";

export function TeamCard({ name, members, logoUrl }: Team) {
  return (
    <article className="flex items-center gap-x-4 rounded-4xl bg-igem-card-bg px-4">
      <img src={logoUrl} alt={`Team ${name} - Logo`} className="aspect-square size-30" />
      <div className="flex flex-col p-4">
        <h3 className="text-lg font-semibold">{name}</h3>
        <ul>
          {members.map((member, index) => (
            <li key={index}>{member.name}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}

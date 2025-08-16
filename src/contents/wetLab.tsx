import { MemberCard } from "@/components/team/MemberCard";
import { TEAMS_MEMBERS } from "@/consts/teams-members";
const teamWetLab = TEAMS_MEMBERS[3];

export function WetLab() {
  return (
    <section className="flex h-full flex-col items-center py-10">
      <header className="flex flex-col items-center justify-center gap-x-4 gap-y-4 md:flex-row">
        <img
          src={teamWetLab.logoUrl}
          alt={`Team ${teamWetLab.name} - Logo`}
          className="aspect-square size-24"
        />
        <h2 className="text-center text-2xl font-bold">{teamWetLab.name}</h2>
      </header>

      <div className="mt-8 grid grid-cols-1 gap-6 px-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {teamWetLab.members.map(({ name, avatarUrl, ...rest }, index) => (
          <MemberCard key={index} name={name} avatarUrl={avatarUrl} {...rest} />
        ))}
      </div>
    </section>
  );
}

import { Badge } from "@/components/ui/badge";
import { Collaborator } from "@/types/collaborator";
import { MailIcon } from "lucide-react";

const tochtliWithPichia = "https://static.igem.wiki/teams/5575/wikisresource/tochtli-with-pichia.webp";
import { TochtliAvatar } from "@/components/visuals/TochtliAvatar";

export function CollaboratorProfileCard({
  avatar,
  fullName,
  degree,
  institutionalEmail,
  profileDescription,
}: Collaborator) {
  return (
    <article className="group flex flex-col items-center gap-y-4 rounded-2xl bg-igem-card-bg p-8">
      <figure className="relative">
        <TochtliAvatar
          imageSrc={tochtliWithPichia}
          altText="Tochtli With Pichia"
          className="absolute bottom-0 left-[-36px] h-auto w-20 object-contain transition-transform duration-300 ease-in-out hover:scale-105 sm:left-[-36px] md:left-[-36px]"
        />

        <img
          src={avatar}
          alt={`Avatar - ${fullName}`}
          className="h-auto w-56 rounded-md object-cover"
        />
      </figure>
      <div className="flex flex-col gap-y-4">
        <h3 className="text-center text-2xl font-bold">{fullName}</h3>

        <Badge variant="colaborator" className="self-center">
          {degree}
        </Badge>

        <div className="flex max-h-0 flex-col justify-center gap-y-4 overflow-hidden transition-all duration-500 ease-in-out group-hover:max-h-96">
          <p className="px-6 text-justify text-xs leading-relaxed text-muted-foreground">
            {profileDescription}
          </p>
        </div>

        <a
          href={`mailto:${institutionalEmail}`}
          className="group inline-flex items-center justify-center gap-x-2 text-center text-gray-600"
        >
          <MailIcon size={20} />
          <span className="text-pretty group-hover:underline group-hover:underline-offset-4">
            {institutionalEmail}
          </span>
        </a>
      </div>
    </article>
  );
}

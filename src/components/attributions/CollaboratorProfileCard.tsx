import { Badge } from "@/components/ui/badge";
import { Collaborator } from "@/types/collaborator";
import { MailIcon } from "lucide-react";

import tochtliWithPichia from "@/assets/images/avatar/tochtli-with-pichia.png";
import { TochtliAvatar } from "@/components/visuals/TochtliAvatar";

export function CollaboratorProfileCard({
  avatar,
  fullName,
  degree,
  linkedIn,
  institutionalEmail,
  role,
  origin,
  profileDescription,
  personalQuote,
}: Collaborator) {
  return (
    <article className="flex flex-col items-center gap-y-4 rounded-2xl bg-igem-card-bg p-8">
      <figure className="relative">
        <TochtliAvatar
          imageSrc={tochtliWithPichia}
          altText="Tochtli With Pichia"
          className="absolute bottom-0 -left-9 h-30 w-auto object-cover transition-transform duration-300 ease-in-out hover:scale-110"
        />

        <img
          src={avatar}
          alt={`Avatar - ${name}`}
          className="h-auto w-56 rounded-md object-cover"
        />
      </figure>
      <div className="flex flex-col gap-y-4">
        <h3 className="text-center text-2xl font-bold">{fullName}</h3>
        <Badge variant="colaborator" className="self-center">
          {degree}
        </Badge>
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

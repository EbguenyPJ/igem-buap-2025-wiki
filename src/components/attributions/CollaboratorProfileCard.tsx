import { Collaborator } from "@/types/collaborator";
import { MailIcon } from "lucide-react";
import { TochtliWithPichiaAvatar } from "@/components/visuals/TochtliWithPichiaAvatar";
import { Badge } from "@/components/ui/badge";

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
        <TochtliWithPichiaAvatar />
        <img
          src={avatar}
          alt={`Avatar - ${name}`}
          className="h-auto w-56 rounded-md object-cover"
        />
      </figure>
      TEST TEST TEST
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

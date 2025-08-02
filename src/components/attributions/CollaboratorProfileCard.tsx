import { Collaborator } from "./../../types/collaborator";
import { MailIcon } from "lucide-react";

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
    <article
      key={fullName}
      className="flex flex-col items-center gap-y-4 rounded-2xl bg-[#edf5ff] p-8"
    >
      <img
        src={avatar}
        alt={`Avatar - ${fullName}`}
        className="h-auto w-56 rounded-md object-cover"
      />
      <div className="flex flex-col gap-y-4">
        <h3 className="text-center text-2xl font-bold">{fullName}</h3>
        <p className="text-justify text-pretty text-black">{degree}</p>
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

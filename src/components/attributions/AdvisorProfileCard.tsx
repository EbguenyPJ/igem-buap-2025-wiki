import { Advisor } from "./../../types/advisor";
import { MailIcon } from "lucide-react";

export function AdvisorProfileCard({ name, semblance, avatar, email }: Advisor) {
  return (
    <article key={name} className="flex flex-col items-center gap-y-4 rounded-2xl bg-[#edf5ff] p-8">
      <img src={avatar} alt={`Avatar - ${name}`} className="h-auto w-56 rounded-md object-cover" />
      <div className="flex flex-col gap-y-4">
        <h3 className="text-center text-2xl font-bold">{name}</h3>
        <p className="text-justify text-pretty text-black">{semblance}</p>
        <a
          href={`mailto:${email}`}
          className="group inline-flex items-center justify-center gap-x-2 text-center text-gray-600"
        >
          <MailIcon size={20} />
          <span className="text-pretty group-hover:underline group-hover:underline-offset-4">
            {email}
          </span>
        </a>
      </div>
    </article>
  );
}

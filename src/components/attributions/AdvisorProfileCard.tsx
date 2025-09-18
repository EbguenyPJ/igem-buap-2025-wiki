import { Card, CardContent } from "@/components/ui/card";
import { Advisor } from "@/types/advisor";
import { MailIcon } from "lucide-react";
import { TochtliAvatar } from "@/components/visuals/TochtliAvatar";
const tochtliIntroducing = "https://static.igem.wiki/teams/5575/wikisresource/tochtli-introducing.webp";

export function AdvisorProfileCard({ name, semblance, avatar, email }: Advisor) {
  return (
    <Card className="group overflow-hidden border-border bg-igem-card-bg transition-all duration-500 hover:shadow-lg">
      <CardContent className="p-0">
        <div className="flex flex-col items-center justify-center p-4">
          <div className="relative">
            <figure className="relative h-auto w-56">
              <img
                src={avatar}
                alt={name}
                className="h-full w-full overflow-hidden rounded-md object-cover"
              />
              <TochtliAvatar
                className="absolute bottom-0 left-[-42px] h-auto w-20 object-contain transition-transform duration-300 ease-in-out hover:scale-105 sm:left-[-42px] md:left-[-42px]"
                imageSrc={tochtliIntroducing}
                altText="Tochtli Introducing"
              />
            </figure>
          </div>
          <h3 className="mt-4 text-center text-lg font-semibold text-foreground">{name}</h3>
        </div>

        <div className="flex max-h-0 flex-col justify-center gap-y-4 overflow-hidden transition-all duration-500 ease-in-out group-hover:max-h-96">
          <p className="px-6 text-justify text-xs leading-relaxed text-muted-foreground">
            {semblance}
          </p>

          <a
            href={`mailto:${email}`}
            className="inline-flex items-center justify-center gap-x-2 text-center text-gray-600 hover:underline hover:underline-offset-4"
          >
            <MailIcon size={20} />
            <span className="text-pretty">{email}</span>
          </a>
        </div>
      </CardContent>
    </Card>
  );
}

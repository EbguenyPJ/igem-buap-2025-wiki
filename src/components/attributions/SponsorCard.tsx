import { Sponsor } from "@/types/sponsor";
import { Card, CardContent } from "@/components/ui/card";

export function SponsorCard({ name, description, logo }: Sponsor) {
  return (
    <Card className="group relative items-center justify-center overflow-hidden border-border bg-igem-card-bg transition-all duration-500 hover:shadow-lg">
      <CardContent className="p-0">
        <div className="flex flex-col items-center justify-center p-4">
          <figure className="w-full h-40 md:h-44 lg:h-48 overflow-hidden mx-auto flex items-center justify-center bg-white rounded-md border border-gray-100">
            <img
              src={logo}
              alt={name}
              className="w-full h-full object-contain p-4 scale-100"
            />
          </figure>
        </div>

        <div className="flex max-h-0 flex-col justify-center gap-y-4 overflow-hidden transition-all duration-500 ease-in-out group-hover:max-h-96 px-6">
          <h3 className="mt-4 text-center text-lg font-semibold text-primary">{name}</h3>
          <p className="px-6 text-justify text-xs leading-relaxed text-muted-foreground">
            {description}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

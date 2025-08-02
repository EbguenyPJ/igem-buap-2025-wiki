import { Sponsor } from "./../../types/sponsor";

export function SponsorCard({ name, description, logo }: Sponsor) {
  return (
    <article key={name} className="flex flex-col items-center gap-y-4 rounded-2xl bg-[#edf5ff] p-8">
      <img src={logo} alt={`Avatar - ${name}`} className="h-auto w-64 rounded-md object-cover" />
      <div className="flex flex-col gap-y-4">
        <p className="text-justify text-pretty text-black">{description}</p>
      </div>
    </article>
  );
}

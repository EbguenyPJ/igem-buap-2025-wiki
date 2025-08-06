import { CollaboratorProfileCard } from "@/components/attributions/CollaboratorProfileCard";
import { collaborators } from "@/consts/attributions-collaborators";

export function Collaborators() {
  return (
    <section>
      <h1 className="mx-auto mb-10 max-w-[300px] text-center text-4xl font-bold text-black">
        Collaborators
      </h1>

      <div className="grid grid-cols-1 gap-8 px-8 md:grid-cols-2">
        {collaborators.map(collaborator => (
          <CollaboratorProfileCard key={collaborator.fullName} {...collaborator} />
        ))}
      </div>
    </section>
  );
}

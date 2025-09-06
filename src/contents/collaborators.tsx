import { CollaboratorProfileCard } from "@/components/attributions/CollaboratorProfileCard";
import { collaborators } from "@/consts/attributions-collaborators";

export function Collaborators() {
  return (
    <section className="flex h-full flex-col items-center py-10">
      <h1 className="mb-10 text-center text-4xl font-bold text-primary">Collaborators</h1>

      <div className="grid grid-cols-1 gap-8 px-8 md:grid-cols-2">
        {collaborators.map(collaborator => (
          <CollaboratorProfileCard key={collaborator.fullName} {...collaborator} />
        ))}
      </div>
    </section>
  );
}

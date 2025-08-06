import { CollaboratorProfileCard } from "@/components/attributions/CollaboratorProfileCard";
import { collaborators } from "@/consts/attributions-collaborators";

export function Collaborators() {
  return (
    <section className="grid grid-cols-1 gap-8 px-8 md:grid-cols-2">
      {collaborators.map(collaborator => (
        <CollaboratorProfileCard key={collaborator.fullName} {...collaborator} />
      ))}
    </section>
  );
}

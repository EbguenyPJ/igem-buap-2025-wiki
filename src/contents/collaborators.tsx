import { CollaboratorProfileCard } from "./../components/attributions/CollaboratorProfileCard";
import { collaborators } from "./../consts/attributions-collaborators";

export function Collaborators() {
  return (
    <section className="py-5">
      <h1 className="mb-10 text-3xl font-bold text-black">Collaborators</h1>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        {collaborators.map(collaborator => (
          <CollaboratorProfileCard key={collaborator.fullName} {...collaborator} />
        ))}
      </div>
    </section>
  );
}

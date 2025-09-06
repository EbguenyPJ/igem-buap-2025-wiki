import { TochtliDialogueUnified } from "@/components/visuals/TochtliDialogueVector2";
import { vectorDialogues } from "@/consts/dialogues/vector-dialogs";

export function Description() {
  return (
    <section className="flex h-full flex-col items-center p-8">
      <div className="bg-white/90 rounded-lg p-6 m-4 shadow-lg">
        <h1 className="text-4xl font-bold text-primary mb-4">Genetic construction</h1>
        <p className="text-lg text-gray-700 mb-4">
          Vector construction process for the production of recombinant proteins in Pichia Pastoris.
        </p>
      </div>
      {vectorDialogues.map(dialogVector => (
        <TochtliDialogueUnified key={dialogVector.id} {...dialogVector} />
      ))}
    </section>
  );
}
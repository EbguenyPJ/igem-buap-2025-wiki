import { TochtliDialogue } from "@/components/visuals/TochtliDialogue";
import { homeDialogues } from "@/consts/dialogues/home-dialogs";

export function Home() {
  return (
    <section className="flex h-full flex-col items-center p-8">
      <div className="bg-white/90 rounded-lg p-6 m-4 shadow-lg">
        <h1 className="text-4xl font-bold text-primary mb-4">Welcome to BUAP-Puebla iGEM 2025!</h1>
        <p className="text-lg text-gray-700 mb-4">
          Testing if the page renders correctly. If you can see this, the React app is working!
        </p>
      </div>
      {homeDialogues.map(dialog => (
        <TochtliDialogue key={dialog.id} {...dialog} />
      ))}
    </section>
  );
}

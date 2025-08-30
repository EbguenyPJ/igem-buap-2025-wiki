import { TochtliDialogue } from "@/components/visuals/TochtliDialogue";
import { homeDialogues } from "@/consts/dialogues/home-dialogs";

export function Home() {
  return (
    <section className="flex h-full flex-col items-center p-8">
      <div className="m-4 rounded-lg bg-white/90 p-6 shadow-lg">
        <h1 className="mb-4 text-4xl font-bold text-primary">Welcome to BUAP-Puebla iGEM 2025!</h1>
        <p className="mb-4 text-lg text-gray-700">
          Testing if the page renders correctly. If you can see this, the React app is working!
        </p>
      </div>
      {homeDialogues.map(dialog => (
        <TochtliDialogue key={dialog.id} {...dialog} />
      ))}
    </section>
  );
}

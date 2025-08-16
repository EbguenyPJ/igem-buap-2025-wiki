import { TochtliDialogue } from "@/components/visuals/TochtliDialogue";
import { homeDialogues } from "@/consts/dialogues/home-dialogs";

export function Home() {
  return (
    <section className="flex h-full flex-col items-center">
      {homeDialogues.map(dialog => (
        <TochtliDialogue key={dialog.id} {...dialog} />
      ))}
    </section>
  );
}

import tochtliHappyAvatar from "@/assets/images/avatar/tochtli-happy-avatar.png";
import { SpeechBubble } from "@/components/ui/SpeechBubble";

export function Home() {
  return (
    <section className="flex flex-col items-center">
      <div className="flex flex-col items-center gap-8 md:flex-row md:items-center md:gap-14">
        <SpeechBubble
          direction="right"
          className="max-w-xs text-center text-xs font-medium text-pretty md:max-w-sm md:text-sm lg:text-base"
        >
          Hi everyone! My name's Tochtli, I'm a small volcano rabbit with a passion for science and
          innovation. I love exploring the world of synthetic biology and discovering new ways of
          improving people's lives.
        </SpeechBubble>
        <img
          src={tochtliHappyAvatar}
          alt="Tochtli happy avatar"
          className="-mt-4 w-60 max-w-xs drop-shadow-[0_6px_10px_rgba(0,0,0,0.25)] md:mt-0 md:w-72 lg:w-80"
        />
      </div>
    </section>
  );
}

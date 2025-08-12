import { SpeechBubble } from "@/components/visuals/SpeechBubble";
import { TochtliAvatar } from "@/components/visuals/TochtliAvatar";
import { Dialog } from "@/types/dialog";

export function TochtliDialogue({ text, avatarSrc, avatarAltText, directionsTail }: Dialog) {
  return (
    <div className="flex min-h-[calc(100vh-5rem)] w-full flex-col items-center justify-center gap-8 md:flex-row md:items-center md:gap-14">
      <SpeechBubble
        directions={directionsTail}
        className="max-w-xs text-center text-xs font-medium text-pretty md:max-w-sm md:text-sm lg:text-base"
      >
        {text}
      </SpeechBubble>

      <TochtliAvatar
        imageSrc={avatarSrc}
        altText={avatarAltText}
        className="w-60 max-w-xs md:w-72 lg:w-80"
      />
    </div>
  );
}

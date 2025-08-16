import { SpeechBubble } from "@/components/visuals/SpeechBubble";
import { TochtliAvatar } from "@/components/visuals/TochtliAvatar";
import { cn } from "@/lib/utils";
import { Dialog } from "@/types/dialog";
import { useEffect, useRef, useState } from "react";

export function TochtliDialogue({
  text,
  avatarSrc,
  avatarAltText,
  directionsTail,
  changeDirection,
}: Dialog) {
  const [isVisible, setIsVisible] = useState(false);
  const [hasBeenVisible, setHasBeenVisible] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        // Si el elemento entra en el viewport
        if (entries[0].isIntersecting) {
          setIsVisible(true);
          setHasBeenVisible(true);
        }
        // Si el elemento sale del viewport y ya había sido visible antes
        else if (hasBeenVisible) {
          setIsVisible(false);
        }
      },
      { threshold: 0.2, rootMargin: "-100px 0px" }
    );

    const currentRef = dialogRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [isVisible, hasBeenVisible]);

  return (
    <div
      ref={dialogRef}
      className={cn(
        "flex min-h-[calc(100vh-5rem)] w-full -translate-x-20 flex-col items-center justify-center gap-8 opacity-0 transition-all duration-700 ease-in-out md:flex-row md:items-center md:gap-14",
        {
          "translate-x-0 scale-100 rotate-0 opacity-100": isVisible,
          "translate-x-20 scale-95 rotate-3 opacity-0": !isVisible,
          "md:flex-row-reverse": changeDirection,
        }
      )}
    >
      <SpeechBubble
        directions={directionsTail}
        className="max-w-xs text-center text-xs font-medium text-pretty md:max-w-sm md:text-sm lg:text-base"
      >
        {text}
      </SpeechBubble>

      <TochtliAvatar
        imageSrc={avatarSrc}
        altText={avatarAltText}
        className={cn("w-60 max-w-xs md:w-72 lg:w-80", {
          "rotate-y-180": changeDirection,
        })}
      />
    </div>
  );
}

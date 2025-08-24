import { SpeechBubble } from "@/components/visuals/SpeechBubble";
import { TochtliAvatar } from "@/components/visuals/TochtliAvatar";
import { cn } from "@/lib/utils";
import { Dialog } from "@/types/dialog";
import { useEffect, useRef, useState } from "react";

export function TochtliDialogue({
  text,
  avatarSrc,
  avatarAltText,
  avatar2Src,
  avatar2AltText,
  directionsTail,
  changeDirection,
}: Dialog) {
  const [isVisible, setIsVisible] = useState(false);
  const [hasBeenVisible, setHasBeenVisible] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
          setHasBeenVisible(true);
        } else if (hasBeenVisible) {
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

  const isDual = Boolean(avatar2Src);

  /* Layout contract:
   - Single avatar: bubble + avatar (old behavior)
   - Dual avatars: bubble centered with two avatars on each side in desktop, stacked on mobile
   - changeDirection still flips the primary layout on md+ as before
  */

  return (
    <div
      ref={dialogRef}
      className={cn(
        "-translate-x-20 gap-8 ease-in-out md:items-center md:gap-14 flex min-h-[calc(100vh-5rem)] w-full flex-col items-center justify-center opacity-0 transition-all duration-700",
        {
          "translate-x-0 scale-100 rotate-0 opacity-100": isVisible,
          "translate-x-20 scale-95 rotate-3 opacity-0": !isVisible,
          // keep md:flex-row or md:flex-row-reverse only for single avatar or when changeDirection is desired
        }
      )}
    >
      {isDual ? (
        // Dual avatar layout
        <div
          className={cn(
            "gap-6 md:flex-row md:items-center md:justify-center md:gap-10 flex w-full flex-col items-center justify-center",
            { "md:flex-row-reverse": changeDirection }
          )}
        >
          {/* <div className="gap-3 md:items-end flex flex-col items-center"> */}
          <TochtliAvatar
            imageSrc={avatarSrc}
            altText={avatarAltText}
            className={cn("h-40 max-h-xs md:h-56 lg:h-64", {
              "rotate-y-180": changeDirection,
            })}
          />
          {/* </div> */}

          <SpeechBubble
            directions={directionsTail}
            className="max-w-xs text-xs font-medium md:max-w-sm md:text-sm lg:text-base text-center text-pretty"
          >
            {text}
          </SpeechBubble>

          {/* <div className="gap-3 md:items-start flex flex-col items-center"> */}
          {avatar2Src && avatar2AltText ? (
            <TochtliAvatar
              imageSrc={avatar2Src}
              altText={avatar2AltText}
              className={cn("h-40 max-h-xs md:h-56 lg:h-64", {
                "rotate-y-180": !changeDirection,
              })}
            />
          ) : null}
          {/* </div> */}
        </div>
      ) : (
        // Single avatar: keep old markup and behavior
        <div
          className={cn(
            "gap-8 md:flex-row md:gap-14 flex w-full flex-col items-center justify-center",
            {
              "md:flex-row-reverse": changeDirection,
            }
          )}
        >
          <SpeechBubble
            directions={directionsTail}
            className="max-w-xs text-xs font-medium md:max-w-sm md:text-sm lg:text-base text-center text-pretty"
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
      )}
    </div>
  );
}

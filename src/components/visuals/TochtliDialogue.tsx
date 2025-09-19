// src/components/TochtliDialogue.tsx

import { SpeechBubble } from "@/components/visuals/SpeechBubble";
import { TochtliAvatar } from "@/components/visuals/TochtliAvatar";
import { cn } from "@/lib/utils";
import { Dialog } from "@/types/dialog";
import { useEffect } from "react"; // Se usa para el audio
import { motion } from "framer-motion";
import { Parallax } from "react-scroll-parallax";
import { TypeAnimation } from "react-type-animation";
import { homeDialogues } from "@/consts/dialogues/home-dialogs";

export function TochtliDialogue({
  text,
  avatarSrc,
  avatarAltText,
  avatar2Src,
  avatar2AltText,
  directionsTail,
  changeDirection,
  isScientific,
  audioSrc,
  audioUnlocked,
}: Dialog) {
  useEffect(() => {
    if (!audioSrc || !audioUnlocked) return;

    const audio = new Audio(audioSrc);
    audio.play();

    return () => {
      audio.pause();
    };
  }, [audioSrc, audioUnlocked]);

  const isDual = Boolean(avatar2Src);

  const animationVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.7 } },
    exit: { opacity: 0, scale: 0.8, transition: { duration: 0.3 } },
  };

  return (
    <motion.div
      variants={animationVariants}
      initial="hidden"
      animate="visible" 
      exit="exit"
      className={cn(
        "gap-8 md:items-center md:gap-14 flex min-h-[calc(100vh-5rem)] w-full flex-col items-center justify-center"
      )}
    >
      {isDual ? (
        <div
          className={cn(
            "gap-6 md:flex-row md:items-center md:justify-center md:gap-10 flex w-full flex-col items-center justify-center",
            { "md:flex-row-reverse": changeDirection }
          )}
        >
          <Parallax speed={-8}>
            <TochtliAvatar
              imageSrc={avatarSrc}
              altText={avatarAltText}
              isScientific={isScientific}
              className={cn("h-40 max-h-xs md:h-56 lg:h-64", {
                "rotate-y-180": changeDirection,
              })}
            />
          </Parallax>
          <Parallax speed={5}>
            <SpeechBubble
              directions={directionsTail}
              className="max-w-xs text-xs font-medium md:max-w-sm md:text-sm lg:text-base text-center text-pretty"
            >
              <TypeAnimation
                sequence={[text]}
                wrapper="span"
                speed={70}
                cursor={true}
                repeat={0}
              />
            </SpeechBubble>
          </Parallax>
          {avatar2Src && avatar2AltText && (
            <Parallax speed={-8}>
              <TochtliAvatar
                imageSrc={avatar2Src}
                altText={avatar2AltText}
                isScientific={isScientific}
                className={cn("h-40 max-h-xs md:h-56 lg:h-64", {
                  "rotate-y-180": !changeDirection,
                }, (homeDialogues.find(d => d.id === 4) as any)?.avatar2ClassName)}
              />
            </Parallax>
          )}
        </div>
      ) : (
        <div
          className={cn(
            "gap-8 md:flex-row md:gap-14 flex w-full flex-col items-center justify-center",
            { "md:flex-row-reverse": changeDirection }
          )}
        >
          <Parallax speed={5}>
            <SpeechBubble
              directions={directionsTail}
              className="max-w-xs text-xs font-medium md:max-w-sm md:text-sm lg:text-base text-center text-pretty"
            >
              <TypeAnimation
                sequence={[text]}
                wrapper="span"
                speed={70}
                cursor={true}
                repeat={0}
              />
            </SpeechBubble>
          </Parallax>
          <Parallax speed={-8}>
            <TochtliAvatar
              imageSrc={avatarSrc}
              altText={avatarAltText}
              isScientific={isScientific}
              className={cn("w-60 max-w-xs md:w-72 lg:w-80", {
                "rotate-y-180": changeDirection,
              })}
            />
          </Parallax>
        </div>
      )}
    </motion.div>
  );
}
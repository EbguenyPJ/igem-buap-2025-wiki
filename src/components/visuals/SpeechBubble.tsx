import { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Direction = "right" | "left" | "up" | "down";

interface SpeechBubbleProps {
  children: ReactNode;
  directions: {
    mobile: Direction;
    desktop: Direction;
  };
  className?: string;
  isVisible?: boolean; 
}

export function SpeechBubble({ children, directions, className, isVisible }: SpeechBubbleProps) {
  
  const tailBase =
    "absolute w-5 h-5 rotate-45 border inherit z-[-1] border-slate-300/60 bg-white/90 shadow dark:border-white/20 dark:bg-white/10";

  const positions: Record<Direction, string> = {
    right: "top-1/2 left-full -ml-2.5 -translate-y-1/2",
    left: "top-1/2 right-full -mr-2.5 -translate-y-1/2",
    up: "bottom-full left-1/2 -mb-2.5 -translate-x-1/2",
    down: "top-full left-1/2 -mt-2.5 -translate-x-1/2",
  };

  return (
    <div
      className={cn(
        "relative isolate rounded-3xl border border-slate-300/60 bg-white/90 px-6 py-4 text-slate-900 shadow-lg backdrop-blur-sm dark:border-white/20 dark:bg-white/10 dark:text-slate-100",
        "talavera-texture",
        "transition-shadow duration-500",
        { "animate-border-pulse": isVisible }, 
        className
      )}
      role="note"
    >
      <span
        aria-hidden="true"
        className={cn(tailBase, positions[directions.mobile], "sm:hidden")}
      />
      <span
        aria-hidden="true"
        className={cn(tailBase, positions[directions.desktop], "hidden sm:block")}
      />
      {children}
    </div>
  );
}
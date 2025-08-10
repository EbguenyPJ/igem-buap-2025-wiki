import { ReactNode } from "react";

interface SpeechBubbleProps {
  children: ReactNode;
  direction?: "right" | "left" | "up" | "down";
  className?: string;
}

export function SpeechBubble({ children, direction = "right", className = "" }: SpeechBubbleProps) {
  const tailBase = "absolute w-5 h-5 rotate-45 border inherit z-[-1]";
  let tailPosition = "";
  switch (direction) {
    case "right":
      tailPosition = "left-full top-1/2 -translate-y-1/2 -ml-2";
      break;
    case "left":
      tailPosition = "right-full top-1/2 -translate-y-1/2 -mr-2";
      break;
    case "up":
      tailPosition = "bottom-full left-1/2 -translate-x-1/2 -mb-2";
      break;
    case "down":
      tailPosition = "top-full left-1/2 -translate-x-1/2 -mt-2";
      break;
  }
  return (
    <div
      className={[
        "relative isolate rounded-3xl border border-slate-300/60 bg-white/90 px-6 py-4 text-slate-900 shadow-lg backdrop-blur-sm dark:border-white/20 dark:bg-white/10 dark:text-slate-100",
        "leading-snug",
        className,
      ].join(" ")}
      role="note"
    >
      <span
        aria-hidden="true"
        className={[
          tailBase,
          tailPosition,
          "border-slate-300/60 bg-white/90 shadow dark:border-white/20 dark:bg-white/10",
        ].join(" ")}
      />
      {children}
    </div>
  );
}

export default SpeechBubble;

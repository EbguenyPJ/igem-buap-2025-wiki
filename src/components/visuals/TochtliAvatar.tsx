import tochtliHappyAvatar from "@/assets/images/avatar/tochtli-happy-avatar.png";
import { cn } from "@/lib/utils";

export function TochtliAvatar({ className }: { className?: string }) {
  return (
    <img
      src={tochtliHappyAvatar}
      alt="Tochtli Happy Avatar"
      className={cn("fixed z-10 h-auto w-24 animate-bounce object-cover", className)}
    />
  );
}

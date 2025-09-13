import { cn } from "@/lib/utils";

interface AvatarProps {
  imageSrc?: string;
  altText?: string;
  className?: string;
  isScientific?: boolean;
}

export function TochtliAvatar({ imageSrc, altText, className, isScientific }: AvatarProps) {
  return (
    <img
      src={imageSrc}
      alt={altText}
      className={cn(
        "object-contain drop-shadow-[0_6px_10px_rgba(0,0,0,0.25)] select-none transition-all duration-300 ease-in-out",
        className,
        { "interactive-avatar": isScientific } 
      )}
    />
  );
}

import patternBackground from "@/assets/images/pattern-poblano.webp";

export function PatternBackground({ className }: { className?: string }) {
  return (
    <div className={`pointer-events-none fixed inset-0 -z-10 h-full ${className ?? ""}`}>
      <img
        src={patternBackground}
        alt="Pattern background"
        className="h-screen w-screen object-cover"
      />
    </div>
  );
}

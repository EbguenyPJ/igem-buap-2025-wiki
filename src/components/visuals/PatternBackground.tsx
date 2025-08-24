import patternBackground from "@/assets/images/pattern-poblano.webp";

export function PatternBackground({ className }: { className?: string }) {
  return (
    <div className={`fixed inset-0 -z-10 h-full pointer-events-none ${className ?? ""}`}>
      <img
        src={patternBackground}
        alt="Pattern background"
        className="h-screen w-screen object-cover"
      />
    </div>
  );
}

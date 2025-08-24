import patternBackground from "./../assets/images/background-pattern.jpg";

export function PatternBackground({ className }: { className?: string }) {
  return (
    <div className="fixed inset-0 -z-10 h-full">
      <img
        src={patternBackground}
        alt="Pattern Background"
        className="h-screen w-screen object-cover"
      />
    </div>
  );
}

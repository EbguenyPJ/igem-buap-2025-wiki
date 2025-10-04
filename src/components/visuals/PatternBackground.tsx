export function PatternBackground({ className }: { className?: string }) {
  return (
    <div className={`pointer-events-none fixed inset-0 -z-10 h-full ${className ?? ""}`}>
      <img
        src="https://static.igem.wiki/teams/5575/wikisresource/home/img-3109.webp"
        alt="Pattern background"
        className="h-screen w-screen object-cover"
      />
    </div>
  );
}

interface HeaderProps {
  title: string;
  lead: string;
}

export function Header({ title, lead }: HeaderProps) {
  return (
    <header className="mx-auto mb-10 max-w-[300px]">
      <h1 className="text-center text-4xl font-bold text-black">{title}</h1>
    </header>
  );
}

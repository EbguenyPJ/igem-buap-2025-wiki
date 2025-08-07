interface HeaderProps {
  name: string;
  lead: string;
}

export function Header({ name, lead }: HeaderProps) {
  return (
    <header className="mx-auto mb-10">
      <h1 className="text-center text-4xl font-bold text-black">{name}</h1>
    </header>
  );
}

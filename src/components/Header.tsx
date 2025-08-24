interface HeaderProps {
  title: string;
}

export function Header({ title }: HeaderProps) {
  return (
    <header className="mx-auto mb-10">
      <h1 className="text-center text-4xl font-bold text-black">{title}</h1>
    </header>
  );
}

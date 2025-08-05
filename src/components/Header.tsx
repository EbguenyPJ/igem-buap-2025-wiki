interface HeaderProps {
  title: string;
  lead: string;
}

export function Header({ title, lead }: HeaderProps) {
  return (
    <header className="bg-hero mb-5 py-5">
      <div className="container h-100">
        <div className="row align-items-center h-100">
          <div className="col-lg-12">
            <h1 className="display-4 mt-5 mb-2 text-white">{title}</h1>
            <p className="lead text-white-50 mb-5">{lead}</p>
          </div>
        </div>
      </div>
    </header>
  );
}

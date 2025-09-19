import NotebookDocumentation from '../components/notebook/NotebookDocumentation';

export function Notebook() {
  return (
    <div className="mx-auto mt-24 mb-20 max-w-6xl">
      <h1 className="font-Poppins mb-10 text-center text-4xl font-bold text-primary">
        Notebook
      </h1>

      <NotebookDocumentation />
    </div>
  );
}

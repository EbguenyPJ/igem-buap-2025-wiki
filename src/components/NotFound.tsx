import { Link } from "react-router-dom";

export function NotFound() {
  return (
    <div className="mx-auto w-full max-w-7xl text-center">
      <h1 className="not-found-title" style={{ fontSize: "100pt" }}>
        404
      </h1>
      <div className="my-5">
        <Link to="/" className="btn btn-secondary btn-lg">
          Back to Home
        </Link>
      </div>
    </div>
  );
}

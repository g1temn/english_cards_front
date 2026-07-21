import { Link } from "react-router-dom";

export default function PageNotFound() {
  return (
    <div className="px-7 flex flex-col items-center justify-center h-screen bg-bg-main font-ja text-center">
      <h1 className="text-7xl font-bold mb-4 text-text-main">
        404 - Page Not Found
      </h1>
      <p className="mb-4 text-lg text-text-accent font-light">
        The page you are looking for does not exist.
      </p>
      <Link
        to="/"
        className="underline text-text-main font-semibold text-lg transition duration-150 hover:text-text-accent"
      >
        Go back to Home
      </Link>
    </div>
  );
}

import { Link } from "react-router-dom";

export function NotFoundPage() {
  return (
    <div className="p-10 text-center">
      <h1 className="text-3xl font-bold text-slate-900">Page Not Found</h1>
      <Link to="/dashboard" className="mt-4 inline-block text-blue-600">
        Go to Dashboard
      </Link>
    </div>
  );
}

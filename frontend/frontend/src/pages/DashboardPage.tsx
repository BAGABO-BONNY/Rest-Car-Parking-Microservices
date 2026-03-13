import { useAuth } from "../context/AuthContext";

export function DashboardPage() {
  const { user } = useAuth();

  return (
    <div>
      <h2 className="text-2xl font-bold text-slate-900">Dashboard</h2>
      <p className="mt-1 text-slate-600">
        Welcome {user?.first_name} {user?.last_name}.
      </p>

      <div className="mt-5 grid gap-4 md:grid-cols-3">
        {[
          ["Manage Parkings", "Register and update locations"],
          ["Car Entry & Exit", "Track every car visit"],
          ["Reports", "Analyze revenue and activity"],
        ].map(([title, desc]) => (
          <article
            key={title}
            className="rounded-xl border border-slate-200 bg-slate-50 p-4"
          >
            <h3 className="font-semibold text-slate-900">{title}</h3>
            <p className="mt-1 text-sm text-slate-600">{desc}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

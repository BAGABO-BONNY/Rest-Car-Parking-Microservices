import { Link, NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export function DashboardLayout() {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-slate-100">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <Link to="/dashboard" className="text-lg font-bold text-slate-900">
            XWZ Parking
          </Link>
          <div className="flex items-center gap-4 text-sm">
            <span className="rounded-full bg-slate-100 px-3 py-1 font-medium text-slate-700">
              {user?.role}
            </span>
            <button
              onClick={logout}
              className="rounded-md bg-slate-900 px-3 py-1.5 text-white"
            >
              Logout
            </button>
          </div>
        </div>
      </header>
      <div className="mx-auto grid max-w-6xl gap-4 px-4 py-6 md:grid-cols-[220px_1fr]">
        <aside className="h-fit rounded-xl border border-slate-200 bg-white p-3">
          <nav className="flex flex-col gap-1 text-sm">
            {[
              ["/dashboard", "Dashboard"],
              ["/parkings", "View Parkings"],
              ["/entries/new", "Car Entry"],
              ["/entries/exit", "Car Exit"],
              ["/reports", "Reports"],
              ["/parkings/new", "Register Parking"],
            ].map(([path, label]) => (
              <NavLink
                key={path}
                to={path}
                className={({ isActive }) =>
                  `rounded-md px-3 py-2 ${isActive ? "bg-blue-600 text-white" : "text-slate-700 hover:bg-slate-100"}`
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>
        </aside>
        <section className="rounded-xl border border-slate-200 bg-white p-4 md:p-6">
          <Outlet />
        </section>
      </div>
    </div>
  );
}

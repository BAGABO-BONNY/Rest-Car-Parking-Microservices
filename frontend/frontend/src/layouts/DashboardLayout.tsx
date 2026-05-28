import { Link, NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export function DashboardLayout() {
  const { user, logout } = useAuth();

  const navigationItems = [
    { path: "/dashboard", label: "Dashboard", roles: ["ADMIN", "ATTENDANT"] },
    { path: "/parkings", label: "View Parkings", roles: ["ADMIN", "ATTENDANT"] },
    { path: "/entries/new", label: "Car Entry", roles: ["ADMIN", "ATTENDANT"] },
    { path: "/entries/exit", label: "Car Exit", roles: ["ADMIN", "ATTENDANT"] },
    { path: "/reports", label: "Reports", roles: ["ADMIN", "ATTENDANT"] },
    { path: "/parkings/new", label: "Register Parking", roles: ["ADMIN"] },
  ].filter((item) => !user?.role || item.roles.includes(user.role));

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(37,99,235,0.18),_transparent_28%),linear-gradient(180deg,_#eff6ff_0%,_#f8fafc_32%,_#eef2ff_100%)] text-slate-900">
      <div className="grid min-h-screen lg:grid-cols-[280px_1fr]">
        <aside className="border-b border-white/50 bg-slate-950 px-5 py-6 text-slate-100 shadow-2xl shadow-slate-900/20 lg:min-h-screen lg:border-b-0 lg:border-r lg:border-slate-800/80">
          <div className="flex items-center justify-between gap-4 lg:block">
            <div>
              <Link to="/dashboard" className="inline-flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-500 text-lg font-bold text-white shadow-lg shadow-blue-500/25">
                  P
                </span>
                <span>
                  <span className="block text-xs uppercase tracking-[0.24em] text-slate-400">
                    XWZ LTD
                  </span>
                  <span className="block text-lg font-semibold text-white">
                    Parking System
                  </span>
                </span>
              </Link>
            </div>
            <span className="rounded-full border border-slate-700 bg-slate-900 px-3 py-1 text-xs font-medium text-blue-200 lg:hidden">
              {user?.role}
            </span>
          </div>

          <div className="mt-8 hidden rounded-2xl border border-slate-800 bg-slate-900/70 p-4 lg:block">
            <p className="text-xs uppercase tracking-[0.24em] text-slate-500">
              Signed In As
            </p>
            <h2 className="mt-2 text-lg font-semibold text-white">
              {user?.first_name} {user?.last_name}
            </h2>
            <p className="mt-1 text-sm text-slate-400">{user?.email}</p>
            <div className="mt-4 inline-flex rounded-full border border-blue-500/40 bg-blue-500/10 px-3 py-1 text-xs font-semibold text-blue-200">
              {user?.role}
            </div>
          </div>

          <nav className="mt-6 grid gap-2 text-sm lg:mt-8">
            {navigationItems.map(({ path, label }) => (
              <NavLink
                key={path}
                to={path}
                className={({ isActive }) =>
                  `group rounded-2xl px-4 py-3 transition ${
                    isActive
                      ? "bg-blue-500 text-white shadow-lg shadow-blue-500/20"
                      : "text-slate-300 hover:bg-slate-900 hover:text-white"
                  }`
                }
              >
                <span className="flex items-center justify-between gap-3">
                  <span>{label}</span>
                  <span className="text-xs text-inherit/70 group-hover:text-inherit">
                    View
                  </span>
                </span>
              </NavLink>
            ))}
          </nav>

          <div className="mt-8 rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
            <p className="text-xs uppercase tracking-[0.24em] text-slate-500">
              Environment
            </p>
            <p className="mt-2 text-sm text-slate-300">
              Live parking operations, reports, and billing controls from one
              workspace.
            </p>
            <button
              onClick={logout}
              className="mt-4 w-full rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 transition hover:bg-slate-100"
            >
              Logout
            </button>
          </div>
        </aside>

        <main className="flex min-h-screen flex-col">
          <header className="border-b border-slate-200/70 bg-white/70 px-5 py-4 backdrop-blur md:px-8">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-blue-700">
                  Operations Center
                </p>
                <h1 className="mt-1 text-2xl font-semibold text-slate-950 md:text-3xl">
                  Car Parking Management Dashboard
                </h1>
              </div>
              <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-900 text-sm font-semibold text-white">
                  {user?.first_name?.[0]}
                  {user?.last_name?.[0]}
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    {user?.first_name} {user?.last_name}
                  </p>
                  <p className="text-xs text-slate-500">{user?.email}</p>
                </div>
              </div>
            </div>
          </header>

          <section className="flex-1 px-5 py-6 md:px-8 md:py-8">
            <div className="min-h-[calc(100vh-9rem)] rounded-[2rem] border border-white/70 bg-white/70 p-4 shadow-xl shadow-slate-200/50 backdrop-blur md:p-7">
              <Outlet />
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

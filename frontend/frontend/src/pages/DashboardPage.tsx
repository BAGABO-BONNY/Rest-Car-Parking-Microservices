import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";
import { api } from "../api/client";

type DashboardSummary = {
  parkingLocations: number;
  vehiclesInSession: number;
  revenueToday: number;
  totalEntriesToday: number;
};

export function DashboardPage() {
  const { user } = useAuth();
  const [summary, setSummary] = useState<DashboardSummary | null>(null);

  useEffect(() => {
    api
      .get("/reports/summary")
      .then((res) => setSummary(res.data))
      .catch(() => {
        // Non-critical — dashboard still works without live stats
      });
  }, []);

  const stats = [
    {
      label: "Parking Locations",
      value: summary ? String(summary.parkingLocations) : "—",
      detail: "Active sites managed from one system",
      accent: "from-blue-600 to-cyan-500",
    },
    {
      label: "Vehicles In Session",
      value: summary ? String(summary.vehiclesInSession) : "—",
      detail: "Cars currently occupying parking spaces",
      accent: "from-emerald-500 to-teal-500",
    },
    {
      label: "Revenue Today",
      value: summary ? `RWF ${summary.revenueToday.toLocaleString()}` : "—",
      detail: "Billed value from today's exits",
      accent: "from-amber-500 to-orange-500",
    },
    {
      label: "Entries Today",
      value: summary ? String(summary.totalEntriesToday) : "—",
      detail: "Vehicles registered today",
      accent: "from-fuchsia-500 to-pink-500",
    },
  ];

  const quickActions = [
    {
      title: "Register Car Entry",
      description:
        "Assign a vehicle to an available location and issue a ticket.",
      to: "/entries/new",
    },
    {
      title: "Process Car Exit",
      description:
        "Calculate duration, bill amount, and release a parking slot.",
      to: "/entries/exit",
    },
    {
      title: "Open Reports",
      description:
        "Review traffic trends, exits, and total revenue by date range.",
      to: "/reports",
    },
  ];

  const operations = [
    [
      "Access Control",
      user?.role === "ADMIN" ? "Full Access" : "Attendant Scope",
    ],
    ["Database Cluster", "parking_system / PostgreSQL"],
    ["Billing Strategy", "Hourly rounded-up charging"],
    ["Ticket Lifecycle", "Generated on entry, settled on exit"],
  ];

  const insights = [
    "Morning traffic is typically highest between 07:00 and 10:00.",
    "Parking attendants should prioritize exits to recover available spaces faster.",
    "Reports can be used to reconcile revenue with ticket activity.",
  ];

  return (
    <div className="space-y-6">
      <section className="overflow-hidden rounded-[2rem] bg-slate-950 text-white shadow-2xl shadow-slate-300/30">
        <div className="grid gap-8 px-6 py-8 md:px-8 lg:grid-cols-[1.5fr_0.9fr] lg:px-10 lg:py-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-blue-300">
              Live Operations
            </p>
            <h2 className="mt-4 max-w-3xl text-3xl font-semibold leading-tight md:text-5xl">
              Welcome back, {user?.first_name}. Run parking operations from a
              full-screen command center.
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300 md:text-base">
              Track entries, process exits, manage locations, and review revenue
              from one expanded dashboard built for daily parking operations.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/entries/new"
                className="rounded-2xl bg-blue-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-400"
              >
                Start Car Entry
              </Link>
              <Link
                to="/reports"
                className="rounded-2xl border border-slate-700 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:border-slate-500 hover:bg-slate-900"
              >
                View Reports
              </Link>
            </div>
          </div>

          <div className="rounded-[1.75rem] border border-slate-800 bg-white/5 p-5 backdrop-blur">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">
              Shift Summary
            </p>
            <div className="mt-5 space-y-4">
              {operations.map(([label, value]) => (
                <div
                  key={label}
                  className="flex items-center justify-between gap-4 border-b border-slate-800 pb-3 last:border-b-0 last:pb-0"
                >
                  <span className="text-sm text-slate-400">{label}</span>
                  <span className="text-sm font-semibold text-white">
                    {value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-4 xl:grid-cols-4">
        {stats.map((stat) => (
          <article
            key={stat.label}
            className="rounded-[1.6rem] border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div
              className={`inline-flex rounded-full bg-gradient-to-r ${stat.accent} px-3 py-1 text-xs font-semibold text-white`}
            >
              {stat.label}
            </div>
            <p className="mt-5 text-3xl font-semibold text-slate-950">
              {stat.value}
            </p>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              {stat.detail}
            </p>
          </article>
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-[1.8rem] border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
                Quick Actions
              </p>
              <h3 className="mt-2 text-2xl font-semibold text-slate-950">
                Move through daily parking tasks faster
              </h3>
            </div>
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
              {user?.role}
            </span>
          </div>

          <div className="mt-6 grid gap-4 lg:grid-cols-3">
            {quickActions.map((action) => (
              <Link
                key={action.title}
                to={action.to}
                className="group rounded-[1.4rem] border border-slate-200 bg-slate-50 p-5 transition hover:-translate-y-0.5 hover:border-blue-200 hover:bg-blue-50"
              >
                <h4 className="text-lg font-semibold text-slate-900 group-hover:text-blue-700">
                  {action.title}
                </h4>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {action.description}
                </p>
                <p className="mt-6 text-sm font-semibold text-blue-600">
                  Open module
                </p>
              </Link>
            ))}
          </div>
        </div>

        <aside className="rounded-[1.8rem] border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
            Operator Notes
          </p>
          <h3 className="mt-2 text-2xl font-semibold text-slate-950">
            Recommended workflow
          </h3>
          <div className="mt-6 space-y-4">
            {insights.map((insight, index) => (
              <div
                key={insight}
                className="flex gap-4 rounded-2xl bg-slate-50 p-4"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-900 text-sm font-semibold text-white">
                  0{index + 1}
                </div>
                <p className="text-sm leading-6 text-slate-600">{insight}</p>
              </div>
            ))}
          </div>
        </aside>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-[1.8rem] border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
            System Flow
          </p>
          <h3 className="mt-2 text-2xl font-semibold text-slate-950">
            Entry to billing overview
          </h3>
          <div className="mt-6 space-y-3">
            {[
              "Select parking location and confirm availability.",
              "Register entry and generate ticket for the vehicle.",
              "Capture exit, compute bill, and release the slot.",
              "Review revenue and historical activity in reports.",
            ].map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-slate-200 px-4 py-3 text-sm text-slate-700"
              >
                {item}
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[1.8rem] border border-slate-200 bg-gradient-to-br from-blue-50 via-white to-cyan-50 p-6 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-blue-700">
            Coverage
          </p>
          <h3 className="mt-2 text-2xl font-semibold text-slate-950">
            Microservice-ready workspace
          </h3>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {[
              "API Gateway routing",
              "JWT authentication",
              "Parking location management",
              "Entry and exit billing",
              "Revenue reporting",
              "Role-based navigation",
            ].map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-blue-100 bg-white/80 px-4 py-3 text-sm font-medium text-slate-700 shadow-sm"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

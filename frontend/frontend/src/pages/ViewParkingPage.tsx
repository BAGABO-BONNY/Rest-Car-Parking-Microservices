import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api/client";
import { toast } from "../components/Toast";
import { Pagination } from "../components/Pagination";
import { TableSkeleton } from "../components/Spinner";
import { useAuth } from "../context/AuthContext";
import type { PaginationMeta, Parking } from "../types/parking";

export function ViewParkingPage() {
  const { user } = useAuth();
  const [parkings, setParkings] = useState<Parking[]>([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState<PaginationMeta>({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 1,
  });

  const loadParkings = async (page = 1) => {
    setLoading(true);
    try {
      const response = await api.get("/parkings", {
        params: { page, limit: 10 },
      });
      setParkings(response.data.data);
      setPagination(response.data.pagination);
    } catch {
      toast("error", "Failed to load parking locations");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadParkings(1);
  }, []);

  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            Parking Locations
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            View all registered parking sites, available spaces, and fees.
          </p>
        </div>
        <div className="flex items-center gap-3">
          {!loading && (
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
              {pagination.total} location{pagination.total !== 1 ? "s" : ""}
            </span>
          )}
          {user?.role === "ADMIN" && (
            <Link
              to="/parkings/new"
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
            >
              + Add Parking
            </Link>
          )}
        </div>
      </div>

      <div className="mt-6 overflow-auto rounded-xl border border-slate-200">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-slate-100 text-slate-700">
            <tr>
              <th className="px-3 py-2">Code</th>
              <th className="px-3 py-2">Name</th>
              <th className="px-3 py-2">Location</th>
              <th className="px-3 py-2">Available / Total</th>
              <th className="px-3 py-2">Fee / Hour</th>
              <th className="px-3 py-2">Status</th>
              {user?.role === "ADMIN" && <th className="px-3 py-2">Actions</th>}
            </tr>
          </thead>
          {loading ? (
            <TableSkeleton cols={user?.role === "ADMIN" ? 7 : 6} rows={5} />
          ) : parkings.length === 0 ? (
            <tbody>
              <tr>
                <td
                  colSpan={user?.role === "ADMIN" ? 7 : 6}
                  className="px-3 py-8 text-center text-slate-400"
                >
                  No parking locations registered yet
                </td>
              </tr>
            </tbody>
          ) : (
            <tbody>
              {parkings.map((parking) => {
                const isFull = parking.available_spaces === 0;
                const occupancyPct = Math.round(
                  ((parking.total_spaces - parking.available_spaces) /
                    parking.total_spaces) *
                    100
                );
                return (
                  <tr key={parking.id} className="border-t border-slate-100">
                    <td className="px-3 py-2 font-mono font-medium text-slate-700">
                      {parking.code}
                    </td>
                    <td className="px-3 py-2 font-medium">{parking.name}</td>
                    <td className="px-3 py-2 text-slate-600">
                      {parking.location}
                    </td>
                    <td className="px-3 py-2">
                      <div className="flex items-center gap-2">
                        <span
                          className={
                            isFull ? "text-red-600 font-semibold" : "text-slate-700"
                          }
                        >
                          {parking.available_spaces}/{parking.total_spaces}
                        </span>
                        <div className="h-1.5 w-16 overflow-hidden rounded-full bg-slate-200">
                          <div
                            className={`h-full rounded-full ${
                              occupancyPct >= 90
                                ? "bg-red-500"
                                : occupancyPct >= 60
                                  ? "bg-amber-500"
                                  : "bg-emerald-500"
                            }`}
                            style={{ width: `${occupancyPct}%` }}
                          />
                        </div>
                      </div>
                    </td>
                    <td className="px-3 py-2 text-slate-700">
                      RWF {Number(parking.fee_per_hour).toLocaleString()}
                    </td>
                    <td className="px-3 py-2">
                      <span
                        className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
                          isFull
                            ? "bg-red-100 text-red-700"
                            : "bg-emerald-100 text-emerald-700"
                        }`}
                      >
                        {isFull ? "Full" : "Available"}
                      </span>
                    </td>
                    {user?.role === "ADMIN" && (
                      <td className="px-3 py-2">
                        <Link
                          to={`/parkings/${parking.id}/edit`}
                          className="rounded-md border border-slate-300 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50"
                        >
                          Edit
                        </Link>
                      </td>
                    )}
                  </tr>
                );
              })}
            </tbody>
          )}
        </table>
      </div>

      <Pagination
        page={pagination.page}
        totalPages={pagination.totalPages}
        onChange={loadParkings}
      />
    </div>
  );
}

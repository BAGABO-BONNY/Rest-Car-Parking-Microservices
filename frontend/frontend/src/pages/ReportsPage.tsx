import { useState } from "react";
import { useForm } from "react-hook-form";
import axios from "axios";
import { api } from "../api/client";
import { toast } from "../components/Toast";
import { Pagination } from "../components/Pagination";
import { TableSkeleton } from "../components/Spinner";
import type { EntryRecord, PaginationMeta } from "../types/parking";

type ReportForm = {
  startDate: string;
  endDate: string;
};

const defaultPagination: PaginationMeta = {
  page: 1,
  limit: 10,
  total: 0,
  totalPages: 1,
};

export function ReportsPage() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ReportForm>();

  const [entries, setEntries] = useState<EntryRecord[]>([]);
  const [exits, setExits] = useState<EntryRecord[]>([]);
  const [revenue, setRevenue] = useState<number | null>(null);
  const [entriesPagination, setEntriesPagination] =
    useState<PaginationMeta>(defaultPagination);
  const [exitsPagination, setExitsPagination] =
    useState<PaginationMeta>(defaultPagination);
  const [dateFilters, setDateFilters] = useState<ReportForm | null>(null);
  const [hasSearched, setHasSearched] = useState(false);
  const [loadingEntries, setLoadingEntries] = useState(false);
  const [loadingExits, setLoadingExits] = useState(false);

  const fetchEntries = async (filters: ReportForm, page = 1) => {
    setLoadingEntries(true);
    try {
      const response = await api.get("/reports/entries", {
        params: { ...filters, page, limit: 10 },
      });
      setEntries(response.data.data);
      setEntriesPagination(response.data.pagination);
    } finally {
      setLoadingEntries(false);
    }
  };

  const fetchExits = async (filters: ReportForm, page = 1) => {
    setLoadingExits(true);
    try {
      const response = await api.get("/reports/exits", {
        params: { ...filters, page, limit: 10 },
      });
      setExits(response.data.data);
      setExitsPagination(response.data.pagination);
    } finally {
      setLoadingExits(false);
    }
  };

  const onSubmit = handleSubmit(async (values) => {
    try {
      setHasSearched(true);
      setDateFilters(values);

      const [, , revenueResp] = await Promise.all([
        fetchEntries(values, 1),
        fetchExits(values, 1),
        api.get("/reports/revenue", { params: values }),
      ]);
      setRevenue(revenueResp.data.totalRevenue);
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const msg =
          error.response?.data?.errors?.[0]?.msg ??
          error.response?.data?.message ??
          "Failed to generate report";
        toast("error", msg);
      } else {
        toast("error", "An unexpected error occurred");
      }
    }
  });

  return (
    <div>
      <h2 className="text-2xl font-bold text-slate-900">Reports</h2>
      <p className="mt-1 text-sm text-slate-500">
        Generate reports for car entries, exits, and revenue between two dates.
      </p>

      {/* Filter form */}
      <form onSubmit={onSubmit} className="mt-6 flex flex-wrap items-end gap-3">
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Start Date
          </label>
          <input
            type="date"
            className={`rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.startDate ? "border-red-400" : "border-slate-300"
            }`}
            {...register("startDate", { required: "Start date is required" })}
          />
          {errors.startDate && (
            <p className="mt-1 text-xs text-red-600">
              {errors.startDate.message}
            </p>
          )}
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">
            End Date
          </label>
          <input
            type="date"
            className={`rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.endDate ? "border-red-400" : "border-slate-300"
            }`}
            {...register("endDate", { required: "End date is required" })}
          />
          {errors.endDate && (
            <p className="mt-1 text-xs text-red-600">
              {errors.endDate.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-lg bg-blue-600 px-5 py-2 font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
        >
          {isSubmitting ? "Generating..." : "Generate Report"}
        </button>
      </form>

      {hasSearched && (
        <>
          {/* Summary cards */}
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
                Total Revenue
              </p>
              <p className="mt-2 text-2xl font-bold text-emerald-800">
                {revenue !== null ? `RWF ${revenue.toLocaleString()}` : "—"}
              </p>
            </div>
            <div className="rounded-xl border border-blue-200 bg-blue-50 p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-blue-700">
                Cars Entered
              </p>
              <p className="mt-2 text-2xl font-bold text-blue-800">
                {entriesPagination.total}
              </p>
            </div>
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-amber-700">
                Cars Exited
              </p>
              <p className="mt-2 text-2xl font-bold text-amber-800">
                {exitsPagination.total}
              </p>
            </div>
          </div>

          {/* Entries table */}
          <div className="mt-8">
            <h3 className="mb-3 text-lg font-semibold text-slate-900">
              Cars Entered ({entriesPagination.total})
            </h3>
            <div className="overflow-auto rounded-xl border border-slate-200">
              <table className="min-w-full text-left text-sm">
                <thead className="bg-slate-100 text-slate-700">
                  <tr>
                    <th className="px-3 py-2">Plate Number</th>
                    <th className="px-3 py-2">Parking</th>
                    <th className="px-3 py-2">Entry Time</th>
                    <th className="px-3 py-2">Status</th>
                  </tr>
                </thead>
                {loadingEntries ? (
                  <TableSkeleton cols={4} rows={5} />
                ) : entries.length === 0 ? (
                  <tbody>
                    <tr>
                      <td
                        colSpan={4}
                        className="px-3 py-8 text-center text-slate-400"
                      >
                        No entries found in this date range
                      </td>
                    </tr>
                  </tbody>
                ) : (
                  <tbody>
                    {entries.map((item) => (
                      <tr key={item.id} className="border-t border-slate-100">
                        <td className="px-3 py-2 font-medium">
                          {item.plate_number}
                        </td>
                        <td className="px-3 py-2 text-slate-600">
                          {item.parking_name}
                        </td>
                        <td className="px-3 py-2 text-slate-600">
                          {new Date(item.entry_datetime).toLocaleString()}
                        </td>
                        <td className="px-3 py-2">
                          <span
                            className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
                              item.status === "ENTERED"
                                ? "bg-blue-100 text-blue-700"
                                : "bg-emerald-100 text-emerald-700"
                            }`}
                          >
                            {item.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                )}
              </table>
            </div>
            <Pagination
              page={entriesPagination.page}
              totalPages={entriesPagination.totalPages}
              onChange={(page) =>
                dateFilters && fetchEntries(dateFilters, page)
              }
            />
          </div>

          {/* Exits table */}
          <div className="mt-8">
            <h3 className="mb-3 text-lg font-semibold text-slate-900">
              Cars Exited ({exitsPagination.total})
            </h3>
            <div className="overflow-auto rounded-xl border border-slate-200">
              <table className="min-w-full text-left text-sm">
                <thead className="bg-slate-100 text-slate-700">
                  <tr>
                    <th className="px-3 py-2">Plate Number</th>
                    <th className="px-3 py-2">Parking</th>
                    <th className="px-3 py-2">Entry Time</th>
                    <th className="px-3 py-2">Exit Time</th>
                    <th className="px-3 py-2 text-right">Charged (RWF)</th>
                  </tr>
                </thead>
                {loadingExits ? (
                  <TableSkeleton cols={5} rows={5} />
                ) : exits.length === 0 ? (
                  <tbody>
                    <tr>
                      <td
                        colSpan={5}
                        className="px-3 py-8 text-center text-slate-400"
                      >
                        No exits found in this date range
                      </td>
                    </tr>
                  </tbody>
                ) : (
                  <tbody>
                    {exits.map((item) => (
                      <tr key={item.id} className="border-t border-slate-100">
                        <td className="px-3 py-2 font-medium">
                          {item.plate_number}
                        </td>
                        <td className="px-3 py-2 text-slate-600">
                          {item.parking_name}
                        </td>
                        <td className="px-3 py-2 text-slate-600">
                          {new Date(item.entry_datetime).toLocaleString()}
                        </td>
                        <td className="px-3 py-2 text-slate-600">
                          {item.exit_datetime
                            ? new Date(item.exit_datetime).toLocaleString()
                            : "—"}
                        </td>
                        <td className="px-3 py-2 text-right font-semibold text-emerald-700">
                          {Number(item.charged_amount).toLocaleString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                )}
              </table>
            </div>
            <Pagination
              page={exitsPagination.page}
              totalPages={exitsPagination.totalPages}
              onChange={(page) =>
                dateFilters && fetchExits(dateFilters, page)
              }
            />
          </div>
        </>
      )}
    </div>
  );
}

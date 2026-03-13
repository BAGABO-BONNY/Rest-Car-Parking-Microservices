import { useState } from "react";
import { useForm } from "react-hook-form";
import { api } from "../api/client";
import type { EntryRecord, PaginationMeta } from "../types/parking";
import { Pagination } from "../components/Pagination";

type ReportForm = {
  startDate: string;
  endDate: string;
};

export function ReportsPage() {
  const { register, handleSubmit } = useForm<ReportForm>();
  const [entries, setEntries] = useState<EntryRecord[]>([]);
  const [exits, setExits] = useState<EntryRecord[]>([]);
  const [revenue, setRevenue] = useState(0);
  const [pagination, setPagination] = useState<PaginationMeta>({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 1,
  });
  const [dateFilters, setDateFilters] = useState<ReportForm | null>(null);

  const fetchReports = async (filters: ReportForm, page = 1) => {
    const params = { ...filters, page, limit: 10 };
    const [entryResp, exitResp, revenueResp] = await Promise.all([
      api.get("/reports/entries", { params }),
      api.get("/reports/exits", { params }),
      api.get("/reports/revenue", { params: filters }),
    ]);

    setEntries(entryResp.data.data);
    setExits(exitResp.data.data);
    setRevenue(revenueResp.data.totalRevenue);
    setPagination(entryResp.data.pagination);
    setDateFilters(filters);
  };

  const onSubmit = handleSubmit(async (values) => {
    await fetchReports(values, 1);
  });

  return (
    <div>
      <h2 className="text-2xl font-bold text-slate-900">Reports</h2>
      <form onSubmit={onSubmit} className="mt-4 grid gap-3 md:grid-cols-3">
        <input
          type="date"
          className="rounded-lg border border-slate-300 px-3 py-2"
          {...register("startDate", { required: true })}
        />
        <input
          type="date"
          className="rounded-lg border border-slate-300 px-3 py-2"
          {...register("endDate", { required: true })}
        />
        <button className="rounded-lg bg-blue-600 px-4 py-2.5 font-semibold text-white">
          Generate
        </button>
      </form>

      <div className="mt-4 rounded-lg bg-blue-50 p-4 text-blue-800">
        Total Revenue: <span className="font-bold">{revenue}</span>
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200 p-3">
          <h3 className="mb-2 font-semibold">Cars Entered</h3>
          <ul className="space-y-2 text-sm">
            {entries.map((item) => (
              <li key={item.id} className="rounded bg-slate-50 px-2 py-1">
                {item.plate_number} - {item.parking_name}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-slate-200 p-3">
          <h3 className="mb-2 font-semibold">Cars Exited</h3>
          <ul className="space-y-2 text-sm">
            {exits.map((item) => (
              <li key={item.id} className="rounded bg-slate-50 px-2 py-1">
                {item.plate_number} - {item.charged_amount}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <Pagination
        page={pagination.page}
        totalPages={pagination.totalPages}
        onChange={(page) => dateFilters && fetchReports(dateFilters, page)}
      />
    </div>
  );
}

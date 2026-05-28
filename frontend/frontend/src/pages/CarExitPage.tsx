import { useEffect, useState } from "react";
import axios from "axios";
import { api } from "../api/client";
import { toast } from "../components/Toast";
import { BillModal } from "../components/BillModal";
import { Pagination } from "../components/Pagination";
import { TableSkeleton } from "../components/Spinner";
import type { EntryRecord, PaginationMeta } from "../types/parking";

type BillData = {
  hours: number;
  chargedAmount: number;
};

type ExitResult = {
  bill: BillData;
  entry: EntryRecord;
};

export function CarExitPage() {
  const [entries, setEntries] = useState<EntryRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [exitingId, setExitingId] = useState<string | null>(null);
  const [billResult, setBillResult] = useState<ExitResult | null>(null);
  const [pagination, setPagination] = useState<PaginationMeta>({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 1,
  });

  const loadEnteredCars = async (page = 1) => {
    setLoading(true);
    try {
      const response = await api.get("/entries", {
        params: { page, limit: 10, status: "ENTERED" },
      });
      setEntries(response.data.data);
      setPagination(response.data.pagination);
    } catch {
      toast("error", "Failed to load active car entries");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEnteredCars(1);
  }, []);

  const registerExit = async (entry: EntryRecord) => {
    setExitingId(entry.id);
    try {
      const response = await api.post(`/entries/${entry.id}/exit`);
      setBillResult({ bill: response.data.bill, entry: response.data.entry });
      toast("success", "Car exit registered successfully");
      loadEnteredCars(pagination.page);
    } catch (error) {
      if (axios.isAxiosError(error)) {
        toast("error", error.response?.data?.message ?? "Failed to register exit");
      } else {
        toast("error", "An unexpected error occurred");
      }
    } finally {
      setExitingId(null);
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-slate-900">Car Exit</h2>
      <p className="mt-1 text-sm text-slate-500">
        Process a vehicle exit, compute the bill, and release the parking slot.
      </p>

      <div className="mt-6 overflow-auto rounded-xl border border-slate-200">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-slate-100 text-slate-700">
            <tr>
              <th className="px-3 py-2">Plate Number</th>
              <th className="px-3 py-2">Parking</th>
              <th className="px-3 py-2">Entry Time</th>
              <th className="px-3 py-2 text-right">Action</th>
            </tr>
          </thead>
          {loading ? (
            <TableSkeleton cols={4} rows={5} />
          ) : entries.length === 0 ? (
            <tbody>
              <tr>
                <td
                  colSpan={4}
                  className="px-3 py-8 text-center text-slate-400"
                >
                  No vehicles currently in parking
                </td>
              </tr>
            </tbody>
          ) : (
            <tbody>
              {entries.map((entry) => (
                <tr key={entry.id} className="border-t border-slate-100">
                  <td className="px-3 py-2 font-medium">{entry.plate_number}</td>
                  <td className="px-3 py-2 text-slate-600">
                    {entry.parking_name}
                  </td>
                  <td className="px-3 py-2 text-slate-600">
                    {new Date(entry.entry_datetime).toLocaleString()}
                  </td>
                  <td className="px-3 py-2 text-right">
                    <button
                      className="rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
                      disabled={exitingId === entry.id}
                      onClick={() => registerExit(entry)}
                    >
                      {exitingId === entry.id ? "Processing..." : "Exit Car"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          )}
        </table>
      </div>

      <Pagination
        page={pagination.page}
        totalPages={pagination.totalPages}
        onChange={loadEnteredCars}
      />

      {billResult && (
        <BillModal
          bill={billResult.bill}
          entry={billResult.entry}
          onClose={() => setBillResult(null)}
        />
      )}
    </div>
  );
}

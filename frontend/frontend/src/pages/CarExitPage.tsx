import { useEffect, useState } from "react";
import { api } from "../api/client";
import type { EntryRecord } from "../types/parking";

export function CarExitPage() {
  const [entries, setEntries] = useState<EntryRecord[]>([]);

  const loadEnteredCars = async () => {
    const response = await api.get("/entries", {
      params: { page: 1, limit: 50, status: "ENTERED" },
    });
    setEntries(response.data.data);
  };

  useEffect(() => {
    loadEnteredCars();
  }, []);

  const registerExit = async (id: string) => {
    const response = await api.post(`/entries/${id}/exit`);
    alert(`Exit registered. Charged: ${response.data.bill.chargedAmount}`);
    loadEnteredCars();
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-slate-900">Car Exit</h2>
      <div className="mt-4 overflow-auto rounded-xl border border-slate-200">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-slate-100 text-slate-700">
            <tr>
              <th className="px-3 py-2">Plate</th>
              <th className="px-3 py-2">Parking</th>
              <th className="px-3 py-2">Entry Time</th>
              <th className="px-3 py-2">Action</th>
            </tr>
          </thead>
          <tbody>
            {entries.map((entry) => (
              <tr key={entry.id} className="border-t border-slate-100">
                <td className="px-3 py-2">{entry.plate_number}</td>
                <td className="px-3 py-2">{entry.parking_name}</td>
                <td className="px-3 py-2">
                  {new Date(entry.entry_datetime).toLocaleString()}
                </td>
                <td className="px-3 py-2">
                  <button
                    className="rounded bg-blue-600 px-3 py-1 text-white"
                    onClick={() => registerExit(entry.id)}
                  >
                    Exit Car
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

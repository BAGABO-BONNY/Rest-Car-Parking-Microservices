import { useEffect, useState } from "react";
import { api } from "../api/client";
import { Pagination } from "../components/Pagination";
import type { PaginationMeta, Parking } from "../types/parking";

export function ViewParkingPage() {
  const [parkings, setParkings] = useState<Parking[]>([]);
  const [pagination, setPagination] = useState<PaginationMeta>({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 1,
  });

  const loadParkings = async (page = 1) => {
    const response = await api.get("/parkings", {
      params: { page, limit: 10 },
    });
    setParkings(response.data.data);
    setPagination(response.data.pagination);
  };

  useEffect(() => {
    loadParkings(1);
  }, []);

  return (
    <div>
      <h2 className="text-2xl font-bold text-slate-900">Parking Locations</h2>
      <div className="mt-4 overflow-auto rounded-xl border border-slate-200">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-slate-100 text-slate-700">
            <tr>
              <th className="px-3 py-2">Code</th>
              <th className="px-3 py-2">Name</th>
              <th className="px-3 py-2">Location</th>
              <th className="px-3 py-2">Spaces</th>
              <th className="px-3 py-2">Fee/Hour</th>
            </tr>
          </thead>
          <tbody>
            {parkings.map((parking) => (
              <tr key={parking.id} className="border-t border-slate-100">
                <td className="px-3 py-2">{parking.code}</td>
                <td className="px-3 py-2">{parking.name}</td>
                <td className="px-3 py-2">{parking.location}</td>
                <td className="px-3 py-2">
                  {parking.available_spaces}/{parking.total_spaces}
                </td>
                <td className="px-3 py-2">{parking.fee_per_hour}</td>
              </tr>
            ))}
          </tbody>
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

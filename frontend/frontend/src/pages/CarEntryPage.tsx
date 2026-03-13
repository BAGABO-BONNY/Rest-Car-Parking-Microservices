import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { api } from "../api/client";
import type { Parking } from "../types/parking";

type EntryForm = {
  plateNumber: string;
  parkingId: string;
};

export function CarEntryPage() {
  const [parkings, setParkings] = useState<Parking[]>([]);
  const { register, handleSubmit, reset } = useForm<EntryForm>();

  useEffect(() => {
    api
      .get("/parkings", { params: { page: 1, limit: 100 } })
      .then((response) => {
        setParkings(response.data.data);
      });
  }, []);

  const onSubmit = handleSubmit(async (values) => {
    await api.post("/entries", values);
    reset();
    alert("Entry registered successfully");
  });

  return (
    <div>
      <h2 className="text-2xl font-bold text-slate-900">Car Entry</h2>
      <form onSubmit={onSubmit} className="mt-4 space-y-4">
        <input
          className="w-full rounded-lg border border-slate-300 px-3 py-2"
          placeholder="Plate number"
          {...register("plateNumber", { required: true })}
        />
        <select
          className="w-full rounded-lg border border-slate-300 px-3 py-2"
          {...register("parkingId", { required: true })}
        >
          <option value="">Select parking</option>
          {parkings.map((parking) => (
            <option key={parking.id} value={parking.id}>
              {parking.name} ({parking.available_spaces} spaces)
            </option>
          ))}
        </select>
        <button className="rounded-lg bg-blue-600 px-4 py-2.5 font-semibold text-white">
          Register Entry
        </button>
      </form>
    </div>
  );
}

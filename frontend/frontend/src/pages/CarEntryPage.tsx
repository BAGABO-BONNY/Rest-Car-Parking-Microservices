import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import axios from "axios";
import { api } from "../api/client";
import { toast } from "../components/Toast";
import { TicketModal } from "../components/TicketModal";
import { Spinner } from "../components/Spinner";
import type { Parking } from "../types/parking";

type EntryForm = {
  plateNumber: string;
  parkingId: string;
};

type TicketData = {
  ticket_number: string;
  generated_at: string;
};

type EntryData = {
  plate_number: string;
  entry_datetime: string;
  parking_name?: string;
};

export function CarEntryPage() {
  const [parkings, setParkings] = useState<Parking[]>([]);
  const [loadingParkings, setLoadingParkings] = useState(true);
  const [ticketData, setTicketData] = useState<{ ticket: TicketData; entry: EntryData } | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EntryForm>();

  useEffect(() => {
    setLoadingParkings(true);
    api
      .get("/parkings", { params: { page: 1, limit: 100 } })
      .then((response) => {
        setParkings(response.data.data);
      })
      .catch(() => {
        toast("error", "Failed to load parking locations");
      })
      .finally(() => setLoadingParkings(false));
  }, []);

  const onSubmit = handleSubmit(async (values) => {
    try {
      const response = await api.post("/entries", values);
      const { entry, ticket } = response.data;

      // Find parking name from the list
      const parking = parkings.find((p) => p.id === values.parkingId);
      setTicketData({
        ticket,
        entry: { ...entry, parking_name: parking?.name },
      });

      reset();
      toast("success", "Car entry registered successfully");
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const message =
          error.response?.data?.message ?? "Failed to register entry";
        toast("error", message);
      } else {
        toast("error", "An unexpected error occurred");
      }
    }
  });

  return (
    <div>
      <h2 className="text-2xl font-bold text-slate-900">Car Entry</h2>
      <p className="mt-1 text-sm text-slate-500">
        Register a vehicle entering the parking and generate a ticket.
      </p>

      <form onSubmit={onSubmit} className="mt-6 max-w-md space-y-4">
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Plate Number
          </label>
          <input
            className={`w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.plateNumber ? "border-red-400" : "border-slate-300"
            }`}
            placeholder="e.g. RAB 123 A"
            {...register("plateNumber", {
              required: "Plate number is required",
            })}
          />
          {errors.plateNumber && (
            <p className="mt-1 text-xs text-red-600">
              {errors.plateNumber.message}
            </p>
          )}
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Parking Location
          </label>
          {loadingParkings ? (
            <div className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2">
              <Spinner className="h-4 w-4" />
              <span className="text-sm text-slate-400">
                Loading parkings...
              </span>
            </div>
          ) : (
            <select
              className={`w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.parkingId ? "border-red-400" : "border-slate-300"
              }`}
              {...register("parkingId", {
                required: "Please select a parking location",
              })}
            >
              <option value="">Select parking location</option>
              {parkings.map((parking) => (
                <option
                  key={parking.id}
                  value={parking.id}
                  disabled={parking.available_spaces === 0}
                >
                  {parking.name} — {parking.available_spaces}/
                  {parking.total_spaces} spaces · RWF {parking.fee_per_hour}
                  /hr
                  {parking.available_spaces === 0 ? " (Full)" : ""}
                </option>
              ))}
            </select>
          )}
          {errors.parkingId && (
            <p className="mt-1 text-xs text-red-600">
              {errors.parkingId.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting || loadingParkings}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 py-2.5 font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
        >
          {isSubmitting && <Spinner className="h-4 w-4 border-white border-t-blue-200" />}
          {isSubmitting ? "Registering..." : "Register Entry & Generate Ticket"}
        </button>
      </form>

      {ticketData && (
        <TicketModal
          ticket={ticketData.ticket}
          entry={ticketData.entry}
          onClose={() => setTicketData(null)}
        />
      )}
    </div>
  );
}

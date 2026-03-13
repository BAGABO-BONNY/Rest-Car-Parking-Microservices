import { useForm } from "react-hook-form";
import { api } from "../api/client";

type ParkingForm = {
  code: string;
  name: string;
  totalSpaces: number;
  availableSpaces: number;
  location: string;
  feePerHour: number;
};

export function RegisterParkingPage() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm<ParkingForm>();

  const onSubmit = handleSubmit(async (values) => {
    await api.post("/parkings", values);
    reset();
    alert("Parking created successfully");
  });

  return (
    <div>
      <h2 className="text-2xl font-bold text-slate-900">Register Parking</h2>
      <form onSubmit={onSubmit} className="mt-4 grid gap-4 md:grid-cols-2">
        <input
          className="rounded-lg border border-slate-300 px-3 py-2"
          placeholder="Code"
          {...register("code", { required: true })}
        />
        <input
          className="rounded-lg border border-slate-300 px-3 py-2"
          placeholder="Name"
          {...register("name", { required: true })}
        />
        <input
          type="number"
          className="rounded-lg border border-slate-300 px-3 py-2"
          placeholder="Total Spaces"
          {...register("totalSpaces", { required: true, valueAsNumber: true })}
        />
        <input
          type="number"
          className="rounded-lg border border-slate-300 px-3 py-2"
          placeholder="Available Spaces"
          {...register("availableSpaces", {
            required: true,
            valueAsNumber: true,
          })}
        />
        <input
          className="rounded-lg border border-slate-300 px-3 py-2"
          placeholder="Location"
          {...register("location", { required: true })}
        />
        <input
          type="number"
          step="0.01"
          className="rounded-lg border border-slate-300 px-3 py-2"
          placeholder="Fee per hour"
          {...register("feePerHour", { required: true, valueAsNumber: true })}
        />
        <button
          className="rounded-lg bg-blue-600 py-2.5 font-semibold text-white md:col-span-2"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Saving..." : "Save Parking"}
        </button>
      </form>
    </div>
  );
}

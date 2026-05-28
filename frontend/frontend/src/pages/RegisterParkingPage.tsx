import { useForm } from "react-hook-form";
import axios from "axios";
import { api } from "../api/client";
import { toast } from "../components/Toast";
import { Spinner } from "../components/Spinner";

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
    watch,
    formState: { errors, isSubmitting },
  } = useForm<ParkingForm>();

  const totalSpaces = watch("totalSpaces");

  const onSubmit = handleSubmit(async (values) => {
    try {
      await api.post("/parkings", values);
      reset();
      toast("success", `Parking "${values.name}" created successfully`);
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const message =
          error.response?.data?.message ??
          error.response?.data?.errors?.[0]?.msg ??
          "Failed to create parking";
        toast("error", message);
      } else {
        toast("error", "An unexpected error occurred");
      }
    }
  });

  return (
    <div>
      <h2 className="text-2xl font-bold text-slate-900">Register Parking</h2>
      <p className="mt-1 text-sm text-slate-500">
        Add a new parking location to the system.
      </p>

      <form onSubmit={onSubmit} className="mt-6 max-w-2xl">
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Parking Code
            </label>
            <input
              className={`w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.code ? "border-red-400" : "border-slate-300"
              }`}
              placeholder="e.g. PK002"
              {...register("code", { required: "Parking code is required" })}
            />
            {errors.code && (
              <p className="mt-1 text-xs text-red-600">{errors.code.message}</p>
            )}
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Parking Name
            </label>
            <input
              className={`w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.name ? "border-red-400" : "border-slate-300"
              }`}
              placeholder="e.g. Nyarugenge Parking"
              {...register("name", { required: "Parking name is required" })}
            />
            {errors.name && (
              <p className="mt-1 text-xs text-red-600">{errors.name.message}</p>
            )}
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Total Spaces
            </label>
            <input
              type="number"
              min={1}
              className={`w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.totalSpaces ? "border-red-400" : "border-slate-300"
              }`}
              placeholder="e.g. 100"
              {...register("totalSpaces", {
                required: "Total spaces is required",
                valueAsNumber: true,
                min: { value: 1, message: "Must be at least 1" },
              })}
            />
            {errors.totalSpaces && (
              <p className="mt-1 text-xs text-red-600">
                {errors.totalSpaces.message}
              </p>
            )}
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Available Spaces
            </label>
            <input
              type="number"
              min={0}
              className={`w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.availableSpaces ? "border-red-400" : "border-slate-300"
              }`}
              placeholder="e.g. 100"
              {...register("availableSpaces", {
                required: "Available spaces is required",
                valueAsNumber: true,
                min: { value: 0, message: "Cannot be negative" },
                validate: (val) =>
                  !totalSpaces ||
                  val <= Number(totalSpaces) ||
                  "Cannot exceed total spaces",
              })}
            />
            {errors.availableSpaces && (
              <p className="mt-1 text-xs text-red-600">
                {errors.availableSpaces.message}
              </p>
            )}
          </div>

          <div className="md:col-span-2">
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Location
            </label>
            <input
              className={`w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.location ? "border-red-400" : "border-slate-300"
              }`}
              placeholder="e.g. Nyarugenge, Kigali"
              {...register("location", { required: "Location is required" })}
            />
            {errors.location && (
              <p className="mt-1 text-xs text-red-600">
                {errors.location.message}
              </p>
            )}
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Charging Fee per Hour (RWF)
            </label>
            <input
              type="number"
              step="0.01"
              min={0}
              className={`w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.feePerHour ? "border-red-400" : "border-slate-300"
              }`}
              placeholder="e.g. 500"
              {...register("feePerHour", {
                required: "Fee per hour is required",
                valueAsNumber: true,
                min: { value: 0, message: "Cannot be negative" },
              })}
            />
            {errors.feePerHour && (
              <p className="mt-1 text-xs text-red-600">
                {errors.feePerHour.message}
              </p>
            )}
          </div>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-6 flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-2.5 font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
        >
          {isSubmitting && <Spinner className="h-4 w-4 border-white border-t-blue-200" />}
          {isSubmitting ? "Saving..." : "Save Parking"}
        </button>
      </form>
    </div>
  );
}

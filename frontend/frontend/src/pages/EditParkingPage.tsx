import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import axios from "axios";
import { api } from "../api/client";
import { toast } from "../components/Toast";
import { Spinner } from "../components/Spinner";
import type { Parking } from "../types/parking";

type ParkingForm = {
  name: string;
  location: string;
  totalSpaces: number;
  availableSpaces: number;
  feePerHour: number;
};

export function EditParkingPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<ParkingForm>();

  const totalSpaces = watch("totalSpaces");

  useEffect(() => {
    if (!id) return;
    api
      .get("/parkings", { params: { page: 1, limit: 100 } })
      .then((res) => {
        const parking: Parking | undefined = res.data.data.find(
          (p: Parking) => p.id === id
        );
        if (parking) {
          reset({
            name: parking.name,
            location: parking.location,
            totalSpaces: parking.total_spaces,
            availableSpaces: parking.available_spaces,
            feePerHour: parking.fee_per_hour,
          });
        } else {
          toast("error", "Parking not found");
          navigate("/parkings");
        }
      })
      .catch(() => {
        toast("error", "Failed to load parking details");
      })
      .finally(() => setLoading(false));
  }, [id, reset, navigate]);

  const onSubmit = handleSubmit(async (values) => {
    try {
      await api.patch(`/parkings/${id}`, values);
      toast("success", "Parking updated successfully");
      navigate("/parkings");
    } catch (error) {
      if (axios.isAxiosError(error)) {
        toast("error", error.response?.data?.message ?? "Failed to update parking");
      } else {
        toast("error", "An unexpected error occurred");
      }
    }
  });

  if (loading) {
    return (
      <div className="flex items-center gap-3 py-8">
        <Spinner />
        <span className="text-sm text-slate-500">Loading parking details...</span>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-2xl font-bold text-slate-900">Edit Parking</h2>
      <p className="mt-1 text-sm text-slate-500">
        Update the details of this parking location.
      </p>

      <form onSubmit={onSubmit} className="mt-6 max-w-2xl">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="md:col-span-2">
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Parking Name
            </label>
            <input
              className={`w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.name ? "border-red-400" : "border-slate-300"
              }`}
              {...register("name", { required: "Parking name is required" })}
            />
            {errors.name && (
              <p className="mt-1 text-xs text-red-600">{errors.name.message}</p>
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
              Total Spaces
            </label>
            <input
              type="number"
              min={1}
              className={`w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.totalSpaces ? "border-red-400" : "border-slate-300"
              }`}
              {...register("totalSpaces", {
                required: "Required",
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
              {...register("availableSpaces", {
                required: "Required",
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

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Fee per Hour (RWF)
            </label>
            <input
              type="number"
              step="0.01"
              min={0}
              className={`w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.feePerHour ? "border-red-400" : "border-slate-300"
              }`}
              {...register("feePerHour", {
                required: "Required",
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

        <div className="mt-6 flex gap-3">
          <button
            type="submit"
            disabled={isSubmitting}
            className="flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-2.5 font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
          >
            {isSubmitting && (
              <Spinner className="h-4 w-4 border-white border-t-blue-200" />
            )}
            {isSubmitting ? "Saving..." : "Save Changes"}
          </button>
          <button
            type="button"
            onClick={() => navigate("/parkings")}
            className="rounded-lg border border-slate-300 px-6 py-2.5 font-semibold text-slate-700 hover:bg-slate-50"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { api } from "../api/client";
import { AuthLayout } from "../layouts/AuthLayout";
import { useAuth } from "../context/AuthContext";

type LoginForm = {
  email: string;
  password: string;
};

export function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const {
    register,
    handleSubmit,
    formState: { isSubmitting },
    setError,
  } = useForm<LoginForm>();

  const onSubmit = handleSubmit(async (values) => {
    try {
      const response = await api.post("/auth/login", values);
      login(response.data);
      navigate("/dashboard", { replace: true });
    } catch {
      setError("email", { message: "Invalid credentials" });
      setError("password", { message: "Invalid credentials" });
    }
  });

  return (
    <AuthLayout>
      <div className="w-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-3xl font-semibold text-slate-700">Welcome Back</h2>
        <p className="mt-1 text-sm text-slate-500">Log in to continue.</p>
        <form onSubmit={onSubmit} className="mt-6 space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-600">
              Email Address
            </label>
            <input
              className="w-full rounded-lg border border-slate-300 px-3 py-2"
              placeholder="example@domain.com"
              {...register("email", { required: true })}
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-600">
              Password
            </label>
            <input
              type="password"
              className="w-full rounded-lg border border-slate-300 px-3 py-2"
              placeholder="Your password"
              {...register("password", { required: true })}
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-lg bg-blue-600 py-2.5 font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
          >
            {isSubmitting ? "Signing in..." : "Login"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-500">
          Do not have an account?{" "}
          <Link to="/signup" className="font-semibold text-blue-600">
            Sign up
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}

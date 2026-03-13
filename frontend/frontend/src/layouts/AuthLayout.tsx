import type { PropsWithChildren } from "react";

export function AuthLayout({ children }: PropsWithChildren) {
  return (
    <main className="min-h-screen bg-[#f2f4f7] px-4 py-10">
      <section className="mx-auto flex max-w-md flex-col items-center">
        <div className="mb-4 rounded-2xl bg-blue-600 p-3 text-white shadow-lg shadow-blue-200">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="h-6 w-6"
          >
            <path d="M4.5 9.75a.75.75 0 0 1 .75-.75h9.19l-1.72-1.72a.75.75 0 1 1 1.06-1.06l3 3a.75.75 0 0 1 0 1.06l-3 3a.75.75 0 1 1-1.06-1.06l1.72-1.72H5.25a.75.75 0 0 1-.75-.75Zm15 4.5a.75.75 0 0 1-.75.75H9.56l1.72 1.72a.75.75 0 0 1-1.06 1.06l-3-3a.75.75 0 0 1 0-1.06l3-3a.75.75 0 0 1 1.06 1.06l-1.72 1.72h9.19a.75.75 0 0 1 .75.75Z" />
          </svg>
        </div>
        <h1 className="mb-8 text-center text-3xl font-bold text-slate-800">
          Parking Management System
        </h1>
        {children}
        <p className="mt-8 text-xs text-slate-400">
          {new Date().getFullYear()} Parking Management System. All rights
          reserved.
        </p>
      </section>
    </main>
  );
}

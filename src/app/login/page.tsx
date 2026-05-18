"use client";

import { useRedirectIfAuthenticated } from "@/hooks/useAuthRedirect";
import { useLogin } from "@/hooks/useLogin";
import { Button } from "@/components/ui/Button";
import { ErrorAlert } from "@/components/ErrorAlert";

export default function AdminLoginPage() {
  useRedirectIfAuthenticated();
  const {
    email,
    password,
    error,
    loading,
    setEmail,
    setPassword,
    handleSubmit,
  } = useLogin();

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-900 px-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl">
        <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
          BookLeaf Internal
        </p>
        <h1 className="mt-1 text-2xl font-bold text-slate-900">Admin Login</h1>
        <p className="mt-2 text-sm text-slate-600">
          admin@bookleaf.internal / BookLeaf@2025
        </p>
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="block text-sm font-medium">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full rounded-lg border px-3 py-2"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full rounded-lg border px-3 py-2"
              required
            />
          </div>
          {error && <ErrorAlert message={error} className="" />}
          <Button
            type="submit"
            disabled={loading}
            className="w-full py-2.5"
          >
            {loading ? "Signing in…" : "Sign in"}
          </Button>
        </form>
      </div>
    </div>
  );
}

"use client";

import { AdminNav } from "@/components/AdminNav";
import { useRequireAuth } from "@/hooks/useAuthRedirect";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  useRequireAuth();

  return (
    <div className="min-h-screen bg-slate-100">
      <AdminNav />
      <main className="mx-auto max-w-7xl px-4 py-8">{children}</main>
    </div>
  );
}

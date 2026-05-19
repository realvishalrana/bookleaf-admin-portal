"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { clearAuth } from "@/lib/auth";
import { useAuthUser } from "@/hooks/useAuthUser";

export function AdminNav() {
  const pathname = usePathname();
  const router = useRouter();
  const user = useAuthUser();

  return (
    <header className="border-b border-indigo-200 bg-slate-900 text-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-indigo-300">
            BookLeaf Internal
          </p>
          <h1 className="text-lg font-semibold">Admin Portal</h1>
          {user && (
            <p className="text-sm text-slate-400">{user.name ?? user.email}</p>
          )}
        </div>
        <nav className="flex items-center gap-2">
          <Link
            href="/tickets"
            className={`rounded-lg px-3 py-2 text-sm font-medium ${
              pathname.startsWith("/tickets")
                ? "bg-indigo-600"
                : "hover:bg-slate-800"
            }`}
          >
            Ticket Queue
          </Link>
          <button
            type="button"
            onClick={() => {
              clearAuth();
              router.push("/login");
            }}
            className="rounded-lg px-3 py-2 text-sm text-slate-300 hover:bg-slate-800"
          >
            Logout
          </button>
        </nav>
      </div>
    </header>
  );
}

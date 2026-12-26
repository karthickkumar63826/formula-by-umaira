"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import {
  CalendarDays,
  LayoutDashboard,
  LogOut,
  MessageSquareText,
  Sparkles,
  Video,
} from "lucide-react";

const menus = [
  { label: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
  { label: "Webinars", href: "/admin/webinar", icon: Video },
  { label: "Enquiries", href: "/admin/enquiries", icon: MessageSquareText },
];

function isMenuActive(pathname, href) {
  return (
    pathname === href ||
    (href !== "/admin/dashboard" && pathname.startsWith(`${href}/`))
  );
}

function NavItems({ mobile = false }) {
  const pathname = usePathname();
  return menus.map((menu) => {
    const Icon = menu.icon;
    const active = isMenuActive(pathname, menu.href);
    const className = mobile
      ? `flex min-w-16 flex-col items-center gap-1 rounded-xl px-3 py-2 text-[11px] font-medium transition ${active ? "bg-blue-950 text-white shadow-sm" : "text-slate-500 hover:bg-slate-100 hover:text-slate-900"}`
      : `group flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${active ? "bg-blue-950 text-white shadow-sm" : "text-slate-500 hover:bg-[#f6f1f4] hover:text-[#2d1d2b]"}`;

    return (
      <Link key={menu.href} href={menu.href} className={className}>
        <Icon
          className={mobile ? "h-5 w-5" : "h-5 w-5 shrink-0"}
          strokeWidth={active ? 2.25 : 1.8}
        />
        <span>{menu.label}</span>
      </Link>
    );
  });
}

export default function AdminLayout({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const [loggingOut, setLoggingOut] = useState(false);
  async function handleLogout() {
    setLoggingOut(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } finally {
      router.replace("/admin");
      router.refresh();
    }
  }

  return (
    <div className="min-h-screen bg-[#f4f6fb] text-slate-900 lg:flex">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col  bg-white px-4 py-5 lg:flex rounded-3xl my-2 mx-4 shadow-2xl">
        <Link href="/admin/dashboard" className="flex items-center gap-3 px-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-950 text-white shadow-sm">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-bold tracking-tight text-[#2d1d2b]">
              Formula by Umaira
            </p>
            <p className="text-xs text-slate-400">Admin workspace</p>
          </div>
        </Link>
        <nav className="mt-10 space-y-1" aria-label="Main navigation">
          <p className="mb-3 px-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">
            Workspace
          </p>
          <NavItems />
        </nav>
        <div className="mt-auto rounded-2xl bg-[#faf5f8] p-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#2d1d2b]">
            <CalendarDays className="h-4 w-4" />
            Webinar hub
          </div>
          <p className="mt-1 text-xs leading-5 text-slate-500">
            Manage your sessions, registrations, and student experience in one
            place.
          </p>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          disabled={loggingOut}
          className="mt-3 flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-slate-500 transition hover:bg-red-50 hover:text-red-700 disabled:cursor-wait disabled:opacity-60"
        >
          <LogOut className="h-5 w-5 shrink-0" strokeWidth={1.8} />
          {loggingOut ? "Logging out…" : "Log out"}
        </button>
      </aside>
      <div className="min-w-0 flex-1 lg:ml-72 lg:mr-4 lg:mt-4">
        <main className="min-h-[calc(100vh-4rem)] pb-24 lg:pb-0">
          {children}
        </main>
      </div>
      <nav
        className="fixed inset-x-3 bottom-3 z-30 flex items-center justify-around rounded-2xl border border-[#ebe6ea] bg-white/95 p-1.5 shadow-[0_8px_30px_rgba(45,29,43,0.12)] backdrop-blur lg:hidden"
        aria-label="Mobile navigation"
      >
        <NavItems mobile />
        <button
          type="button"
          onClick={handleLogout}
          disabled={loggingOut}
          aria-label={loggingOut ? "Logging out" : "Log out"}
          className="flex min-w-16 flex-col items-center gap-1 rounded-xl px-3 py-2 text-[11px] font-medium text-slate-500 transition hover:bg-red-50 hover:text-red-700 disabled:cursor-wait disabled:opacity-60"
        >
          <LogOut className="h-5 w-5" strokeWidth={1.8} />
          <span>{loggingOut ? "Signing out" : "Log out"}</span>
        </button>
      </nav>
    </div>
  );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navigation = [
  { href: "/", label: "Home" },
  { href: "/new-order", label: "New Order" },
  { href: "/customers", label: "Customers" },
  { href: "/analytics", label: "Analytics" },
  { href: "/tracking", label: "Order Tracking" },
  { href: "/assistant", label: "AI Assistant" },
];

function isActive(pathname: string, href: string) {
  return pathname === href || (href !== "/" && pathname.startsWith(href));
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(45,212,191,0.14),_transparent_30%),radial-gradient(circle_at_right,_rgba(59,130,246,0.1),_transparent_28%),linear-gradient(180deg,#050816_0%,#09111f_100%)] text-white">
      <div className="mx-auto flex min-h-screen max-w-[1600px] flex-col gap-6 px-4 py-4 sm:px-6 lg:flex-row lg:px-8 lg:py-6">
        <aside className="rounded-[2rem] border border-white/10 bg-slate-950/55 px-5 py-5 backdrop-blur-xl lg:sticky lg:top-6 lg:h-[calc(100vh-3rem)] lg:w-72 lg:px-6">
          <div>
            <div className="text-[11px] uppercase tracking-[0.35em] text-cyan-300/80">Laundry POS</div>
            <div className="mt-3 text-2xl font-semibold">Loom Laundry</div>
            <p className="mt-2 text-sm text-white/55">A calm dashboard hub with separate screens for each module.</p>
          </div>

          <nav className="mt-7 grid grid-cols-2 gap-3 lg:grid-cols-1">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={[
                  "rounded-2xl border px-4 py-4 text-left transition duration-200",
                  isActive(pathname, item.href)
                    ? "border-cyan-400/45 bg-cyan-400/12 text-white"
                    : "border-white/10 bg-white/5 text-white/65 hover:border-cyan-400/30 hover:bg-white/10",
                ].join(" ")}
              >
                <div className="text-sm font-medium">{item.label}</div>
                <div className="mt-1 text-xs text-white/50">Open module</div>
              </Link>
            ))}
          </nav>

          <div className="mt-7 rounded-3xl border border-white/10 bg-white/5 p-5">
            <div className="text-xs uppercase tracking-[0.28em] text-white/45">Today</div>
            <div className="mt-3 text-3xl font-semibold">$18.45k</div>
            <p className="mt-2 text-sm text-white/55">126 orders closed, 31% express mix, and steady repeat traffic.</p>
          </div>
        </aside>

        <main className="flex-1">{children}</main>
      </div>
    </div>
  );
}
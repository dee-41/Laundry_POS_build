import Link from "next/link";

const cards = [
  {
    href: "/new-order",
    title: "New Order",
    description: "Create a fast, focused order with AI pricing and garment recognition.",
    icon: "●",
  },
  {
    href: "/customers",
    title: "Customers",
    description: "Browse repeat users, history, and loyalty context on one screen.",
    icon: "◌",
  },
  {
    href: "/analytics",
    title: "Analytics",
    description: "Review revenue, services, and AI insights without crowding the screen.",
    icon: "▣",
  },
  {
    href: "/tracking",
    title: "Order Tracking",
    description: "Follow orders through a clear washing-to-delivered pipeline.",
    icon: "→",
  },
  {
    href: "/assistant",
    title: "AI Assistant",
    description: "Use staff chat and voice hints when you need quick guidance.",
    icon: "✦",
  },
];

export function HomeHub() {
  return (
    <div className="space-y-6">
      <header className="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.22)] backdrop-blur-2xl sm:p-7">
        <div className="max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/20 px-4 py-2 text-xs uppercase tracking-[0.3em] text-white/60">
            Calm laundry operations hub
          </div>
          <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">Laundry POS Dashboard</h1>
          <p className="max-w-2xl text-base leading-7 text-white/60">
            A clean home page that guides staff into one module at a time instead of showing every tool at once.
          </p>
        </div>
      </header>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {cards.map((card) => (
          <Link
            key={card.href}
            href={card.href}
            className="group rounded-[1.75rem] border border-white/10 bg-white/5 p-6 shadow-[0_12px_32px_rgba(0,0,0,0.14)] transition duration-200 hover:-translate-y-1 hover:border-cyan-400/40 hover:bg-white/10"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-slate-950/55 text-2xl text-cyan-200 transition group-hover:scale-105">
              {card.icon}
            </div>
            <div className="mt-5 space-y-2">
              <h2 className="text-xl font-semibold text-white">{card.title}</h2>
              <p className="text-sm leading-6 text-white/60">{card.description}</p>
            </div>
            <div className="mt-5 text-sm font-medium text-cyan-200/90 transition group-hover:translate-x-1">Open module →</div>
          </Link>
        ))}
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        {[
          ["Daily revenue", "$18.45k"],
          ["Open orders", "126"],
          ["AI suggestions", "31 active"],
        ].map(([label, value]) => (
          <div key={label} className="rounded-3xl border border-white/10 bg-white/5 p-5">
            <div className="text-xs uppercase tracking-[0.28em] text-white/45">{label}</div>
            <div className="mt-3 text-3xl font-semibold text-white">{value}</div>
          </div>
        ))}
      </section>
    </div>
  );
}
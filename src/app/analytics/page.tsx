import { generateInsights, hourlyRevenue, popularServices } from "@/lib/laundry";
import { PageFrame } from "@/components/page-frame";

const analyticsMetrics = {
  revenue: 18450,
  orders: 126,
  peakHour: "2 PM - 6 PM",
  expressShare: 31,
};

export default function AnalyticsPage() {
  const insights = generateInsights(analyticsMetrics);

  return (
    <PageFrame
      eyebrow="Analytics"
      title="Revenue and insights"
      description="Charts and AI observations only, with no extra operational clutter."
    >
      <div className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
        <section className="rounded-[2rem] border border-white/10 bg-white/5 p-5 backdrop-blur-xl sm:p-6">
          <div className="text-xs uppercase tracking-[0.3em] text-white/45">Hourly revenue</div>
          <div className="mt-5 flex h-72 items-end gap-3">
            {hourlyRevenue.map((entry) => (
              <div key={entry.hour} className="flex-1 space-y-3 text-center">
                <div className="flex h-60 items-end">
                  <div
                    className="w-full rounded-t-2xl bg-gradient-to-t from-emerald-400 to-cyan-400"
                    style={{ height: `${(entry.value / 320) * 100}%` }}
                  />
                </div>
                <div className="text-xs text-white/45">{entry.hour}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-4 rounded-[2rem] border border-white/10 bg-white/5 p-5 backdrop-blur-xl sm:p-6">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-3xl border border-white/10 bg-slate-950/55 p-4">
              <div className="text-xs uppercase tracking-[0.28em] text-white/45">Revenue</div>
              <div className="mt-3 text-2xl font-semibold text-white">$18.45k</div>
            </div>
            <div className="rounded-3xl border border-white/10 bg-slate-950/55 p-4">
              <div className="text-xs uppercase tracking-[0.28em] text-white/45">Orders</div>
              <div className="mt-3 text-2xl font-semibold text-white">126</div>
            </div>
            <div className="rounded-3xl border border-white/10 bg-slate-950/55 p-4">
              <div className="text-xs uppercase tracking-[0.28em] text-white/45">Express mix</div>
              <div className="mt-3 text-2xl font-semibold text-white">31%</div>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-slate-950/55 p-4">
            <div className="text-xs uppercase tracking-[0.28em] text-white/45">Popular services</div>
            <div className="mt-4 space-y-3">
              {popularServices.map((service) => (
                <div key={service.name} className="space-y-1">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-white/80">{service.name}</span>
                    <span className="text-white/50">{service.share}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-white/5">
                    <div className="h-2 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500" style={{ width: `${service.share}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-cyan-400/20 bg-cyan-400/10 p-4">
            <div className="text-xs uppercase tracking-[0.3em] text-cyan-200/70">AI insights</div>
            <div className="mt-3 space-y-3 text-sm leading-6 text-cyan-50/90">
              {insights.map((insight) => (
                <div key={insight} className="rounded-2xl border border-white/10 bg-slate-950/35 px-4 py-3">
                  {insight}
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </PageFrame>
  );
}
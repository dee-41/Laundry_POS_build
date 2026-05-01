import { getTimelineState, orderStages } from "@/lib/laundry";
import { PageFrame } from "@/components/page-frame";

export default function TrackingPage() {
  const timeline = getTimelineState("Drying");

  return (
    <PageFrame
      eyebrow="Order tracking"
      title="Status pipeline"
      description="A focused workflow screen for moving orders through each production stage."
    >
      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <section className="rounded-[2rem] border border-white/10 bg-white/5 p-5 backdrop-blur-xl sm:p-6">
          <div className="space-y-4">
            {timeline.map((entry, index) => (
              <div key={entry.label} className="flex items-center gap-4">
                <div
                  className={[
                    "flex h-11 w-11 items-center justify-center rounded-full border text-sm",
                    entry.active ? "border-cyan-400/60 bg-cyan-400/20 text-cyan-100" : "border-white/10 bg-white/5 text-white/35",
                  ].join(" ")}
                >
                  {index + 1}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-4">
                    <div className="font-medium text-white">{entry.label}</div>
                    <div className={entry.active ? "text-xs text-emerald-300" : "text-xs text-white/35"}>{entry.active ? "Active" : "Pending"}</div>
                  </div>
                  <div className="mt-2 h-2 rounded-full bg-white/5">
                    <div
                      className={entry.active ? "h-2 rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400" : "h-2 rounded-full bg-white/10"}
                      style={{ width: entry.active ? "100%" : "20%" }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <aside className="rounded-[2rem] border border-white/10 bg-white/5 p-5 backdrop-blur-xl sm:p-6">
          <div className="text-xs uppercase tracking-[0.35em] text-cyan-300/80">Current order</div>
          <h2 className="mt-3 text-3xl font-semibold text-white">Business Suit</h2>
          <p className="mt-2 text-sm text-white/60">Current stage: Drying. The rest of the flow stays hidden until needed.</p>

          <div className="mt-6 rounded-3xl border border-white/10 bg-slate-950/55 p-4">
            <div className="text-xs uppercase tracking-[0.28em] text-white/45">Pipeline summary</div>
            <div className="mt-4 space-y-2 text-sm text-white/75">
              {orderStages.map((stage) => (
                <div key={stage} className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                  <span>{stage}</span>
                  <span className={stage === "Drying" ? "text-cyan-200" : "text-white/35"}>{stage === "Drying" ? "Current" : "Queued"}</span>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </PageFrame>
  );
}
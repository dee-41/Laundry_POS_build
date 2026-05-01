"use client";

import { useMemo, useState } from "react";
import type { ServiceAddOn, ServiceSpeed } from "@/lib/laundry";
import {
  generateOrderPreview,
  mockCustomers,
} from "@/lib/laundry";

const serviceSpeeds: ServiceSpeed[] = ["Standard", "Express", "Rush"];
const addOnOptions: ServiceAddOn[] = ["Stain Removal", "Scent Boost", "Folding", "Premium Detergent"];

const quickItems = ["White Shirt", "Silk Dress", "Denim Jeans", "Business Suit", "Hotel Towels", "Winter Blanket"];

function cn(...values: Array<string | false | undefined>) {
  return values.filter(Boolean).join(" ");
}

function StatCard({ label, value, delta }: { label: string; value: string; delta: string }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-4 shadow-[0_10px_30px_rgba(0,0,0,0.18)] backdrop-blur-xl">
      <div className="text-xs uppercase tracking-[0.28em] text-white/45">{label}</div>
      <div className="mt-3 flex items-end justify-between gap-4">
        <div className="text-3xl font-semibold text-white">{value}</div>
        <div className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs text-emerald-300">{delta}</div>
      </div>
    </div>
  );
}

function SectionTitle({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return (
    <div className="space-y-2">
      <div className="text-xs uppercase tracking-[0.3em] text-cyan-300/80">{eyebrow}</div>
      <h2 className="text-2xl font-semibold text-white">{title}</h2>
      <p className="max-w-2xl text-sm leading-6 text-white/60">{description}</p>
    </div>
  );
}

export function NewOrderWorkspace() {
  const [selectedCustomer, setSelectedCustomer] = useState(mockCustomers[0]);
  const [item, setItem] = useState(quickItems[0]);
  const [quantity, setQuantity] = useState(2);
  const [speed, setSpeed] = useState<ServiceSpeed>("Express");
  const [addOns, setAddOns] = useState<ServiceAddOn[]>(["Stain Removal"]);

  const orderPreview = useMemo(
    () => generateOrderPreview({ item, speed, addOns, quantity }),
    [addOns, item, quantity, speed],
  );

  const totalEstimate = orderPreview.suggestedPrice + (selectedCustomer.loyaltyTier === "Platinum" ? -2 : selectedCustomer.loyaltyTier === "Gold" ? -1 : 0);

  function toggleAddOn(addOn: ServiceAddOn) {
    setAddOns((current) => (current.includes(addOn) ? current.filter((value) => value !== addOn) : [...current, addOn]));
  }

  return (
    <main className="min-h-screen bg-transparent text-white">
      <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <section className="space-y-6">
          <div className="rounded-4xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl sm:p-6">
            <SectionTitle
              eyebrow="New order"
              title="Clean order intake"
              description="A focused creation flow with enough AI to help, but not enough to distract."
            />

            <div className="mt-6 grid gap-5 xl:grid-cols-[1.05fr_0.95fr]">
              <div className="space-y-4 rounded-3xl border border-white/10 bg-slate-950/55 p-5">
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="space-y-2 text-sm text-white/65">
                    Customer
                    <select
                      value={selectedCustomer.id}
                      onChange={(event) => setSelectedCustomer(mockCustomers.find((entry) => entry.id === Number(event.target.value)) ?? mockCustomers[0])}
                      className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none ring-0 transition focus:border-cyan-400/50"
                    >
                      {mockCustomers.map((customer) => (
                        <option key={customer.id} value={customer.id} className="bg-slate-900">
                          {customer.name} · {customer.loyaltyTier}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="space-y-2 text-sm text-white/65">
                    Item
                    <select
                      value={item}
                      onChange={(event) => setItem(event.target.value)}
                      className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none ring-0 transition focus:border-cyan-400/50"
                    >
                      {quickItems.map((entry) => (
                        <option key={entry} value={entry} className="bg-slate-900">
                          {entry}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="space-y-2 text-sm text-white/65">
                    Quantity
                    <input
                      type="range"
                      min={1}
                      max={8}
                      value={quantity}
                      onChange={(event) => setQuantity(Number(event.target.value))}
                      className="w-full accent-cyan-400"
                    />
                    <div className="text-xs text-white/45">{quantity} item(s)</div>
                  </label>
                  <label className="space-y-2 text-sm text-white/65">
                    Speed
                    <div className="grid grid-cols-3 gap-2">
                      {serviceSpeeds.map((entry) => (
                        <button
                          key={entry}
                          onClick={() => setSpeed(entry)}
                          className={cn(
                            "rounded-2xl border px-3 py-3 text-sm transition",
                            speed === entry
                              ? "border-cyan-400/60 bg-cyan-400/15 text-cyan-200"
                              : "border-white/10 bg-white/5 text-white/60 hover:bg-white/10",
                          )}
                        >
                          {entry}
                        </button>
                      ))}
                    </div>
                  </label>
                </div>

                <div>
                  <div className="text-sm text-white/65">Add-ons</div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {addOnOptions.map((entry) => (
                      <button
                        key={entry}
                        onClick={() => toggleAddOn(entry)}
                        className={cn(
                          "rounded-full border px-4 py-2 text-sm transition",
                          addOns.includes(entry)
                            ? "border-amber-400/40 bg-amber-400/15 text-amber-200"
                            : "border-white/10 bg-white/5 text-white/60 hover:bg-white/10",
                        )}
                      >
                        {entry}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button className="rounded-2xl bg-white px-5 py-3 text-sm font-medium text-slate-950 transition hover:scale-[1.01]">
                    Generate quote
                  </button>
                  <div className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-white/55">
                    Auto pricing: ${totalEstimate.toFixed(2)}
                  </div>
                </div>
              </div>

              <div className="space-y-4 rounded-[1.5rem] border border-white/10 bg-[linear-gradient(180deg,rgba(14,23,42,0.95),rgba(10,14,24,0.88))] p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-xs uppercase tracking-[0.3em] text-white/40">AI garment recognition</div>
                    <div className="mt-2 text-2xl font-semibold text-white">{orderPreview.category}</div>
                    <p className="mt-2 text-sm text-white/55">Confidence {orderPreview.confidence}%</p>
                  </div>
                  <div className="rounded-2xl border border-cyan-400/20 bg-cyan-400/10 px-4 py-3 text-right">
                    <div className="text-xs uppercase tracking-[0.28em] text-cyan-200/70">Suggested price</div>
                    <div className="mt-2 text-3xl font-semibold text-cyan-100">${orderPreview.suggestedPrice.toFixed(2)}</div>
                  </div>
                </div>

                <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
                  <div className="text-xs uppercase tracking-[0.28em] text-white/45">Smart tags</div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {orderPreview.tags.map((tag) => (
                      <span key={tag} className="rounded-full border border-white/10 bg-black/20 px-3 py-1 text-xs text-white/75">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
                    <div className="text-xs uppercase tracking-[0.28em] text-white/45">ETA</div>
                    <div className="mt-2 text-3xl font-semibold text-white">{orderPreview.deliveryHours}h</div>
                  </div>
                  <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
                    <div className="text-xs uppercase tracking-[0.28em] text-white/45">Loyalty adjustment</div>
                    <div className="mt-2 text-3xl font-semibold text-white">
                      {selectedCustomer.loyaltyTier === "Platinum" ? "$2" : selectedCustomer.loyaltyTier === "Gold" ? "$1" : "$0"}
                    </div>
                  </div>
                </div>

                <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
                  <div className="text-xs uppercase tracking-[0.28em] text-white/45">Upsell suggestions</div>
                  <div className="mt-3 space-y-2">
                    {orderPreview.upsell.map((entry) => (
                      <div key={entry} className="flex items-center justify-between rounded-2xl border border-white/10 bg-slate-950/45 px-4 py-3 text-sm text-white/70">
                        <span>{entry}</span>
                        <span className="text-emerald-300">Recommended</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <aside className="space-y-6">
          <div className="rounded-4xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl sm:p-6">
            <SectionTitle
              eyebrow="At a glance"
              title="Ready to save the quote"
              description="A simple summary card keeps the operator focused on the active order only."
            />

            <div className="mt-6 space-y-3">
              <StatCard label="Price" value={`$${orderPreview.suggestedPrice.toFixed(2)}`} delta="AI quote" />
              <StatCard label="ETA" value={`${orderPreview.deliveryHours}h`} delta="Delivery" />
              <StatCard label="Customer" value={selectedCustomer.loyaltyTier} delta={selectedCustomer.name.split(" ")[0]} />
            </div>
          </div>

          <div className="rounded-4xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl sm:p-6">
            <SectionTitle
              eyebrow="Customer"
              title={selectedCustomer.name}
              description={`Past orders: ${selectedCustomer.orders}. Last visit: ${selectedCustomer.lastVisit}.`}
            />
          </div>
        </aside>
      </div>
    </main>
  );
}
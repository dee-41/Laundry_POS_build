"use client";

import { useState } from "react";
import { mockCustomers } from "@/lib/laundry";
import { PageFrame } from "@/components/page-frame";

const historyByCustomer = {
  1: ["Dry cleaning pickup - today", "Express shirt bundle - last week", "Linen refresh - last month"],
  2: ["Wash + fold - yesterday", "Suit refresh - 2 weeks ago", "Blanket care - 1 month ago"],
  3: ["New customer setup", "Silk blouse care - 4 days ago"],
  4: ["Hotel towels - today", "Weekly bundle - 3 days ago", "Rush order - 2 weeks ago"],
} as const;

export default function CustomersPage() {
  const [selectedCustomer, setSelectedCustomer] = useState(mockCustomers[0]);

  return (
    <PageFrame
      eyebrow="Customers"
      title="Customer history"
      description="A calm view of repeat users, loyalty tier, and recent order history."
    >
      <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
        <section className="space-y-3 rounded-[2rem] border border-white/10 bg-white/5 p-5 backdrop-blur-xl sm:p-6">
          {mockCustomers.map((customer) => (
            <button
              key={customer.id}
              onClick={() => setSelectedCustomer(customer)}
              className={[
                "flex w-full items-center justify-between rounded-3xl border px-4 py-4 text-left transition",
                selectedCustomer.id === customer.id
                  ? "border-cyan-400/50 bg-cyan-400/10"
                  : "border-white/10 bg-slate-950/45 hover:bg-white/10",
              ].join(" ")}
            >
              <div>
                <div className="font-medium text-white">{customer.name}</div>
                <div className="mt-1 text-sm text-white/55">{customer.orders} orders · last visit {customer.lastVisit}</div>
              </div>
              <div className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-cyan-200">{customer.loyaltyTier}</div>
            </button>
          ))}
        </section>

        <section className="rounded-[2rem] border border-white/10 bg-white/5 p-5 backdrop-blur-xl sm:p-6">
          <div className="space-y-2">
            <div className="text-xs uppercase tracking-[0.35em] text-cyan-300/80">Selected customer</div>
            <h2 className="text-3xl font-semibold text-white">{selectedCustomer.name}</h2>
            <p className="text-sm text-white/60">
              Loyalty tier: {selectedCustomer.loyaltyTier}. Repeat count: {selectedCustomer.orders}.
            </p>
          </div>

          <div className="mt-6 rounded-[1.5rem] border border-white/10 bg-slate-950/55 p-5">
            <div className="text-xs uppercase tracking-[0.3em] text-white/45">Recent history</div>
            <div className="mt-4 space-y-3">
              {(historyByCustomer[selectedCustomer.id as keyof typeof historyByCustomer] ?? []).map((entry) => (
                <div key={entry} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/75">
                  {entry}
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </PageFrame>
  );
}
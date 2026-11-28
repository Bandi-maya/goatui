"use client";

import { useState } from "react";

export default function PricingRefundRequest() {
  const [s, setS] = useState<"idle" | "confirm" | "done">("idle");
  const b = "rounded-md border border-border px-3 py-1.5 text-left text-sm transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none";
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-sm px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4 @xl:p-5">
          <p className="text-sm text-muted-foreground">Pro, paid $19</p>
          <p className="mt-0.5 text-sm">Refund window: 12 days left</p>
          <div className="mt-3" aria-live="polite">
            {s === "idle" && <button type="button" onClick={() => setS("confirm")} className={b}>Request refund</button>}
            {s === "confirm" && (
              <div>
                <p className="text-sm font-medium">Refund $19?</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  <button type="button" onClick={() => setS("done")} className="rounded-md bg-primary px-3 py-1.5 text-sm text-primary-foreground transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none">Yes, refund</button>
                  <button type="button" onClick={() => setS("idle")} className={b}>Keep plan</button>
                </div>
              </div>
            )}
            {s === "done" && <p className="text-sm">Refund requested. Expect it in 5 days.</p>}
          </div>
        </div>
      </div>
    </section>
  );
}

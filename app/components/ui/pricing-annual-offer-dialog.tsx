"use client";

import * as React from "react";

export default function PricingAnnualOfferDialog() {
  const ref = React.useRef<HTMLDialogElement>(null);
  const [plan, setPlan] = React.useState<"monthly" | "yearly">("monthly");
  const b = "min-h-8 whitespace-nowrap rounded-lg border border-border px-3 text-xs transition-transform duration-150 active:scale-[0.97] motion-reduce:transition-none";
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <p className="text-2xl font-semibold whitespace-nowrap">{plan === "monthly" ? "$19" : "$15"}</p>
          <p role="status" className="text-xs text-muted-foreground break-words">{plan === "monthly" ? "per month, billed monthly" : "per month, billed yearly"}</p>
          {plan === "monthly" && <button type="button" onClick={() => ref.current?.showModal()} className={`mt-2 ${b}`}>Pay yearly</button>}
          <dialog ref={ref} className="m-auto w-[min(20rem,calc(100vw-2rem))] rounded-md border border-border bg-background p-4 text-foreground backdrop:bg-foreground/30">
            <p className="text-sm font-medium break-words">Save $48 a year</p>
            <p className="mt-1 text-xs text-muted-foreground break-words">Pay $180 once instead of $228 over twelve months.</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <button type="button" onClick={() => { setPlan("yearly"); ref.current?.close(); }} className={`${b} border-transparent bg-primary text-primary-foreground`}>Switch to yearly</button>
              <button type="button" onClick={() => ref.current?.close()} className={b}>Not now</button>
            </div>
          </dialog>
        </div>
      </div>
    </section>
  );
}

"use client";

import { HugeiconsIcon } from "@hugeicons/react";
import { Tick02Icon } from "@hugeicons/core-free-icons";

const FEATURES = ["Every component, source included", "Free updates for a year", "Use in unlimited projects", "Email support"];

export default function PricingSingle() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-5 @xl:p-8">
          <p className="text-sm font-medium text-muted-foreground">Lifetime access</p>
          <p className="mt-2 flex items-baseline gap-2">
            <span className="text-4xl font-semibold tabular-nums tracking-tight @xl:text-5xl">$149</span>
            <span className="text-sm text-muted-foreground">one time</span>
          </p>
          <ul className="mt-5 space-y-2.5 text-sm @xl:mt-6">
            {FEATURES.map((f) => (
              <li key={f} className="flex items-start gap-2.5">
                <HugeiconsIcon icon={Tick02Icon} size={16} className="mt-0.5 shrink-0 text-primary" />
                <span className="min-w-0 break-words">{f}</span>
              </li>
            ))}
          </ul>
          <button type="button" className="mt-6 min-h-11 w-full rounded-xl bg-foreground px-5 text-sm font-medium text-background transition-[transform,opacity] duration-150 hover:opacity-90 active:scale-[0.97]">
            Get access
          </button>
          <p className="mt-3 text-center text-xs text-muted-foreground">30-day refund, no questions.</p>
        </div>
      </div>
    </section>
  );
}

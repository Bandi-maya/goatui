"use client";

import { HugeiconsIcon } from "@hugeicons/react";
import { Tick02Icon } from "@hugeicons/core-free-icons";

const ITEMS = ["Single sign-on and SCIM", "Custom contracts and invoicing", "Dedicated success manager", "99.99% uptime SLA"];

export default function PricingEnterprise() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-2xl px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="grid gap-4 rounded-md border border-border bg-card p-4 @xl:p-6 @3xl:grid-cols-[1fr_auto] @3xl:items-center @3xl:gap-8">
          <div>
            <h2 className="break-words text-balance text-xl font-semibold tracking-tight @xl:text-2xl">Enterprise</h2>
            <p className="mt-1 text-sm text-muted-foreground">For teams with security and procurement needs.</p>
            <ul className="mt-3 grid gap-2 text-sm @xl:grid-cols-2">
              {ITEMS.map((t) => (
                <li key={t} className="flex items-start gap-2"><HugeiconsIcon icon={Tick02Icon} size={16} className="mt-0.5 shrink-0 text-primary" /><span className="min-w-0 break-words">{t}</span></li>
              ))}
            </ul>
          </div>
          <button type="button" className="min-h-11 justify-self-start rounded-xl bg-foreground px-5 text-sm font-medium text-background transition-[transform,opacity] duration-150 hover:opacity-90 active:scale-[0.97]">Talk to sales</button>
        </div>
      </div>
    </section>
  );
}

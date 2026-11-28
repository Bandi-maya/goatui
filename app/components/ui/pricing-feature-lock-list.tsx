"use client";

import { useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { LockPasswordIcon, Tick02Icon } from "@hugeicons/core-free-icons";

const F = [["Unlimited projects", true], ["Custom domains", true], ["Audit log", false], ["Single sign-on", false]] as const;

export default function PricingFeatureLockList() {
  const [sel, setSel] = useState<string | null>(null);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-sm px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4 @xl:p-5">
          <p className="text-sm font-medium">Your plan</p>
          <ul className="mt-2 space-y-1">
            {F.map(([n, on]) => (
              <li key={n}>
                <button type="button" disabled={on} onClick={() => setSel(n)} className={`flex w-full items-start gap-2 rounded-md px-1 py-1.5 text-left text-sm transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none ${on ? "" : "text-muted-foreground hover:bg-muted"}`}>
                  <HugeiconsIcon icon={on ? Tick02Icon : LockPasswordIcon} size={16} className="mt-0.5 shrink-0" />
                  <span className="break-words">{n}</span>
                </button>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-xs text-muted-foreground break-words" aria-live="polite">{sel ? `${sel} is on the Team plan.` : "Tap a locked feature to see where it lives."}</p>
        </div>
      </div>
    </section>
  );
}

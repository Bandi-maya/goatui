"use client";

import * as React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { MinusSignIcon, PlusSignIcon } from "@hugeicons/core-free-icons";

export default function CtaAddToCartStepper() {
  const [n, setN] = React.useState(0);
  const btn = "grid size-6 place-items-center rounded-md border border-border transition-transform duration-150 active:scale-[0.9] motion-reduce:transition-none @xl:size-8";
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <p className="text-sm font-medium">Starter kit</p>
          <p className="text-xs text-muted-foreground">$29</p>
          <div className="mt-2 min-h-8">
            {n === 0 ? (
              <button type="button" onClick={() => setN(1)} className="min-h-8 whitespace-nowrap rounded-lg bg-primary px-3 text-sm text-primary-foreground transition-transform duration-150 active:scale-[0.97] motion-reduce:transition-none">Add to cart</button>
            ) : (
              <div className="flex items-center gap-2">
                <button type="button" aria-label="Remove one" onClick={() => setN(n - 1)} className={btn}><HugeiconsIcon icon={MinusSignIcon} size={14} /></button>
                <span role="status" className="min-w-6 text-center text-sm font-semibold">{n}</span>
                <button type="button" aria-label="Add one" onClick={() => setN(n + 1)} className={btn}><HugeiconsIcon icon={PlusSignIcon} size={14} /></button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import * as React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { StarIcon } from "@hugeicons/core-free-icons";

export default function CtaRatingAsk() {
  const [r, setR] = React.useState(0);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <p className="text-sm font-medium break-words">How was your first week?</p>
          <div className="mt-2 flex flex-wrap gap-1">
            {[1, 2, 3, 4, 5].map((n) => (
              <button key={n} type="button" aria-label={`${n} stars`} aria-pressed={r >= n} onClick={() => setR(n)} className={`grid size-8 place-items-center rounded-lg transition-[color,transform] duration-150 active:scale-[0.92] ${r >= n ? "text-primary" : "text-muted-foreground"}`}>
                <HugeiconsIcon icon={StarIcon} size={18} />
              </button>
            ))}
          </div>
          <p role="status" className="mt-2 text-xs text-muted-foreground break-words">{r ? `Thanks for rating ${r} of 5.` : "Tap a star to rate."}</p>
        </div>
      </div>
    </section>
  );
}

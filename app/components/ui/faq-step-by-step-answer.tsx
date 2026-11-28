"use client";

import * as React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { ChevronLeftIcon, ChevronRightIcon } from "@hugeicons/core-free-icons";

const steps = ["Open Settings.", "Choose Billing.", "Select Update card."];

export default function FaqStepByStepAnswer() {
  const [i, setI] = React.useState(0);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <p className="text-sm font-medium break-words">How do I update my card?</p>
          <p key={i} className="mt-2 text-sm break-words animate-in fade-in duration-200 motion-reduce:animate-none">{i + 1}. {steps[i]}</p>
          <div className="mt-2 flex items-center gap-2">
            <button type="button" aria-label="Previous step" disabled={i === 0} onClick={() => setI(i - 1)} className="grid size-8 place-items-center rounded-lg border border-border transition-transform duration-150 active:scale-[0.95] disabled:opacity-50"><HugeiconsIcon icon={ChevronLeftIcon} size={16} /></button>
            <span className="whitespace-nowrap text-xs tabular-nums text-muted-foreground">{i + 1} / {steps.length}</span>
            <button type="button" aria-label="Next step" disabled={i === steps.length - 1} onClick={() => setI(i + 1)} className="grid size-8 place-items-center rounded-lg border border-border transition-transform duration-150 active:scale-[0.95] disabled:opacity-50"><HugeiconsIcon icon={ChevronRightIcon} size={16} /></button>
          </div>
        </div>
      </div>
    </section>
  );
}

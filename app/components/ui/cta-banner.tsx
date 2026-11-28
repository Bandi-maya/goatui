"use client";

import { HugeiconsIcon } from "@hugeicons/react";
import { ChevronRightIcon } from "@hugeicons/core-free-icons";

export default function CtaBanner() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto px-3 py-6 @xl:px-6 @xl:py-10">
      <div className="mx-auto flex max-w-4xl flex-col gap-5 rounded-md bg-foreground p-4 text-background @xl:p-10 @3xl:flex-row @3xl:items-center @3xl:justify-between @3xl:gap-10">
        <div className="max-w-md">
          <h2 className="text-balance break-words text-xl @sm:text-2xl font-semibold tracking-tight @xl:text-3xl">Ship the interface this week</h2>
          <p className="mt-2 text-sm text-background/70 @xl:text-base">Pick a component, paste it, and keep going. No account needed.</p>
        </div>
        <div className="flex flex-col items-start gap-2 @xl:flex-row @3xl:shrink-0">
          <button type="button" className="group inline-flex min-h-11 max-w-full items-center justify-center gap-1.5 break-words text-center rounded-xl bg-background px-5 text-sm font-medium text-foreground transition-transform duration-150 active:scale-[0.97]">
            Browse components
            <HugeiconsIcon icon={ChevronRightIcon} size={16} className="transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none" />
          </button>
          <button type="button" className="min-h-11 max-w-full break-words rounded-md border border-background/25 px-5 text-sm font-medium transition-[transform,background-color] duration-150 hover:bg-background/10 active:scale-[0.97]">
            Read the docs
          </button>
        </div>
      </div>
      </div>
    </section>
  );
}

"use client";

import * as React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { ChevronRightIcon } from "@hugeicons/core-free-icons";

const groups = [["G2", ["Saved us a week.", "Clean and simple."]], ["Capterra", ["Works as promised."]]] as const;

export default function TestimonialsSourceGroups() {
  const [open, setOpen] = React.useState<string | null>(null);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <ul className="space-y-2">
          {groups.map(([g, qs]) => (
            <li key={g} className="rounded-md border border-border bg-card p-3">
              <button type="button" aria-expanded={open === g} onClick={() => setOpen(open === g ? null : g)} className="flex w-full items-center justify-between gap-2 text-left text-sm font-medium">
                <span className="break-words">{g} ({qs.length})</span>
                <HugeiconsIcon icon={ChevronRightIcon} size={14} className={`shrink-0 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none ${open === g ? "rotate-90" : ""}`} />
              </button>
              {open === g && (
                <ul className="mt-2 space-y-1 animate-in fade-in duration-200 motion-reduce:animate-none">
                  {qs.map((q) => (<li key={q} className="text-xs text-muted-foreground break-words">{q}</li>))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

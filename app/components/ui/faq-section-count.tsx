"use client";

import * as React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowDown01Icon } from "@hugeicons/core-free-icons";

const groups = [["Account", ["How do I reset my password?", "Can I change my email?"]], ["Billing", ["Where are my invoices?", "How do refunds work?", "Can I pause a plan?"]]] as const;

export default function FaqSectionCount() {
  const [open, setOpen] = React.useState<string | null>("Account");
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="space-y-2">
          {groups.map(([g, qs]) => (
            <div key={g} className="rounded-md border border-border bg-card">
              <button type="button" aria-expanded={open === g} onClick={() => setOpen(open === g ? null : g)} className="flex min-h-10 w-full items-center justify-between gap-2 px-3 py-2 text-left text-sm font-medium transition-transform duration-150 active:scale-[0.99]">
                <span className="break-words">{g} <span className="whitespace-nowrap text-xs font-normal text-muted-foreground">({qs.length})</span></span>
                <HugeiconsIcon icon={ArrowDown01Icon} size={16} className={`shrink-0 transition-transform duration-200 motion-reduce:transition-none ${open === g ? "rotate-180" : ""}`} />
              </button>
              {open === g && <ul className="space-y-1 border-t border-border px-3 py-2 text-xs text-muted-foreground">{qs.map((q) => <li key={q} className="break-words">{q}</li>)}</ul>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

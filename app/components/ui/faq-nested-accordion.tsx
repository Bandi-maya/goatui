"use client";

import * as React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { ChevronRightIcon } from "@hugeicons/core-free-icons";

const groups = [
  { g: "Billing", qs: [["Can I get a refund?", "Yes, within 30 days."], ["Do you send invoices?", "Yes, by email."]] },
  { g: "Setup", qs: [["Is there a CLI?", "Yes, or just copy files."]] },
];

export default function FaqNestedAccordion() {
  const [g, setG] = React.useState<string | null>("Billing");
  const [q, setQ] = React.useState<string | null>(null);
  const chev = (o: boolean) => `shrink-0 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none ${o ? "rotate-90" : ""}`;
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <ul className="space-y-2">
          {groups.map((x) => (
            <li key={x.g} className="rounded-md border border-border bg-card">
              <button type="button" aria-expanded={g === x.g} onClick={() => { setG(g === x.g ? null : x.g); setQ(null); }} className="flex min-h-8 w-full items-center justify-between gap-2 p-2 text-left text-sm font-medium transition-transform duration-150 active:scale-[0.98] motion-reduce:transition-none">
                <span>{x.g}</span><HugeiconsIcon icon={ChevronRightIcon} size={16} className={chev(g === x.g)} />
              </button>
              {g === x.g && (
                <ul className="space-y-1 px-2 pb-2 animate-in fade-in duration-200 motion-reduce:animate-none">
                  {x.qs.map(([qq, a]) => (
                    <li key={qq} className="rounded-md bg-muted">
                      <button type="button" aria-expanded={q === qq} onClick={() => setQ(q === qq ? null : qq)} className="flex min-h-8 w-full items-start justify-between gap-2 px-2 py-1 text-left text-xs">
                        <span className="min-w-0 break-words">{qq}</span><HugeiconsIcon icon={ChevronRightIcon} size={14} className={`mt-0.5 ${chev(q === qq)}`} />
                      </button>
                      {q === qq && <p className="px-2 pb-2 text-xs text-muted-foreground break-words">{a}</p>}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

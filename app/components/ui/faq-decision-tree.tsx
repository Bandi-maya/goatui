"use client";

import * as React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { ChevronLeftIcon } from "@hugeicons/core-free-icons";

const tree: Record<string, { q: string; opts: string[] }> = {
  root: { q: "What do you need help with?", opts: ["Billing", "Setup"] },
};
const answers: Record<string, string> = {
  Billing: "Invoices are under Settings, then Billing.",
  Setup: "Copy the file and import it. No config needed.",
};

export default function FaqDecisionTree() {
  const [pick, setPick] = React.useState<string | null>(null);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          {pick === null ? (
            <>
              <p className="text-sm font-medium break-words">{tree.root.q}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {tree.root.opts.map((o) => (
                  <button key={o} type="button" onClick={() => setPick(o)} className="min-h-8 whitespace-nowrap rounded-lg border border-border px-3 text-xs transition-transform duration-150 active:scale-[0.97] motion-reduce:transition-none">{o}</button>
                ))}
              </div>
            </>
          ) : (
            <div className="animate-in fade-in duration-200 motion-reduce:animate-none">
              <button type="button" onClick={() => setPick(null)} className="inline-flex min-h-8 items-center gap-1 text-xs text-muted-foreground transition-transform duration-150 active:scale-[0.97] motion-reduce:transition-none"><HugeiconsIcon icon={ChevronLeftIcon} size={14} />Start over</button>
              <p className="mt-1 text-sm font-medium">{pick}</p>
              <p className="mt-1 text-sm text-muted-foreground break-words">{answers[pick]}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

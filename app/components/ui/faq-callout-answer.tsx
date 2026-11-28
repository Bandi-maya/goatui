"use client";

import { useState } from "react";
import { ArrowDown01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

const QS = [
  ["Can I change my email?", "Yes, from account settings.", "You will be signed out on other devices."],
  ["Can I delete my data?", "Yes, from privacy settings.", "Deleted data cannot be restored."],
];

export default function FaqCalloutAnswer() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-xl px-3 py-6 @xl:px-6 @xl:py-10">
        <ul className="divide-y divide-border rounded-md border border-border bg-card">
          {QS.map(([q, a, w], i) => (
            <li key={q}>
              <button
                type="button"
                aria-expanded={open === i}
                onClick={() => setOpen(open === i ? null : i)}
                className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left text-sm"
              >
                <span className="min-w-0 break-words">{q}</span>
                <HugeiconsIcon icon={ArrowDown01Icon} size={16} className={`shrink-0 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none ${open === i ? "rotate-180" : ""}`} />
              </button>
              <div className={`grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none ${open === i ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                <div className="overflow-hidden">
                  <p className="px-4 text-sm text-muted-foreground break-words">{a}</p>
                  <p className="mx-4 mt-2 mb-3 rounded-md bg-muted px-3 py-2 text-xs break-words">Heads up: {w}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

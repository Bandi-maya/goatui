"use client";

import { useState } from "react";

const LOG = [
  ["Nov 12", "Added refund window"],
  ["Oct 03", "Clarified seat limits"],
  ["Aug 20", "First version"],
];

export default function FaqAnswerChangelog() {
  const [open, setOpen] = useState(false);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-xl px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card px-4 py-3">
          <p className="text-sm font-medium break-words">Can I get a refund?</p>
          <p className="mt-0.5 text-sm text-muted-foreground break-words">Yes, within 30 days of purchase.</p>
          <button
            type="button"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            className="mt-2 rounded-md border border-border px-2.5 py-1.5 text-left text-xs transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none"
          >
            Updated Nov 12
          </button>
          <div className={`grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
            <ul className="overflow-hidden text-xs">
              {LOG.map(([d, n]) => (
                <li key={d} className="flex flex-wrap gap-x-3 pt-2">
                  <span className="tabular-nums text-muted-foreground">{d}</span>
                  <span className="break-words">{n}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

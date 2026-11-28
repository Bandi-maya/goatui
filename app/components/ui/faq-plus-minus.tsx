"use client";

import { useState } from "react";
import { MinusSignIcon, PlusSignIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

const QS = [
  ["Is there a free plan?", "Yes, with limits on projects."],
  ["Can I cancel?", "Any time, in settings."],
  ["Do you offer support?", "Yes, by email and chat."],
];

export default function FaqPlusMinus() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-xl px-3 py-6 @xl:px-6 @xl:py-10">
        <ul className="divide-y divide-border rounded-md border border-border bg-card">
          {QS.map(([q, a], i) => (
            <li key={q}>
              <button
                type="button"
                aria-expanded={open === i}
                onClick={() => setOpen(open === i ? null : i)}
                className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left text-sm"
              >
                <span className="min-w-0 break-words">{q}</span>
                <HugeiconsIcon icon={open === i ? MinusSignIcon : PlusSignIcon} size={16} className="shrink-0" />
              </button>
              <div className={`grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none ${open === i ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                <p className="overflow-hidden px-4 text-sm text-muted-foreground break-words"><span className="block pb-3">{a}</span></p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

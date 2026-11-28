"use client";

import * as React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { ChevronUpIcon, ChevronDownIcon } from "@hugeicons/core-free-icons";

export default function FaqMoveUpDown() {
  const [list, setList] = React.useState(["Is it free?", "Can I edit it?", "Is it responsive?"]);
  const move = (i: number, d: number) => {
    setList((l) => {
      const j = i + d;
      if (j < 0 || j >= l.length) return l;
      const c = [...l];
      [c[i], c[j]] = [c[j], c[i]];
      return c;
    });
  };
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <ol className="space-y-2">
          {list.map((q, i) => (
            <li key={q} className="flex items-center justify-between gap-2 rounded-md border border-border bg-card p-3">
              <span className="min-w-0 text-sm break-words">{q}</span>
              <span className="flex shrink-0 flex-col gap-0.5">
                <button type="button" aria-label={`Move ${q} up`} disabled={i === 0} onClick={() => move(i, -1)} className="grid size-5 place-items-center rounded-md border border-border transition-transform duration-150 active:scale-[0.9] disabled:opacity-30 motion-reduce:transition-none"><HugeiconsIcon icon={ChevronUpIcon} size={12} /></button>
                <button type="button" aria-label={`Move ${q} down`} disabled={i === list.length - 1} onClick={() => move(i, 1)} className="grid size-5 place-items-center rounded-md border border-border transition-transform duration-150 active:scale-[0.9] disabled:opacity-30 motion-reduce:transition-none"><HugeiconsIcon icon={ChevronDownIcon} size={12} /></button>
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

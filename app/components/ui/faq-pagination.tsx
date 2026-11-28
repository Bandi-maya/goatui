"use client";

import * as React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { ChevronLeftIcon, ChevronRightIcon } from "@hugeicons/core-free-icons";

const pages = [
  ["Is it free?", "Can I edit it?"],
  ["Does it need setup?", "Is dark mode there?"],
  ["Can I self-host?", "Who built it?"],
];

export default function FaqPagination() {
  const [p, setP] = React.useState(0);
  const btn = "grid size-6 place-items-center rounded-md border border-border transition-transform duration-150 active:scale-[0.9] disabled:opacity-40 motion-reduce:transition-none @xl:size-8";
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <ul key={p} className="space-y-2 animate-in fade-in duration-200 motion-reduce:animate-none">
          {pages[p].map((q) => <li key={q} className="rounded-md border border-border bg-card p-2 text-sm break-words @xl:p-3">{q}</li>)}
        </ul>
        <div className="mt-2 flex items-center gap-2">
          <button type="button" aria-label="Previous page" disabled={p === 0} onClick={() => setP(p - 1)} className={btn}><HugeiconsIcon icon={ChevronLeftIcon} size={14} /></button>
          <span role="status" className="text-xs text-muted-foreground whitespace-nowrap">Page {p + 1} of {pages.length}</span>
          <button type="button" aria-label="Next page" disabled={p === pages.length - 1} onClick={() => setP(p + 1)} className={btn}><HugeiconsIcon icon={ChevronRightIcon} size={14} /></button>
        </div>
      </div>
    </section>
  );
}

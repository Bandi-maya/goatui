"use client";

import * as React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { ChevronLeftIcon, ChevronRightIcon } from "@hugeicons/core-free-icons";

const qs = [
  ["We shipped twice as fast.", "Priya, Northwind"],
  ["Support answered in minutes.", "Tom, Acme"],
  ["The best tool we adopted.", "Ana, Globex"],
];

export default function TestimonialsLightboxQuote() {
  const ref = React.useRef<HTMLDialogElement>(null);
  const [i, setI] = React.useState(0);
  const btn = "grid size-8 place-items-center rounded-md border border-border transition-transform duration-150 active:scale-[0.9] motion-reduce:transition-none";
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <ul className="space-y-1">
          {qs.map((q, k) => (
            <li key={q[0]}>
              <button type="button" onClick={() => { setI(k); ref.current?.showModal(); }} className="w-full rounded-md border border-border bg-card p-2 text-left text-xs break-words transition-transform duration-150 active:scale-[0.98] motion-reduce:transition-none">&ldquo;{q[0]}&rdquo;</button>
            </li>
          ))}
        </ul>
        <dialog ref={ref} aria-label="Quote" className="m-auto w-[min(20rem,calc(100vw-2rem))] rounded-md border border-border bg-background p-4 text-foreground backdrop:bg-foreground/30">
          <blockquote key={i} className="text-base break-words animate-in fade-in duration-200 motion-reduce:animate-none">&ldquo;{qs[i][0]}&rdquo;</blockquote>
          <p className="mt-1 text-xs text-muted-foreground">{qs[i][1]}</p>
          <div className="mt-3 flex items-center gap-2">
            <button type="button" aria-label="Previous quote" onClick={() => setI((i + qs.length - 1) % qs.length)} className={btn}><HugeiconsIcon icon={ChevronLeftIcon} size={16} /></button>
            <button type="button" aria-label="Next quote" onClick={() => setI((i + 1) % qs.length)} className={btn}><HugeiconsIcon icon={ChevronRightIcon} size={16} /></button>
            <button type="button" onClick={() => ref.current?.close()} className="ml-auto min-h-8 whitespace-nowrap rounded-lg border border-border px-3 text-xs transition-transform duration-150 active:scale-[0.97] motion-reduce:transition-none">Close</button>
          </div>
        </dialog>
      </div>
    </section>
  );
}

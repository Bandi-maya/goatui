"use client";

import * as React from "react";

const qa = [["Is it free?", "Yes, free to copy."], ["Can I edit it?", "Yes, it is plain code."], ["Is it responsive?", "Yes, down to 360 pixels."]];

export default function FaqOutsideClickCloses() {
  const [open, setOpen] = React.useState<number | null>(null);
  const root = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => {
    const h = (e: PointerEvent) => {
      if (root.current && !root.current.contains(e.target as Node)) setOpen(null);
    };
    document.addEventListener("pointerdown", h);
    return () => document.removeEventListener("pointerdown", h);
  }, []);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div ref={root} className="space-y-2">
          {qa.map(([q, a], i) => (
            <div key={q} className="rounded-md border border-border bg-card p-3">
              <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)} className="text-left text-sm font-medium break-words">{q}</button>
              {open === i && <p className="mt-1 text-xs text-muted-foreground break-words animate-in fade-in duration-200 motion-reduce:animate-none">{a}</p>}
            </div>
          ))}
        </div>
        <p className="mt-3 text-xs text-muted-foreground break-words">Click outside the list to close.</p>
      </div>
    </section>
  );
}

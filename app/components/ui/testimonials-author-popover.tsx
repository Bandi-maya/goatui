"use client";

import * as React from "react";

export default function TestimonialsAuthorPopover() {
  const [open, setOpen] = React.useState(false);
  const ref = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => {
    if (!open) return;
    const down = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false); };
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", down);
    document.addEventListener("keydown", key);
    return () => { document.removeEventListener("mousedown", down); document.removeEventListener("keydown", key); };
  }, [open]);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <figure className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <blockquote className="text-sm break-words">&ldquo;It paid for itself in a month.&rdquo;</blockquote>
          <div ref={ref} className="mt-2">
            <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="min-h-8 rounded-lg text-xs font-medium underline underline-offset-2 transition-transform duration-150 active:scale-[0.97] motion-reduce:transition-none">Priya Rao</button>
            {open && (
              <div role="dialog" aria-label="About Priya Rao" className="mt-1 rounded-md border border-border bg-background p-2 text-xs shadow-sm animate-in fade-in zoom-in-95 duration-150 motion-reduce:animate-none">
                <p className="font-medium">Head of Ops</p>
                <p className="text-muted-foreground break-words">Northwind, 120 people</p>
              </div>
            )}
          </div>
        </figure>
      </div>
    </section>
  );
}

"use client";

import * as React from "react";

const items = ["Read the docs", "Chat with us", "Email support"];

export default function FaqHelpMenu() {
  const [open, setOpen] = React.useState(false);
  const [pick, setPick] = React.useState<string | null>(null);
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
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <p className="text-sm font-medium break-words">Still need help?</p>
          <div ref={ref} className="mt-2">
            <button type="button" aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen(!open)} className="min-h-8 whitespace-nowrap rounded-lg border border-border px-3 text-xs transition-transform duration-150 active:scale-[0.97] motion-reduce:transition-none">Get help</button>
            {open && (
              <ul role="menu" className="mt-1 rounded-md border border-border bg-background p-1 shadow-sm animate-in fade-in zoom-in-95 duration-150 motion-reduce:animate-none">
                {items.map((i) => (
                  <li key={i} role="none"><button type="button" role="menuitem" onClick={() => { setPick(i); setOpen(false); }} className="min-h-8 w-full rounded-md px-2 text-left text-xs transition-colors duration-150 hover:bg-muted motion-reduce:transition-none">{i}</button></li>
                ))}
              </ul>
            )}
          </div>
          {pick && <p role="status" className="mt-2 text-xs text-muted-foreground break-words">Chosen: {pick}</p>}
        </div>
      </div>
    </section>
  );
}

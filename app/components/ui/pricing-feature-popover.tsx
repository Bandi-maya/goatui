"use client";

import * as React from "react";

export default function PricingFeaturePopover() {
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
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <p className="text-sm font-medium">Pro</p>
          <p className="text-2xl font-semibold whitespace-nowrap">$19</p>
          <div ref={ref} className="relative mt-2">
            <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="min-h-8 whitespace-nowrap rounded-lg border border-border px-3 text-xs transition-transform duration-150 active:scale-[0.97] motion-reduce:transition-none">What is included</button>
            {open && (
              <ul role="dialog" aria-label="Included features" className="mt-2 w-full space-y-1 rounded-md border border-border bg-background p-2 text-xs shadow-sm animate-in fade-in zoom-in-95 duration-150 motion-reduce:animate-none">
                <li>Unlimited projects</li>
                <li>10 seats</li>
                <li>Chat support</li>
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

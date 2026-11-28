"use client";

import * as React from "react";

export default function CtaHoldToConfirm() {
  const [holding, setHolding] = React.useState(false);
  const [done, setDone] = React.useState(false);
  const t = React.useRef<number | undefined>(undefined);
  const start = () => {
    if (done) return;
    setHolding(true);
    t.current = window.setTimeout(() => { setDone(true); setHolding(false); }, 1000);
  };
  const stop = () => { window.clearTimeout(t.current); setHolding(false); };
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <p className="text-sm font-medium break-words">Delete workspace?</p>
          <p className="mt-1 text-xs text-muted-foreground break-words">Hold the button for one second.</p>
          <button type="button" aria-label="Hold to confirm" onPointerDown={start} onPointerUp={stop} onPointerLeave={stop} onPointerCancel={stop} onKeyDown={(e) => { if ((e.key === " " || e.key === "Enter") && !e.repeat) start(); }} onKeyUp={stop} className="relative mt-2 min-h-9 overflow-hidden whitespace-nowrap rounded-lg border border-border px-3 text-sm select-none touch-none transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none">
            <span aria-hidden className={`absolute inset-y-0 left-0 bg-primary/25 ease-linear motion-reduce:transition-none ${holding ? "w-full duration-1000" : done ? "w-full duration-0" : "w-0 duration-150"} transition-[width]`} />
            <span className="relative">{done ? "Deleted" : holding ? "Keep holding" : "Hold to delete"}</span>
          </button>
        </div>
      </div>
    </section>
  );
}

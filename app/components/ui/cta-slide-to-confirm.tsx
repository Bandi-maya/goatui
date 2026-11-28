"use client";

import * as React from "react";

export default function CtaSlideToConfirm() {
  const [v, setV] = React.useState(0);
  const [done, setDone] = React.useState(false);
  const end = () => { if (v >= 95) { setV(100); setDone(true); } else setV(0); };
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <label htmlFor="slide-confirm" className="block text-sm break-words">{done ? "Order placed" : "Slide to place order"}</label>
          <input id="slide-confirm" type="range" min={0} max={100} value={v} disabled={done} onChange={(e) => setV(Number(e.target.value))} onPointerUp={end} onKeyUp={end} className="mt-2 w-full accent-primary" />
          <p role="status" className="mt-1 text-xs text-muted-foreground break-words">{done ? "Confirmation sent." : "Drag all the way right."}</p>
        </div>
      </div>
    </section>
  );
}

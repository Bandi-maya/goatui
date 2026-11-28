"use client";

import * as React from "react";

export default function CtaLimitedSpots() {
  const [spots, setSpots] = React.useState(7);
  const [taken, setTaken] = React.useState(false);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <p className="text-sm font-medium break-words">Workshop seats</p>
          <p className="whitespace-nowrap text-2xl font-semibold tabular-nums">{spots} left</p>
          <button type="button" disabled={taken} onClick={() => { setSpots(spots - 1); setTaken(true); }} className="mt-2 min-h-9 whitespace-nowrap rounded-lg bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground transition-[opacity,transform] duration-150 active:scale-[0.97] disabled:opacity-60">{taken ? "Seat held" : "Hold a seat"}</button>
        </div>
      </div>
    </section>
  );
}

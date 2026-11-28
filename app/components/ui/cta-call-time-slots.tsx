"use client";

import * as React from "react";

const slots = ["9:00", "10:30", "13:00", "15:30"];

export default function CtaCallTimeSlots() {
  const [s, setS] = React.useState<string | null>(null);
  const [booked, setBooked] = React.useState(false);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <p className="text-sm break-words">Pick a call time</p>
          <div role="group" aria-label="Call time" className="mt-2 flex flex-wrap gap-2">
            {slots.map((t) => (
              <button key={t} type="button" aria-pressed={s === t} disabled={booked} onClick={() => setS(t)} className={`min-h-8 whitespace-nowrap rounded-lg border px-3 text-xs transition-[transform,background-color] duration-150 active:scale-[0.97] disabled:opacity-60 motion-reduce:transition-none ${s === t ? "border-transparent bg-primary text-primary-foreground" : "border-border"}`}>{t}</button>
            ))}
          </div>
          <button type="button" disabled={!s || booked} onClick={() => setBooked(true)} className="mt-3 min-h-8 whitespace-nowrap rounded-lg bg-primary px-3 text-sm text-primary-foreground transition-[opacity,transform] duration-150 active:scale-[0.97] disabled:opacity-40 disabled:active:scale-100 motion-reduce:transition-none">Book call</button>
          <p role="status" className="mt-1 text-xs text-muted-foreground break-words">{booked ? `Booked for ${s}.` : s ? `Selected ${s}.` : "No time selected."}</p>
        </div>
      </div>
    </section>
  );
}

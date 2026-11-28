"use client";

import { useState } from "react";

const KEYS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "C", "0", "<"];

export default function CtaAmountKeypad() {
  const [v, setV] = useState("");
  const press = (k: string) => {
    if (k === "C") setV("");
    else if (k === "<") setV(v.slice(0, -1));
    else if (v.length < 4) setV((v + k).replace(/^0+/, ""));
  };
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-sm px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4 @xl:p-5">
          <p className="text-sm font-medium">Donation amount</p>
          <p className="mt-1 text-2xl font-semibold tabular-nums" aria-live="polite">${v || "0"}</p>
          <div className="mt-2 grid w-fit grid-cols-3 gap-1.5">
            {KEYS.map((k) => (
              <button key={k} type="button" aria-label={k === "<" ? "Delete" : k === "C" ? "Clear" : k} onClick={() => press(k)} className="grid size-8 place-items-center rounded-md border border-border text-sm tabular-nums transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none">{k}</button>
            ))}
          </div>
          <button type="button" disabled={!v} className="mt-3 rounded-md bg-primary px-3 py-1.5 text-sm text-primary-foreground disabled:opacity-50 transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none">Donate</button>
        </div>
      </div>
    </section>
  );
}

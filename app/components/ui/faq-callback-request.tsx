"use client";

import { useState } from "react";

const SLOTS = ["Morning", "Afternoon", "Evening"];

export default function FaqCallbackRequest() {
  const [slot, setSlot] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-sm px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4 @xl:p-5">
          {done ? (
            <p className="text-sm" aria-live="polite">We will call you in the {slot?.toLowerCase()}.</p>
          ) : (
            <>
              <p className="text-sm font-medium">Still stuck? Request a call</p>
              <div className="mt-2 flex flex-wrap gap-2" role="radiogroup" aria-label="Time of day">
                {SLOTS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    role="radio"
                    aria-checked={slot === s}
                    onClick={() => setSlot(s)}
                    className={`rounded-md border px-3 py-1.5 text-left text-sm transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none ${slot === s ? "border-primary bg-primary text-primary-foreground" : "border-border"}`}
                  >
                    {s}
                  </button>
                ))}
              </div>
              <button
                type="button"
                disabled={!slot}
                onClick={() => setDone(true)}
                className="mt-3 rounded-md bg-primary px-3 py-1.5 text-left text-sm text-primary-foreground transition-[transform,opacity] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] disabled:opacity-50 motion-reduce:transition-none"
              >
                Request call
              </button>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

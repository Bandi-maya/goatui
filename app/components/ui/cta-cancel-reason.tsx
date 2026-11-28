"use client";

import { useState } from "react";

const REASONS = ["Too costly", "Missing features", "Not using it"];

export default function CtaCancelReason() {
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-sm px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4 @xl:p-5">
          {done ? (
            <p className="text-sm" aria-live="polite">Plan cancelled. Thanks for the feedback.</p>
          ) : !open ? (
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="rounded-md border border-border px-3 py-1.5 text-sm transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none"
            >
              Cancel plan
            </button>
          ) : (
            <div>
              <p className="text-sm font-medium">Why are you leaving?</p>
              <div className="mt-2 flex flex-wrap gap-2" role="radiogroup" aria-label="Reason">
                {REASONS.map((r) => (
                  <button
                    key={r}
                    type="button"
                    role="radio"
                    aria-checked={reason === r}
                    onClick={() => setReason(r)}
                    className={`rounded-md border px-3 py-1.5 text-left text-sm transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none ${reason === r ? "border-primary bg-primary text-primary-foreground" : "border-border"}`}
                  >
                    {r}
                  </button>
                ))}
              </div>
              <button
                type="button"
                disabled={!reason}
                onClick={() => setDone(true)}
                className="mt-3 rounded-md bg-primary px-3 py-1.5 text-sm text-primary-foreground transition-[transform,opacity] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] disabled:opacity-50 motion-reduce:transition-none"
              >
                Confirm cancel
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

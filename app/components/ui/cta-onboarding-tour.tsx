"use client";

import { useState } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

const STEPS = [
  ["Create a project", "Start from a template or blank."],
  ["Invite your team", "Add people by email."],
  ["Publish", "Ship it with one click."],
];

export default function CtaOnboardingTour() {
  const [i, setI] = useState(0);
  const [done, setDone] = useState(false);
  const btn = "flex size-6 items-center justify-center rounded-md border border-border transition-[transform,opacity] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] disabled:opacity-40 motion-reduce:transition-none @xl:size-8";
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-sm px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4 @xl:p-5">
          {done ? (
            <div aria-live="polite">
              <p className="text-sm">Tour finished.</p>
              <button type="button" onClick={() => { setDone(false); setI(0); }} className="mt-2 rounded-md border border-border px-3 py-1.5 text-xs transition-transform duration-200 active:scale-[0.97] motion-reduce:transition-none">Restart</button>
            </div>
          ) : (
            <>
              <p className="text-xs tabular-nums text-muted-foreground">Step {i + 1} of {STEPS.length}</p>
              <p className="mt-1 text-sm font-medium break-words">{STEPS[i][0]}</p>
              <p className="mt-0.5 text-sm text-muted-foreground break-words">{STEPS[i][1]}</p>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <button type="button" aria-label="Previous step" disabled={i === 0} onClick={() => setI(i - 1)} className={btn}>
                  <HugeiconsIcon icon={ChevronLeftIcon} size={14} />
                </button>
                {i < STEPS.length - 1 ? (
                  <button type="button" aria-label="Next step" onClick={() => setI(i + 1)} className={btn}>
                    <HugeiconsIcon icon={ChevronRightIcon} size={14} />
                  </button>
                ) : (
                  <button type="button" onClick={() => setDone(true)} className="rounded-md bg-primary px-3 py-1.5 text-sm text-primary-foreground transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none">Done</button>
                )}
                <button type="button" onClick={() => setDone(true)} className="text-xs underline underline-offset-2 active:opacity-70">Skip</button>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

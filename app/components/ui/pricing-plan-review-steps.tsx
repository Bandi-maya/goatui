"use client";

import { useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { ChevronLeftIcon } from "@hugeicons/core-free-icons";

const PLANS = [["Starter", 19], ["Team", 49]] as const;

export default function PricingPlanReviewSteps() {
  const [step, setStep] = useState(0);
  const [p, setP] = useState(0);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-sm px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4 @xl:p-5" aria-live="polite">
          <p className="text-xs text-muted-foreground">Step {step + 1} of 3</p>
          {step === 0 && (
            <>
              <p className="mt-1 text-sm font-medium">Choose a plan</p>
              <div className="mt-2 flex flex-wrap gap-1.5" role="radiogroup" aria-label="Plan">
                {PLANS.map(([k, v], i) => (
                  <button key={k} type="button" role="radio" aria-checked={p === i} onClick={() => setP(i)} className={`whitespace-nowrap rounded-md border px-2.5 py-1.5 text-left text-xs transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none ${p === i ? "border-primary bg-primary text-primary-foreground" : "border-border"}`}>{k} ${v}</button>
                ))}
              </div>
              <button type="button" onClick={() => setStep(1)} className="mt-3 rounded-md bg-primary px-3 py-1.5 text-sm text-primary-foreground transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none">Review</button>
            </>
          )}
          {step === 1 && (
            <>
              <p className="mt-1 text-sm font-medium">Review</p>
              <p className="mt-1 text-sm text-muted-foreground break-words">{PLANS[p][0]} plan, ${PLANS[p][1]} per month.</p>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <button type="button" aria-label="Back" onClick={() => setStep(0)} className="grid size-8 place-items-center rounded-md border border-border transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none"><HugeiconsIcon icon={ChevronLeftIcon} size={16} /></button>
                <button type="button" onClick={() => setStep(2)} className="rounded-md bg-primary px-3 py-1.5 text-sm text-primary-foreground transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none">Confirm</button>
              </div>
            </>
          )}
          {step === 2 && (
            <>
              <p className="mt-1 text-sm font-medium">You are on {PLANS[p][0]}</p>
              <button type="button" onClick={() => setStep(0)} className="mt-3 rounded-md border border-border px-3 py-1.5 text-sm transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none">Change plan</button>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

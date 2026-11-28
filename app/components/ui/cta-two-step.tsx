"use client";

import * as React from "react";

export default function CtaTwoStep() {
  const [step, setStep] = React.useState(0);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4">
          <p className="whitespace-nowrap text-xs text-muted-foreground">Step {step + 1} of 2</p>
          {step === 0 ? (
            <>
              <p className="mt-1 text-sm font-medium break-words">Create your workspace</p>
              <button type="button" onClick={() => setStep(1)} className="mt-3 min-h-9 whitespace-nowrap rounded-lg bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground transition-transform duration-150 active:scale-[0.97]">Continue</button>
            </>
          ) : (
            <>
              <p className="mt-1 text-sm font-medium break-words">Invite your team</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <button type="button" className="min-h-9 whitespace-nowrap rounded-lg bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground transition-transform duration-150 active:scale-[0.97]">Send invites</button>
                <button type="button" onClick={() => setStep(0)} className="min-h-9 whitespace-nowrap rounded-lg border border-border px-3 py-1.5 text-sm transition-transform duration-150 active:scale-[0.97]">Back</button>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

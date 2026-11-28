"use client";

import * as React from "react";

export default function CtaDismissCard() {
  const [step, setStep] = React.useState<"ask" | "yes" | "no">("ask");
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-sm px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4 @xl:p-5">
          {step === "ask" ? (
            <>
              <p className="text-sm font-medium">Enjoying GOAT UI?</p>
              <p className="mt-0.5 text-sm text-muted-foreground">A star on GitHub helps others find it.</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <button type="button" onClick={() => setStep("yes")} className="min-h-10 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-[transform,opacity] duration-150 hover:opacity-90 active:scale-[0.96]">Star on GitHub</button>
                <button type="button" onClick={() => setStep("no")} className="min-h-10 rounded-lg px-4 text-sm text-muted-foreground transition-[transform,background-color] duration-150 hover:bg-secondary active:scale-[0.96]">Not now</button>
              </div>
            </>
          ) : (
            <p role="status" className="text-sm">{step === "yes" ? "Thank you. That means a lot." : "No problem. We will not ask again today."}</p>
          )}
        </div>
      </div>
    </section>
  );
}

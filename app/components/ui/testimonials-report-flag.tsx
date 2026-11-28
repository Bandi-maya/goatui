"use client";

import * as React from "react";

export default function TestimonialsReportFlag() {
  const [step, setStep] = React.useState<0 | 1 | 2>(0);
  const b = "min-h-8 whitespace-nowrap rounded-lg border border-border px-3 text-xs transition-transform duration-150 active:scale-[0.97] motion-reduce:transition-none";
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <figure className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <blockquote className="text-sm break-words">&ldquo;Best tool we adopted this year.&rdquo;</blockquote>
          <figcaption className="mt-1 text-xs text-muted-foreground">Mia, Support</figcaption>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            {step === 0 && <button type="button" onClick={() => setStep(1)} className={b}>Report</button>}
            {step === 1 && (
              <>
                <span className="text-xs break-words">Report this quote?</span>
                <button type="button" onClick={() => setStep(2)} className={b}>Yes</button>
                <button type="button" onClick={() => setStep(0)} className={b}>No</button>
              </>
            )}
            {step === 2 && <span role="status" className="text-xs text-muted-foreground break-words">Reported. Thank you.</span>}
          </div>
        </figure>
      </div>
    </section>
  );
}

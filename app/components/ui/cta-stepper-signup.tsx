"use client";

import * as React from "react";

export default function CtaStepperSignup() {
  const [step, setStep] = React.useState(0);
  const [email, setEmail] = React.useState("");
  const [name, setName] = React.useState("");
  const ok = step === 0 ? /\S+@\S+\.\S+/.test(email) : name.trim().length > 1;
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-sm px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4 @xl:p-5">
          <p className="text-xs text-muted-foreground">Step {Math.min(step + 1, 2)} of 2</p>
          {step < 2 ? (
            <form className="mt-2" onSubmit={(e) => { e.preventDefault(); if (ok) setStep(step + 1); }}>
              <label className="block text-sm font-medium">
                {step === 0 ? "Your email" : "Your name"}
                <input key={step} autoFocus value={step === 0 ? email : name} onChange={(e) => (step === 0 ? setEmail(e.target.value) : setName(e.target.value))}
                  type={step === 0 ? "email" : "text"} className="mt-1.5 min-h-10 w-full rounded-lg border border-border bg-background px-3 text-sm" />
              </label>
              <div className="mt-3 flex flex-wrap gap-2">
                {step > 0 && <button type="button" onClick={() => setStep(0)} className="min-h-10 rounded-lg border border-border px-4 text-sm transition-transform duration-150 active:scale-[0.97]">Back</button>}
                <button type="submit" disabled={!ok} className="min-h-10 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-[transform,opacity] duration-150 active:scale-[0.97] disabled:opacity-50">{step === 0 ? "Continue" : "Finish"}</button>
              </div>
            </form>
          ) : (
            <p role="status" className="mt-2 text-sm break-words">Welcome, {name}. Check {email} to confirm.</p>
          )}
        </div>
      </div>
    </section>
  );
}

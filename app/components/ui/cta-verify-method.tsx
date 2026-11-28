"use client";

import { useState } from "react";

const M = [["Text message", "We will text a code to your phone."], ["Email", "We will email a code to your inbox."], ["Authenticator app", "Open your app and enter the 6 digit code."]] as const;

export default function CtaVerifyMethod() {
  const [i, setI] = useState(0);
  const [sent, setSent] = useState(false);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-sm px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4 @xl:p-5">
          <p className="text-sm font-medium">How should we verify you?</p>
          <div className="mt-2 flex flex-wrap gap-1.5" role="radiogroup" aria-label="Verification method">
            {M.map(([k], n) => (
              <button key={k} type="button" role="radio" aria-checked={i === n} onClick={() => { setI(n); setSent(false); }} className={`rounded-md border px-2.5 py-1.5 text-left text-xs transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none ${i === n ? "border-primary bg-primary text-primary-foreground" : "border-border"}`}>{k}</button>
            ))}
          </div>
          <p className="mt-3 text-sm text-muted-foreground break-words" aria-live="polite">{sent ? "Code sent. Check your device." : M[i][1]}</p>
          <button type="button" disabled={sent} onClick={() => setSent(true)} className="mt-3 rounded-md bg-primary px-3 py-1.5 text-sm text-primary-foreground disabled:opacity-50 transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none">Send code</button>
        </div>
      </div>
    </section>
  );
}

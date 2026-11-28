"use client";

import * as React from "react";

function score(v: string) {
  let s = 0;
  if (v.length >= 8) s++;
  if (/[A-Z]/.test(v) && /[a-z]/.test(v)) s++;
  if (/\d/.test(v)) s++;
  if (/[^A-Za-z0-9]/.test(v)) s++;
  return s;
}
const label = ["Too short", "Weak", "Fair", "Good", "Strong"];

export default function CtaPasswordStrength() {
  const [v, setV] = React.useState("");
  const s = v ? score(v) : 0;
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <label htmlFor="cps" className="block text-sm font-medium break-words">Choose a password</label>
          <input id="cps" type="password" value={v} onChange={(e) => setV(e.target.value)} placeholder="Password" className="mt-2 block w-full rounded-md border border-border bg-background px-2 py-1.5 text-sm outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none" />
          <div className="mt-2 grid grid-cols-4 gap-1" aria-hidden>
            {[1, 2, 3, 4].map((n) => (<span key={n} className={`h-1.5 rounded-sm transition-colors duration-200 motion-reduce:transition-none ${n <= s ? "bg-primary" : "bg-muted"}`} />))}
          </div>
          <p aria-live="polite" className="mt-1 text-xs text-muted-foreground break-words">{v ? label[s] : "Use 8 or more characters."}</p>
        </div>
      </div>
    </section>
  );
}

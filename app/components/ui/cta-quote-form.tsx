"use client";

import * as React from "react";

export default function CtaQuoteForm() {
  const [size, setSize] = React.useState("Small");
  const [sent, setSent] = React.useState(false);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-sm px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4 @xl:p-5">
          <p className="text-sm font-medium">Get a quote</p>
          {sent ? (
            <p role="status" className="mt-2 text-sm break-words">Request received. We reply within a day.</p>
          ) : (
            <form className="mt-3" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
              <label className="block text-xs text-muted-foreground" htmlFor="qs">Team size</label>
              <select id="qs" value={size} onChange={(e) => setSize(e.target.value)} className="mt-1 min-h-10 w-full rounded-lg border border-border bg-background px-2 text-sm">
                {["Small", "Medium", "Large"].map((s) => <option key={s}>{s}</option>)}
              </select>
              <button type="submit" className="mt-3 min-h-10 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-transform duration-150 active:scale-[0.97]">Request quote</button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

"use client";

import * as React from "react";

export default function CtaGiftCode() {
  const [v, setV] = React.useState("");
  const [done, setDone] = React.useState(false);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <form onSubmit={(e) => { e.preventDefault(); if (v.trim()) setDone(true); }} className="rounded-md border border-border bg-card p-4">
          <label htmlFor="gift-code" className="text-sm font-medium break-words">Have a gift code?</label>
          <input id="gift-code" value={v} onChange={(e) => { setV(e.target.value); setDone(false); }} placeholder="Enter code" className="mt-2 block min-h-9 w-full rounded-lg border border-border bg-background px-3 py-1.5 text-sm" />
          <button type="submit" className="mt-2 min-h-9 rounded-lg bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground transition-transform duration-150 active:scale-[0.97]">Redeem</button>
          {done && <p role="status" className="mt-2 text-xs text-muted-foreground break-words">Code applied to your next invoice.</p>}
        </form>
      </div>
    </section>
  );
}

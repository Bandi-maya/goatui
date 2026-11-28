"use client";

import * as React from "react";

export default function CtaPhoneInput() {
  const [v, setV] = React.useState("");
  const [sent, setSent] = React.useState(false);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <form onSubmit={(e) => { e.preventDefault(); if (v.replace(/\D/g, "").length >= 7) setSent(true); }} className="rounded-md border border-border bg-card p-4">
          <label htmlFor="cta-phone" className="text-sm font-medium break-words">Get the app link by text</label>
          <input id="cta-phone" type="tel" inputMode="tel" value={v} onChange={(e) => { setV(e.target.value); setSent(false); }} placeholder="Phone" className="mt-2 block min-h-9 w-full rounded-lg border border-border bg-background px-3 py-1.5 text-sm" />
          <button type="submit" className="mt-2 min-h-9 whitespace-nowrap rounded-lg bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground transition-transform duration-150 active:scale-[0.97]">Send link</button>
          {sent && <p role="status" className="mt-2 text-xs text-muted-foreground break-words">Link sent. Check your messages.</p>}
        </form>
      </div>
    </section>
  );
}

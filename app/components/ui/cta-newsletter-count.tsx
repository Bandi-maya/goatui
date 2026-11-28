"use client";

import * as React from "react";

export default function CtaNewsletterCount() {
  const [e, setE] = React.useState("");
  const [ok, setOk] = React.useState(false);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <form onSubmit={(ev) => { ev.preventDefault(); if (e.includes("@")) setOk(true); }} className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <label htmlFor="nl-count" className="text-sm font-medium break-words">Join 12,000 readers</label>
          <input id="nl-count" type="email" value={e} onChange={(ev) => { setE(ev.target.value); setOk(false); }} placeholder="Email" className="mt-2 block min-h-9 w-full rounded-lg border border-border bg-background px-3 py-1.5 text-sm" />
          <button type="submit" className="mt-2 min-h-9 whitespace-nowrap rounded-lg bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground transition-transform duration-150 active:scale-[0.97]">Subscribe</button>
          {ok && <p role="status" className="mt-2 text-xs text-muted-foreground break-words">You are on the list.</p>}
        </form>
      </div>
    </section>
  );
}

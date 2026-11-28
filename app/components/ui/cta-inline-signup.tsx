"use client";

import * as React from "react";

export default function CtaInlineSignup() {
  const [v, setV] = React.useState("");
  const [ok, setOk] = React.useState(false);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <p className="text-sm font-medium">Get release notes</p>
        {ok ? (
          <p role="status" className="mt-2 text-sm text-muted-foreground">Subscribed. See you next week.</p>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); setOk(true); }} className="mt-2 flex items-center gap-1.5 rounded-md border border-input bg-card p-1 focus-within:ring-2 focus-within:ring-ring">
            <label htmlFor="inl" className="sr-only">Email</label>
            <input id="inl" type="email" required value={v} onChange={(e) => setV(e.target.value)} placeholder="Email" className="min-h-10 w-0 min-w-0 flex-1 bg-transparent px-3 text-base outline-none placeholder:text-muted-foreground @xl:text-sm" />
            <button type="submit" className="min-h-10 shrink-0 rounded-lg bg-primary px-3.5 text-sm font-medium text-primary-foreground transition-[transform,opacity] duration-150 hover:opacity-90 active:scale-[0.96]">Join</button>
          </form>
        )}
      </div>
    </section>
  );
}

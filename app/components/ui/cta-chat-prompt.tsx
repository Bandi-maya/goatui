"use client";

import * as React from "react";

export default function CtaChatPrompt() {
  const [v, setV] = React.useState("");
  const [sent, setSent] = React.useState(false);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <form onSubmit={(e) => { e.preventDefault(); if (v.trim()) setSent(true); }} className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <p className="text-sm font-medium break-words">Ask us anything</p>
          <label htmlFor="chat-p" className="sr-only">Message</label>
          <input id="chat-p" value={v} onChange={(e) => { setV(e.target.value); setSent(false); }} placeholder="Message" className="mt-2 block min-h-9 w-full rounded-lg border border-border bg-background px-3 py-1.5 text-sm" />
          <button type="submit" className="mt-2 min-h-9 whitespace-nowrap rounded-lg bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground transition-transform duration-150 active:scale-[0.97]">Send</button>
          {sent && <p role="status" className="mt-2 text-xs text-muted-foreground break-words">Sent. We will reply soon.</p>}
        </form>
      </div>
    </section>
  );
}

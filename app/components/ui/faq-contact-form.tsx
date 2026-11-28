"use client";

import * as React from "react";

export default function FaqContactForm() {
  const [sent, setSent] = React.useState(false);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <h2 className="break-words text-balance text-xl font-semibold tracking-tight @sm:text-2xl @xl:text-3xl">Ask us anything</h2>
        {sent ? (
          <p role="status" className="mt-4 rounded-md border border-border bg-card p-4 text-sm">Got it. We will reply by email.</p>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="mt-4 space-y-3">
            <label htmlFor="faq-msg" className="sr-only">Your question</label>
            <textarea id="faq-msg" required rows={3} placeholder="Your question" className="w-full resize-none rounded-md border border-input bg-card p-3 text-base outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring @xl:text-sm" />
            <button type="submit" className="min-h-11 rounded-xl bg-primary px-5 text-sm font-medium text-primary-foreground transition-[transform,opacity] duration-150 hover:opacity-90 active:scale-[0.97]">Send question</button>
          </form>
        )}
      </div>
    </section>
  );
}

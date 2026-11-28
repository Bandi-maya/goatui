"use client";

import * as React from "react";

const FAQS = [
  ["How do I reset my password?", "Use the reset link on the sign-in page. It arrives within a minute."],
  ["Can I change my email?", "Yes, in account settings. We send a confirmation to the new address."],
];

export default function FaqFeedback() {
  const [vote, setVote] = React.useState<Record<string, "up" | "down">>({});
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-xl px-3 py-6 @xl:px-6 @xl:py-10">
        <h2 className="break-words text-balance text-xl font-semibold tracking-tight @sm:text-2xl @xl:text-3xl">Account help</h2>
        <ul className="mt-4 space-y-3 @xl:mt-6">
          {FAQS.map(([q, a]) => (
            <li key={q} className="rounded-md border border-border bg-card p-4">
              <h3 className="text-sm font-medium @xl:text-base">{q}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{a}</p>
              <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                {vote[q] ? (
                  <span role="status">Thanks for the feedback.</span>
                ) : (
                  <>
                    <span>Was this helpful?</span>
                    {(["up", "down"] as const).map((v) => (
                      <button key={v} type="button" onClick={() => setVote((s) => ({ ...s, [q]: v }))} className="min-h-9 rounded-lg border border-border px-3 text-foreground transition-[transform,background-color] duration-150 hover:bg-secondary active:scale-[0.95]">{v === "up" ? "Yes" : "No"}</button>
                    ))}
                  </>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

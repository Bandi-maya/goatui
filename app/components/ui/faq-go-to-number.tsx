"use client";

import * as React from "react";

const qa = [["Is it free?", "Yes, free to copy."], ["Can I edit it?", "Yes, it is plain code."], ["Is it responsive?", "Yes, down to 360 pixels."], ["Does it need a library?", "No, only React."]];

export default function FaqGoToNumber() {
  const [v, setV] = React.useState("");
  const n = Number(v);
  const hit = Number.isInteger(n) && n >= 1 && n <= qa.length ? qa[n - 1] : null;
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <label htmlFor="fgn" className="block text-sm font-medium break-words">Question number</label>
        <input id="fgn" inputMode="numeric" value={v} onChange={(e) => setV(e.target.value.replace(/\D/g, "").slice(0, 2))} placeholder="1 to 4" className="mt-2 block w-full rounded-md border border-border bg-background px-2 py-1.5 text-sm tabular-nums outline-none focus-visible:ring-2 focus-visible:ring-ring" />
        <div aria-live="polite" className="mt-3 min-h-16">
          {hit ? (
            <div key={v} className="rounded-md border border-border bg-card p-3 animate-in fade-in duration-200 motion-reduce:animate-none">
              <p className="text-sm font-medium break-words">{hit[0]}</p>
              <p className="mt-1 text-xs text-muted-foreground break-words">{hit[1]}</p>
            </div>
          ) : (
            <p className="text-xs text-muted-foreground break-words">{v ? "No question with that number." : "Type a number."}</p>
          )}
        </div>
      </div>
    </section>
  );
}

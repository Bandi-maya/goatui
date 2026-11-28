"use client";

import * as React from "react";

const answers: Record<string, string> = {
  "v1": "Install with the copy command.",
  "v2": "Import the file directly. No command needed.",
  "v3": "Use the CLI or import the file.",
};

export default function FaqVersionSelect() {
  const [v, setV] = React.useState("v2");
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <p className="text-sm font-medium break-words">How do I install it?</p>
          <label htmlFor="faq-ver" className="mt-2 block text-xs text-muted-foreground">Version</label>
          <select id="faq-ver" value={v} onChange={(e) => setV(e.target.value)} className="mt-1 rounded-lg border border-border bg-background px-2 py-1 text-xs">
            {Object.keys(answers).map((k) => <option key={k} value={k}>{k}</option>)}
          </select>
          <p key={v} role="status" className="mt-2 text-sm text-muted-foreground break-words animate-in fade-in duration-200 motion-reduce:animate-none">{answers[v]}</p>
        </div>
      </div>
    </section>
  );
}

"use client";

import * as React from "react";

const targets = ["Copy link", "Email", "Slack", "Post"];

export default function CtaShareRow() {
  const [last, setLast] = React.useState("");
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4">
          <p className="text-sm font-medium">Know someone who needs this?</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {targets.map((t) => (
              <button key={t} type="button" onClick={() => setLast(t)} className="min-h-9 rounded-lg border border-border px-3 py-1.5 text-xs transition-[background-color,transform] duration-150 hover:bg-secondary active:scale-[0.96]">{t}</button>
            ))}
          </div>
          <p role="status" className="mt-2 min-h-4 text-xs text-muted-foreground">{last ? `${last} chosen.` : ""}</p>
        </div>
      </div>
    </section>
  );
}

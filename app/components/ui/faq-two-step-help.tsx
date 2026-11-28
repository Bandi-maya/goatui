"use client";

import * as React from "react";

export default function FaqTwoStepHelp() {
  const [a, setA] = React.useState<string | null>(null);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <p className="text-sm font-medium break-words">What do you need help with?</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {["Billing", "Setup"].map((t) => (
              <button key={t} type="button" aria-pressed={a === t} onClick={() => setA(t)} className={`min-h-9 whitespace-nowrap rounded-lg border px-3 py-1.5 text-sm transition-[background-color,color,transform] duration-150 active:scale-[0.97] ${a === t ? "border-transparent bg-primary text-primary-foreground" : "border-border"}`}>{t}</button>
            ))}
          </div>
          {a && <p role="status" className="mt-2 text-xs text-muted-foreground break-words">{a === "Billing" ? "Open Settings, then Billing." : "Follow the three step setup guide."}</p>}
        </div>
      </div>
    </section>
  );
}

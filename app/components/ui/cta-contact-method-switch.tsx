"use client";

import * as React from "react";

export default function CtaContactMethodSwitch() {
  const [m, setM] = React.useState<"email" | "phone">("email");
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <div role="radiogroup" aria-label="Contact method" className="flex flex-wrap gap-2">
            {(["email", "phone"] as const).map((k) => (
              <button key={k} type="button" role="radio" aria-checked={m === k} onClick={() => setM(k)} className={`min-h-8 whitespace-nowrap rounded-lg border px-3 text-sm capitalize transition-[background-color,color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none ${m === k ? "border-transparent bg-primary text-primary-foreground" : "border-border"}`}>{k}</button>
            ))}
          </div>
          <label htmlFor="ccms" className="mt-3 block text-xs text-muted-foreground break-words">{m === "email" ? "Where should we write?" : "Where should we call?"}</label>
          <input id="ccms" key={m} type={m === "email" ? "email" : "tel"} placeholder={m === "email" ? "you@site.com" : "555 0100"} className="mt-1 block w-full rounded-md border border-border bg-background px-2 py-1.5 text-sm outline-none animate-in fade-in duration-200 focus-visible:ring-2 focus-visible:ring-ring motion-reduce:animate-none" />
        </div>
      </div>
    </section>
  );
}

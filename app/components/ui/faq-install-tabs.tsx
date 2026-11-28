"use client";

import { useState } from "react";

const C = { npm: "npm install goatui", yarn: "yarn add goatui", pnpm: "pnpm add goatui" } as const;

export default function FaqInstallTabs() {
  const [m, setM] = useState<keyof typeof C>("npm");
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <p className="text-sm font-medium break-words">How do I install it?</p>
        <div className="mt-2 flex flex-wrap gap-1.5" role="radiogroup" aria-label="Package manager">
          {(Object.keys(C) as (keyof typeof C)[]).map((k) => (
            <button key={k} type="button" role="radio" aria-checked={m === k} onClick={() => setM(k)} className={`rounded-md border px-2.5 py-1.5 text-left text-xs transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none ${m === k ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card"}`}>{k}</button>
          ))}
        </div>
        <pre className="mt-3 whitespace-pre-wrap break-all rounded-md border border-border bg-muted p-3 font-mono text-xs" aria-live="polite">{C[m]}</pre>
      </div>
    </section>
  );
}

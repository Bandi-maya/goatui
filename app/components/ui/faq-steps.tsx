"use client";

import * as React from "react";

const Q = [
  { q: "What are you trying to do?", o: ["Copy a component", "Change the theme", "Report a bug"] },
];
const A: Record<string, string> = {
  "Copy a component": "Open it, choose TSX or JSX, then press Copy code.",
  "Change the theme": "Edit the colour variables once. Every component follows.",
  "Report a bug": "Send us the component name and your screen width.",
};

export default function FaqSteps() {
  const [pick, setPick] = React.useState<string | null>(null);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <h2 className="break-words text-balance text-xl font-semibold tracking-tight @sm:text-2xl @xl:text-3xl">{Q[0].q}</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {Q[0].o.map((o) => (
            <button key={o} type="button" aria-pressed={pick === o} onClick={() => setPick(o)} className={`min-h-11 rounded-xl border px-4 text-sm font-medium transition-[background-color,border-color,transform] duration-150 active:scale-[0.97] ${pick === o ? "border-primary bg-secondary" : "border-border bg-card"}`}>{o}</button>
          ))}
        </div>
        <p key={pick ?? "none"} role="status" className="mt-4 min-h-12 text-sm leading-relaxed text-muted-foreground [animation:gu-up_200ms_cubic-bezier(0.23,1,0.32,1)] motion-reduce:animate-none">{pick ? A[pick] : "Pick one to see the answer."}</p>
      </div>
      <style>{`@keyframes gu-up{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}`}</style>
    </section>
  );
}

"use client";

import * as React from "react";

const DATA: Record<string, [string, string][]> = {
  All: [],
  Billing: [["Do you offer refunds?", "Yes, within 14 days."], ["Can I get an invoice?", "Yes, from settings."]],
  Technical: [["Which React versions work?", "React 18 and 19."], ["Is TypeScript required?", "No. JSX versions are provided."]],
};
DATA.All = [...DATA.Billing, ...DATA.Technical];

export default function FaqPills() {
  const [k, setK] = React.useState("All");
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-xl px-3 py-6 @xl:px-6 @xl:py-10">
        <div role="tablist" aria-label="Category" className="flex flex-wrap gap-2">
          {Object.keys(DATA).map((c) => (
            <button key={c} role="tab" aria-selected={k === c} type="button" onClick={() => setK(c)} className={`min-h-10 rounded-full border px-4 text-sm font-medium transition-[background-color,color,transform] duration-150 active:scale-[0.96] ${k === c ? "border-foreground bg-foreground text-background" : "border-border bg-card text-muted-foreground"}`}>{c}</button>
          ))}
        </div>
        <dl key={k} className="mt-4 space-y-4 [animation:gu-p_200ms_cubic-bezier(0.23,1,0.32,1)] motion-reduce:animate-none">
          {DATA[k].map(([q, a]) => (
            <div key={q}><dt className="text-sm font-medium">{q}</dt><dd className="mt-0.5 text-sm text-muted-foreground">{a}</dd></div>
          ))}
        </dl>
      </div>
      <style>{`@keyframes gu-p{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}`}</style>
    </section>
  );
}

"use client";

import * as React from "react";

const ch = [["Email", "Within 1 day."], ["Chat", "Within 5 minutes."], ["Phone", "Right away, weekdays."]];

export default function FaqResponseTimes() {
  const [i, setI] = React.useState(0);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <p className="text-sm font-medium break-words">How fast do you reply?</p>
          <div role="tablist" aria-label="Channel" className="mt-2 flex flex-wrap gap-2">
            {ch.map(([n], j) => (
              <button key={n} type="button" role="tab" aria-selected={i === j} onClick={() => setI(j)} className={`min-h-8 whitespace-nowrap rounded-lg border px-3 text-xs transition-[background-color,color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none ${i === j ? "border-transparent bg-primary text-primary-foreground" : "border-border"}`}>{n}</button>
            ))}
          </div>
          <p role="tabpanel" key={i} className="mt-2 text-xs text-muted-foreground break-words animate-in fade-in duration-200 motion-reduce:animate-none">{ch[i][1]}</p>
        </div>
      </div>
    </section>
  );
}

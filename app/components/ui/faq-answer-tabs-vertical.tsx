"use client";

import * as React from "react";

const qa = [["Setup", "Copy a section, paste it, done."], ["Theme", "Colors come from your CSS variables."], ["Support", "Open an issue and we reply."]];

export default function FaqAnswerTabsVertical() {
  const [i, setI] = React.useState(0);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="flex flex-col gap-2 @xl:flex-row">
          <div role="tablist" aria-orientation="vertical" className="flex flex-col gap-1 @xl:w-32 @xl:shrink-0">
            {qa.map(([q], k) => (
              <button key={q} type="button" role="tab" aria-selected={i === k} onClick={() => setI(k)} className={`min-h-9 rounded-lg px-3 py-1.5 text-left text-sm transition-[background-color,transform] duration-150 active:scale-[0.98] ${i === k ? "bg-secondary font-medium" : "text-muted-foreground"}`}>{q}</button>
            ))}
          </div>
          <p role="tabpanel" className="rounded-md border border-border bg-card p-3 text-sm break-words @xl:grow">{qa[i][1]}</p>
        </div>
      </div>
    </section>
  );
}

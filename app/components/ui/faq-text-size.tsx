"use client";

import * as React from "react";

const qa = [["Is it free?", "Yes, free to copy."], ["Can I edit it?", "Yes, it is plain code."]];

export default function FaqTextSize() {
  const [big, setBig] = React.useState(false);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div role="radiogroup" aria-label="Text size" className="flex flex-wrap gap-2">
          {[["Small", false], ["Large", true]].map(([l, v]) => (
            <button key={String(l)} type="button" role="radio" aria-checked={big === v} onClick={() => setBig(v as boolean)} className={`min-h-8 whitespace-nowrap rounded-lg border px-3 text-sm transition-[background-color,color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none ${big === v ? "border-transparent bg-primary text-primary-foreground" : "border-border"}`}>{l as string}</button>
          ))}
        </div>
        <div className="mt-3 space-y-2">
          {qa.map(([q, a]) => (
            <div key={q} className="rounded-md border border-border bg-card p-3">
              <p className={`font-medium break-words transition-[font-size] duration-150 motion-reduce:transition-none ${big ? "text-lg" : "text-sm"}`}>{q}</p>
              <p className={`mt-1 text-muted-foreground break-words transition-[font-size] duration-150 motion-reduce:transition-none ${big ? "text-base" : "text-xs"}`}>{a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

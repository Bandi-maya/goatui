"use client";

import * as React from "react";

const zones = [["London", "9 to 5"], ["New York", "9 to 5"], ["Mumbai", "9 to 5"]];

export default function FaqSupportHours() {
  const [z, setZ] = React.useState(0);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <p className="text-sm font-medium break-words">When can I reach support?</p>
          <div role="radiogroup" aria-label="Region" className="mt-2 flex flex-wrap gap-2">
            {zones.map(([n], i) => (
              <button key={n} type="button" role="radio" aria-checked={z === i} onClick={() => setZ(i)} className={`min-h-8 whitespace-nowrap rounded-lg border px-3 text-xs transition-[background-color,color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none ${z === i ? "border-transparent bg-primary text-primary-foreground" : "border-border"}`}>{n}</button>
            ))}
          </div>
          <p role="status" className="mt-2 text-xs text-muted-foreground break-words">Weekdays, {zones[z][1]} local time, {zones[z][0]}.</p>
        </div>
      </div>
    </section>
  );
}

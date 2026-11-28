"use client";

import * as React from "react";

const qa = ["Can I edit it?", "Is it free?", "Is it responsive?", "Does it support dark mode?"];

export default function FaqSortToggle() {
  const [az, setAz] = React.useState(false);
  const list = az ? [...qa].sort((a, b) => a.localeCompare(b)) : qa;
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <button type="button" aria-pressed={az} onClick={() => setAz((v) => !v)} className={`min-h-8 whitespace-nowrap rounded-lg border px-3 text-sm transition-[background-color,color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none ${az ? "border-transparent bg-primary text-primary-foreground" : "border-border"}`}>Sort A to Z</button>
        <ol className="mt-3 space-y-2">
          {list.map((x) => (
            <li key={x} className="rounded-md border border-border bg-card p-3 text-sm break-words">{x}</li>
          ))}
        </ol>
      </div>
    </section>
  );
}

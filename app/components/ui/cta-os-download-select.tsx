"use client";

import * as React from "react";

const os = ["Mac", "Windows", "Linux"];

export default function CtaOsDownloadSelect() {
  const [o, setO] = React.useState("Mac");
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <div role="radiogroup" aria-label="System" className="flex flex-wrap gap-2">
            {os.map((x) => (
              <button key={x} type="button" role="radio" aria-checked={o === x} onClick={() => setO(x)} className={`min-h-8 whitespace-nowrap rounded-lg border px-3 text-xs transition-[transform,background-color] duration-150 active:scale-[0.97] motion-reduce:transition-none ${o === x ? "border-transparent bg-primary text-primary-foreground" : "border-border"}`}>{x}</button>
            ))}
          </div>
          <button type="button" key={o} className="mt-3 min-h-8 max-w-full break-words rounded-lg bg-primary px-3 text-sm text-primary-foreground transition-transform duration-150 active:scale-[0.97] motion-reduce:transition-none">Get for {o}</button>
        </div>
      </div>
    </section>
  );
}

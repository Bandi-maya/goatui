"use client";

import * as React from "react";

export default function FaqContactReveal() {
  const [show, setShow] = React.useState(false);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <p className="text-sm font-medium break-words">Need a person?</p>
          <button type="button" aria-expanded={show} onClick={() => setShow(!show)} className="mt-2 min-h-9 whitespace-nowrap rounded-lg border border-border px-3 py-1.5 text-xs transition-transform duration-150 active:scale-[0.97]">{show ? "Hide email" : "Show email"}</button>
          {show && <p className="mt-2 text-sm break-all animate-in fade-in duration-200 motion-reduce:animate-none">help@example.com</p>}
        </div>
      </div>
    </section>
  );
}

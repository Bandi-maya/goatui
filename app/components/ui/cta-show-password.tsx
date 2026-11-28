"use client";

import * as React from "react";

export default function CtaShowPassword() {
  const [show, setShow] = React.useState(false);
  const [v, setV] = React.useState("");
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <label htmlFor="pw-show" className="block text-xs text-muted-foreground">Password</label>
          <input id="pw-show" type={show ? "text" : "password"} value={v} onChange={(e) => setV(e.target.value)} className="mt-1 w-full min-w-0 rounded-lg border border-border bg-background px-2 py-1.5 text-xs" />
          <button type="button" aria-pressed={show} onClick={() => setShow(!show)} className="mt-2 min-h-8 whitespace-nowrap rounded-lg border border-border px-3 text-xs transition-transform duration-150 active:scale-[0.97] motion-reduce:transition-none">{show ? "Hide" : "Show"}</button>
        </div>
      </div>
    </section>
  );
}

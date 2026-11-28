"use client";

import * as React from "react";

export default function CtaEmailDomainSuggest() {
  const [v, setV] = React.useState("");
  const at = v.indexOf("@");
  const typed = at >= 0 ? v.slice(at + 1) : "";
  const hint = at > 0 && typed.length > 0 && !typed.includes(".") && "gmail.com".startsWith(typed) ? "gmail.com" : null;
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <label htmlFor="dom-email" className="block text-xs text-muted-foreground">Email</label>
          <input id="dom-email" type="email" value={v} onChange={(e) => setV(e.target.value)} placeholder="you@work.com" className="mt-1 w-full min-w-0 rounded-lg border border-border bg-background px-2 py-1.5 text-xs" />
          <div className="mt-2 min-h-8">
            {hint && (
              <button type="button" onClick={() => setV(v.slice(0, at + 1) + hint)} className="min-h-8 max-w-full break-words rounded-lg border border-border px-3 text-xs transition-transform duration-150 active:scale-[0.97] motion-reduce:transition-none">Use {v.slice(0, at + 1)}{hint}</button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

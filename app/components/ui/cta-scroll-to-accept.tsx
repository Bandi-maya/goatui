"use client";

import * as React from "react";

export default function CtaScrollToAccept() {
  const [done, setDone] = React.useState(false);
  const [ok, setOk] = React.useState(false);
  const onScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const t = e.currentTarget;
    if (t.scrollTop + t.clientHeight >= t.scrollHeight - 4) setDone(true);
  };
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <div tabIndex={0} role="region" aria-label="Terms" onScroll={onScroll} className="h-20 overflow-y-auto rounded-md border border-border p-2 text-xs text-muted-foreground break-words">
            <p>You may use the components in any project.</p>
            <p className="mt-2">You may not resell them as a library.</p>
            <p className="mt-2">We give no warranty of any kind.</p>
            <p className="mt-2">Keep this notice in shared copies.</p>
            <p className="mt-2">That is all. Thank you for reading.</p>
          </div>
          <button type="button" disabled={!done || ok} onClick={() => setOk(true)} className="mt-2 min-h-8 whitespace-nowrap rounded-lg bg-primary px-3 text-sm text-primary-foreground transition-[opacity,transform] duration-150 active:scale-[0.97] disabled:opacity-40 disabled:active:scale-100 motion-reduce:transition-none">{ok ? "Accepted" : "Accept"}</button>
          <p role="status" className="mt-1 text-xs text-muted-foreground break-words">{ok ? "Thanks." : done ? "You can accept now." : "Scroll to the end."}</p>
        </div>
      </div>
    </section>
  );
}

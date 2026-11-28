"use client";

import * as React from "react";

export default function CtaConsentBanner() {
  const [state, setState] = React.useState<"ask" | "manage" | "done">("ask");
  const [stats, setStats] = React.useState(true);
  const [done, setDone] = React.useState("");
  const b = "min-h-8 whitespace-nowrap rounded-lg border border-border px-3 text-xs transition-transform duration-150 active:scale-[0.97] motion-reduce:transition-none";
  const finish = (m: string) => { setDone(m); setState("done"); };
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        {state === "done" ? (
          <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
            <p role="status" className="text-xs text-muted-foreground break-words">{done}</p>
            <button type="button" onClick={() => setState("ask")} className={`mt-2 ${b}`}>Change</button>
          </div>
        ) : (
          <div role="region" aria-label="Cookies" className="rounded-md border border-border bg-card p-3 animate-in fade-in duration-200 motion-reduce:animate-none @xl:p-4">
            <p className="text-sm break-words">We use cookies to improve the site.</p>
            {state === "manage" && (
              <button type="button" role="switch" aria-checked={stats} onClick={() => setStats(!stats)} className="mt-2 flex min-h-8 items-center gap-2 text-left text-xs">
                <span aria-hidden className={`relative h-5 w-9 shrink-0 rounded-full border transition-colors duration-150 motion-reduce:transition-none ${stats ? "border-transparent bg-primary" : "border-border bg-muted"}`}>
                  <span className={`absolute top-0.5 left-0.5 size-3.5 rounded-full bg-background shadow-sm transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none ${stats ? "translate-x-4" : ""}`} />
                </span>
                <span>Statistics</span>
              </button>
            )}
            <div className="mt-2 flex flex-wrap gap-2">
              {state === "ask" ? (
                <>
                  <button type="button" onClick={() => finish("All cookies accepted.")} className={`${b} border-transparent bg-primary text-primary-foreground`}>Accept</button>
                  <button type="button" onClick={() => finish("Only essential cookies.")} className={b}>Reject</button>
                  <button type="button" onClick={() => setState("manage")} className={b}>Manage</button>
                </>
              ) : (
                <button type="button" onClick={() => finish(stats ? "Statistics cookies on." : "Only essential cookies.")} className={`${b} border-transparent bg-primary text-primary-foreground`}>Save choices</button>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

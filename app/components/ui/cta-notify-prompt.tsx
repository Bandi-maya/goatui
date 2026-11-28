"use client";

import { useState } from "react";

export default function CtaNotifyPrompt() {
  const [s, setS] = useState<"ask" | "on" | "later">("ask");
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-sm px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4 @xl:p-5">
          {s === "ask" ? (
            <>
              <p className="text-sm font-medium">Turn on notifications?</p>
              <p className="mt-0.5 text-xs text-muted-foreground">Get an alert when a build finishes.</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <button type="button" onClick={() => setS("on")} className="rounded-md bg-primary px-3 py-1.5 text-sm text-primary-foreground transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none">Turn on</button>
                <button type="button" onClick={() => setS("later")} className="rounded-md border border-border px-3 py-1.5 text-sm transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none">Not now</button>
              </div>
            </>
          ) : (
            <div aria-live="polite">
              <p className="text-sm">{s === "on" ? "Notifications are on." : "We will ask again later."}</p>
              <button type="button" onClick={() => setS("ask")} className="mt-2 rounded-md border border-border px-3 py-1.5 text-xs transition-transform duration-200 active:scale-[0.97] motion-reduce:transition-none">Reset</button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

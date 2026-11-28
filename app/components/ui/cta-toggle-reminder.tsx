"use client";

import * as React from "react";

export default function CtaToggleReminder() {
  const [on, setOn] = React.useState(false);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="flex items-center justify-between gap-3 rounded-md border border-border bg-card p-3 @xl:p-4">
          <div className="min-w-0">
            <p className="text-sm font-medium break-words">Launch reminder</p>
            <p className="text-xs text-muted-foreground break-words">{on ? "We will email you." : "Get notified at launch."}</p>
          </div>
          <button type="button" role="switch" aria-checked={on} aria-label="Launch reminder" onClick={() => setOn(!on)} className={`relative h-6 w-10 shrink-0 rounded-full transition-colors duration-200 motion-reduce:transition-none ${on ? "bg-primary" : "bg-border"}`}>
            <span className={`absolute left-0.5 top-0.5 size-5 rounded-full bg-background transition-transform duration-200 motion-reduce:transition-none ${on ? "translate-x-4" : ""}`} />
          </button>
        </div>
      </div>
    </section>
  );
}

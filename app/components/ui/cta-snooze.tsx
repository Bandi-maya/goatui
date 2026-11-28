"use client";

import * as React from "react";

export default function CtaSnooze() {
  const [snoozed, setSnoozed] = React.useState(false);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          {snoozed ? (
            <>
              <p role="status" className="text-sm break-words">We will remind you tomorrow.</p>
              <button type="button" onClick={() => setSnoozed(false)} className="mt-2 min-h-9 whitespace-nowrap rounded-lg border border-border px-3 py-1.5 text-xs transition-transform duration-150 active:scale-[0.97]">Undo</button>
            </>
          ) : (
            <>
              <p className="text-sm font-medium break-words">Finish setting up your profile</p>
              <div className="mt-2 flex flex-wrap gap-2">
                <button type="button" className="min-h-9 whitespace-nowrap rounded-lg bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-transform duration-150 active:scale-[0.97]">Finish now</button>
                <button type="button" onClick={() => setSnoozed(true)} className="min-h-9 whitespace-nowrap rounded-lg border border-border px-3 py-1.5 text-xs transition-transform duration-150 active:scale-[0.97]">Remind me</button>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";

export default function CtaSkipForNow() {
  const [skipped, setSkipped] = useState(false);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-sm px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4 @xl:p-5">
          <p className="text-sm font-medium">Invite your team</p>
          {skipped ? (
            <div className="mt-2" aria-live="polite">
              <p className="text-sm text-muted-foreground">Skipped. You can invite people later in Settings.</p>
              <button type="button" onClick={() => setSkipped(false)} className="mt-3 rounded-md border border-border px-3 py-1.5 text-sm transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none">Invite now</button>
            </div>
          ) : (
            <>
              <p className="mt-1 text-sm text-muted-foreground">Projects are better with teammates.</p>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <button type="button" className="rounded-md bg-primary px-3 py-1.5 text-sm text-primary-foreground transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none">Invite</button>
                <button type="button" onClick={() => setSkipped(true)} className="rounded-md px-3 py-1.5 text-sm text-muted-foreground transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none">Skip for now</button>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

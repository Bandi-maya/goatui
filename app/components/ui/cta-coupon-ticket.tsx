"use client";

import { useState } from "react";

export default function CtaCouponTicket() {
  const [got, setGot] = useState(false);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-sm px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="overflow-hidden rounded-md border border-border bg-card">
          <div className="p-4 @xl:p-5">
            <p className="text-xs text-muted-foreground">Welcome offer</p>
            <p className="mt-0.5 text-lg font-semibold">$10 off</p>
          </div>
          <div className="relative border-t border-dashed border-border" aria-hidden="true">
            <span className="absolute -top-2 -left-2 size-4 rounded-full border border-border bg-background" />
            <span className="absolute -top-2 -right-2 size-4 rounded-full border border-border bg-background" />
          </div>
          <div className="p-4 @xl:p-5" aria-live="polite">
            {got ? <p className="text-sm">Claimed. It applies at checkout.</p> : (
              <button type="button" onClick={() => setGot(true)} className="rounded-md bg-primary px-3 py-1.5 text-sm text-primary-foreground transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none">Claim</button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

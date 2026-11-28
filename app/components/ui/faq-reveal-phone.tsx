"use client";

import { useState } from "react";

export default function FaqRevealPhone() {
  const [shown, setShown] = useState(false);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4">
          <p className="text-sm font-medium break-words">Can I talk to a person?</p>
          <p className="mt-1 text-sm text-muted-foreground break-words">Yes. Call us on weekdays.</p>
          <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2">
            {shown ? (
              <a href="tel:+15550142" className="whitespace-nowrap text-sm font-medium tabular-nums underline underline-offset-2" aria-live="polite">+1 555 0142</a>
            ) : (
              <button type="button" onClick={() => setShown(true)} className="rounded-md border border-border px-3 py-1.5 text-xs transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none">Show phone number</button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

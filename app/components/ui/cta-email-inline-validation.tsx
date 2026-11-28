"use client";

import * as React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Tick02Icon } from "@hugeicons/core-free-icons";

export default function CtaEmailInlineValidation() {
  const [v, setV] = React.useState("");
  const [touched, setTouched] = React.useState(false);
  const ok = /^\S+@\S+\.\S+$/.test(v);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <label htmlFor="cta-em" className="text-sm font-medium break-words">Your email</label>
          <input id="cta-em" type="email" value={v} onChange={(e) => setV(e.target.value)} onBlur={() => setTouched(true)} aria-invalid={touched && !ok} placeholder="you@site.com" className="mt-2 block w-full rounded-md border border-border bg-background px-2 py-1.5 text-sm outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-ring aria-[invalid=true]:border-destructive motion-reduce:transition-none" />
          <p aria-live="polite" className="mt-1 flex items-center gap-1 text-xs text-muted-foreground break-words">
            {ok ? (<><HugeiconsIcon icon={Tick02Icon} size={14} />Looks good.</>) : touched ? "Enter a full email address." : "We never share it."}
          </p>
        </div>
      </div>
    </section>
  );
}

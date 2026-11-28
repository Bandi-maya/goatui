"use client";

import * as React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Tick02Icon } from "@hugeicons/core-free-icons";

const q = "Saved us a week.";

export default function TestimonialsCopyQuote() {
  const [done, setDone] = React.useState(false);
  const copy = () => {
    void navigator.clipboard?.writeText(q).catch(() => {});
    setDone(true);
    window.setTimeout(() => setDone(false), 1600);
  };
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <figure className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <blockquote className="text-sm break-words">{q}</blockquote>
          <figcaption className="mt-1 text-xs text-muted-foreground break-words">Asha</figcaption>
          <button type="button" onClick={copy} className="mt-2 inline-flex min-h-8 items-center gap-1 whitespace-nowrap rounded-lg border border-border px-3 text-xs transition-transform duration-150 active:scale-[0.97] motion-reduce:transition-none">
            {done && <HugeiconsIcon icon={Tick02Icon} size={12} />}{done ? "Copied" : "Copy quote"}
          </button>
        </figure>
      </div>
    </section>
  );
}

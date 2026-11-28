"use client";

import * as React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { HelpCircleIcon } from "@hugeicons/core-free-icons";

export default function CtaFieldHelpTooltip() {
  const [open, setOpen] = React.useState(false);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <div className="flex items-center gap-1">
            <label htmlFor="tip-co" className="text-xs text-muted-foreground">Company ID</label>
            <button type="button" aria-label="What is this?" aria-expanded={open} aria-controls="tip-co-help" onClick={() => setOpen(!open)} onBlur={() => setOpen(false)} className="grid size-6 place-items-center rounded-md text-muted-foreground transition-transform duration-150 active:scale-[0.9] motion-reduce:transition-none"><HugeiconsIcon icon={HelpCircleIcon} size={14} /></button>
          </div>
          {open && <p id="tip-co-help" role="tooltip" className="mt-1 rounded-md bg-foreground px-2 py-1 text-xs text-background break-words animate-in fade-in zoom-in-95 duration-150 motion-reduce:animate-none">Find it on any invoice, top right.</p>}
          <input id="tip-co" className="mt-1 w-full min-w-0 rounded-lg border border-border bg-background px-2 py-1.5 text-xs" />
        </div>
      </div>
    </section>
  );
}

"use client";

import * as React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Cancel01Icon } from "@hugeicons/core-free-icons";

export default function CtaAnnouncement() {
  const [shown, setShown] = React.useState(true);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-3xl px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="grid transition-[grid-template-rows,opacity] duration-200 motion-reduce:transition-none" style={{ gridTemplateRows: shown ? "1fr" : "0fr", opacity: shown ? 1 : 0, transitionTimingFunction: "cubic-bezier(0.23,1,0.32,1)" }}>
          <div className="overflow-hidden">
            <div className="flex items-start gap-2 rounded-md bg-secondary p-3 @xl:items-center @xl:gap-4 @xl:p-4">
              <p className="min-w-0 flex-1 text-sm"><span className="font-medium">New:</span> 24 pricing, FAQ and CTA sections just landed. <a href="#" className="font-medium underline underline-offset-2">See what changed</a></p>
              <button type="button" aria-label="Dismiss announcement" onClick={() => setShown(false)} className="grid size-10 shrink-0 place-items-center rounded-lg transition-[transform,background-color] duration-150 hover:bg-muted active:scale-[0.95]">
                <HugeiconsIcon icon={Cancel01Icon} size={16} />
              </button>
            </div>
          </div>
        </div>
        {!shown && <button type="button" onClick={() => setShown(true)} className="min-h-11 rounded-xl border border-border px-4 text-sm font-medium active:scale-[0.97]">Show announcement</button>}
      </div>
    </section>
  );
}

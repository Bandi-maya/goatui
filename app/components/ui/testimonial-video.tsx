"use client";

import * as React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { PlayIcon, PauseIcon } from "@hugeicons/core-free-icons";

export default function TestimonialVideo() {
  const [on, setOn] = React.useState(false);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-xl px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="overflow-hidden rounded-md border border-border bg-card">
          <div className="relative grid aspect-video place-items-center bg-secondary">
            <button type="button" aria-label={on ? "Pause video" : "Play video"} onClick={() => setOn(!on)} className="grid size-14 place-items-center rounded-full bg-foreground text-background transition-transform duration-150 active:scale-[0.95]">
              <HugeiconsIcon icon={on ? PauseIcon : PlayIcon} size={22} />
            </button>
            <div className="absolute inset-x-3 bottom-3 h-1 overflow-hidden rounded-full bg-border">
              <div className="h-full rounded-full bg-foreground" style={{ width: on ? "100%" : "0%", transition: on ? "width 12s linear" : "width 200ms cubic-bezier(0.23,1,0.32,1)" }} />
            </div>
          </div>
          <div className="p-4 @xl:p-5">
            <p className="text-sm leading-relaxed @xl:text-base">&ldquo;We rebuilt our pricing page in a day.&rdquo;</p>
            <p className="mt-2 text-xs text-muted-foreground">Priya Raman, Northwind</p>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import * as React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { PlayIcon, PauseIcon } from "@hugeicons/core-free-icons";

export default function TestimonialsVoiceNote() {
  const [on, setOn] = React.useState(false);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <div className="flex items-center gap-2">
            <button type="button" aria-label={on ? "Pause" : "Play"} aria-pressed={on} onClick={() => setOn(!on)} className="grid size-8 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground transition-transform duration-150 active:scale-[0.95]">
              <HugeiconsIcon icon={on ? PauseIcon : PlayIcon} size={14} />
            </button>
            <div className="h-1.5 min-w-0 grow rounded-full bg-border"><div className={`h-full rounded-full bg-primary transition-[width] ease-linear motion-reduce:transition-none ${on ? "w-full duration-[6000ms]" : "w-1/4 duration-150"}`} /></div>
          </div>
          <p className="mt-2 text-sm break-words">Listen to Kofi explain how his team launched.</p>
        </div>
      </div>
    </section>
  );
}

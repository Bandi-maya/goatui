"use client";

import { useEffect, useState } from "react";
import { PauseIcon, PlayIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

const LEN = 30;

export default function TestimonialsVideoCard() {
  const [playing, setPlaying] = useState(false);
  const [t, setT] = useState(0);
  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => {
      setT((v) => {
        if (v >= LEN) {
          setPlaying(false);
          return 0;
        }
        return v + 1;
      });
    }, 250);
    return () => clearInterval(id);
  }, [playing]);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-sm px-3 py-6 @xl:px-6 @xl:py-10">
        <figure className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label={playing ? "Pause" : "Play"}
              onClick={() => setPlaying(!playing)}
              className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none @xl:size-10"
            >
              <HugeiconsIcon icon={playing ? PauseIcon : PlayIcon} size={16} />
            </button>
            <div className="min-w-0 flex-1">
              <div className="h-1 rounded-full bg-muted" aria-hidden>
                <div className="h-full rounded-full bg-primary transition-[width] duration-200 ease-linear motion-reduce:transition-none" style={{ width: `${(t / LEN) * 100}%` }} />
              </div>
              <p className="mt-1 text-xs tabular-nums text-muted-foreground">0:{String(Math.floor(t / 4)).padStart(2, "0")} / 0:08</p>
            </div>
          </div>
          <figcaption className="mt-2 text-sm break-words">Lena, Acme: &ldquo;Live in an afternoon.&rdquo;</figcaption>
        </figure>
      </div>
    </section>
  );
}

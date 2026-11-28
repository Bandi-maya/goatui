"use client";

import * as React from "react";

export default function TestimonialPost() {
  const [liked, setLiked] = React.useState(false);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <article className="rounded-md border border-border bg-card p-4 @xl:p-5">
          <header className="flex items-center gap-3">
            <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-full bg-secondary text-sm font-semibold">AT</span>
            <div className="min-w-0">
              <p className="break-words text-sm font-medium">Aiko Tanaka</p>
              <p className="break-words text-xs text-muted-foreground">@aiko · Design engineer</p>
            </div>
          </header>
          <p className="mt-3 text-sm leading-relaxed @xl:text-base">Replaced our hand-rolled pricing table with one paste. Dark mode, mobile, all done. Wild.</p>
          <footer className="mt-3 flex flex-wrap items-center justify-between gap-1 text-xs text-muted-foreground">
            <span>9:41 AM · Nov 28</span>
            <button type="button" aria-pressed={liked} onClick={() => setLiked(!liked)} className="min-h-10 rounded-lg px-3 text-foreground transition-[transform,background-color] duration-150 hover:bg-secondary active:scale-[0.95]">
              {liked ? "Liked" : "Like"} · <span className="tabular-nums">{liked ? 129 : 128}</span>
            </button>
          </footer>
        </article>
      </div>
    </section>
  );
}

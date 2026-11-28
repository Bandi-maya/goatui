"use client";

import * as React from "react";

const Q = [
  ["Shipped our pricing page in an afternoon.", "Priya R."],
  ["The code reads like we wrote it.", "Marcus W."],
  ["Mobile and dark mode, handled.", "Aiko T."],
];

export default function TestimonialsRotator() {
  const [i, setI] = React.useState(0);
  const [paused, setPaused] = React.useState(false);
  React.useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setI((v) => (v + 1) % Q.length), 2500);
    return () => clearInterval(t);
  }, [paused]);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-xl px-3 py-8 text-center @xl:px-6 @xl:py-12">
        <figure key={i} className="[animation:gu-r_300ms_cubic-bezier(0.23,1,0.32,1)] motion-reduce:animate-none">
          <blockquote className="break-words text-balance text-lg font-medium leading-snug tracking-tight @xl:text-2xl">&ldquo;{Q[i][0]}&rdquo;</blockquote>
          <figcaption className="mt-3 text-sm text-muted-foreground">{Q[i][1]}</figcaption>
        </figure>
        <button type="button" aria-pressed={paused} onClick={() => setPaused(!paused)} className="mt-5 min-h-10 rounded-lg border border-border px-4 text-sm transition-[transform,background-color] duration-150 hover:bg-secondary active:scale-[0.97]">{paused ? "Resume" : "Pause"}</button>
      </div>
      <style>{`@keyframes gu-r{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}`}</style>
    </section>
  );
}

"use client";

import * as React from "react";

const items = [
  { src: "GitHub", who: "Ravi", q: "Best starred repo this year." },
  { src: "Forum", who: "Elena", q: "Answers came within the hour." },
  { src: "GitHub", who: "Tom", q: "Clean code, easy to read." },
];

export default function TestimonialsSources() {
  const [src, setSrc] = React.useState("All");
  const list = items.filter((i) => src === "All" || i.src === src);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-xl px-3 py-6 @xl:px-6 @xl:py-10">
        <div role="tablist" aria-label="Source" className="flex flex-wrap gap-1.5">
          {["All", "GitHub", "Forum"].map((s) => (
            <button key={s} role="tab" aria-selected={src === s} onClick={() => setSrc(s)}
              className={`min-h-8 rounded-full border px-3 py-1 text-xs transition-[background-color,color,transform] duration-150 active:scale-[0.96] ${src === s ? "border-transparent bg-primary text-primary-foreground" : "border-border text-muted-foreground"}`}>{s}</button>
          ))}
        </div>
        <ul className="mt-3 space-y-2">
          {list.map((i) => (
            <li key={i.who} className="rounded-md border border-border bg-card p-3">
              <p className="text-sm break-words">{i.q}</p>
              <p className="mt-1 text-xs text-muted-foreground">{i.who} on {i.src}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

"use client";

import * as React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { StarIcon } from "@hugeicons/core-free-icons";

export default function TestimonialsCountRating() {
  const [n, setN] = React.useState(0);
  React.useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { const t = setTimeout(() => setN(4.9), 0); return () => clearTimeout(t); }
    let f = 0; const id = setInterval(() => { f += 1; setN(Math.min(4.9, f * 0.35)); if (f * 0.35 >= 4.9) clearInterval(id); }, 40);
    return () => clearInterval(id);
  }, []);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 rounded-md border border-border bg-card p-4">
          <span className="whitespace-nowrap text-3xl font-semibold tabular-nums">{n.toFixed(1)}</span>
          <span className="flex gap-0.5 text-primary">{[0, 1, 2, 3, 4].map((i) => <HugeiconsIcon key={i} icon={StarIcon} size={14} />)}</span>
          <span className="text-xs text-muted-foreground break-words">from 2,400 reviews</span>
        </div>
      </div>
    </section>
  );
}

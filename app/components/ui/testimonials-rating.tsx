"use client";

import { HugeiconsIcon } from "@hugeicons/react";
import { StarIcon } from "@hugeicons/core-free-icons";

const REVIEWS = [
  { r: 5, q: "Dropped it into a live project and it matched our theme on the first try.", n: "Priya R." },
  { r: 5, q: "Clear code, sensible defaults, no surprises.", n: "Marcus W." },
  { r: 4, q: "Wish there were more chart variants. Everything else is great.", n: "Aiko T." },
];

function Stars({ n }: { n: number }) {
  return (
    <span role="img" aria-label={`${n} out of 5 stars`} className="flex gap-0.5">
      {[0, 1, 2, 3, 4].map((i) => (
        <HugeiconsIcon key={i} icon={StarIcon} size={16} className={i < n ? "fill-current text-foreground" : "text-border"} />
      ))}
    </span>
  );
}

export default function TestimonialsRating() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-3xl px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="flex flex-col gap-1 @xl:flex-row @xl:items-end @xl:justify-between @xl:gap-6">
          <h2 className="break-words text-balance text-xl font-semibold tracking-tight @sm:text-2xl @xl:text-3xl">Rated by people who ship</h2>
          <p className="flex items-center gap-2 text-sm text-muted-foreground"><span className="text-2xl font-semibold tabular-nums text-foreground">4.8</span> from 1,240 reviews</p>
        </div>
        <ul className="mt-4 divide-y divide-border border-y border-border @xl:mt-6">
          {REVIEWS.map((v) => (
            <li key={v.n} className="py-4 @xl:py-5">
              <Stars n={v.r} />
              <p className="mt-2 text-sm leading-relaxed @xl:text-base">{v.q}</p>
              <p className="mt-1.5 text-xs text-muted-foreground">{v.n}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

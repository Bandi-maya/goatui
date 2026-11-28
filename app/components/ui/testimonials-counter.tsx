"use client";

import * as React from "react";

const stats = [
  { to: 4800, label: "Developers" },
  { to: 120, label: "Components" },
  { to: 98, label: "Would recommend", suffix: "%" },
];

export default function TestimonialsCounter() {
  const [v, setV] = React.useState(stats.map(() => 0));
  const ref = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      if (reduce) return setV(stats.map((s) => s.to));
      const t0 = performance.now();
      const tick = (t: number) => {
        const p = Math.min((t - t0) / 1200, 1);
        const k = 1 - Math.pow(1 - p, 3);
        setV(stats.map((s) => Math.round(s.to * k)));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <section className="@container w-full text-foreground">
      <div ref={ref} className="mx-auto max-w-3xl px-3 py-6 @xl:px-6 @xl:py-10">
        <dl className="grid grid-cols-1 gap-3 @xl:grid-cols-3">
          {stats.map((s, i) => (
            <div key={s.label} className="rounded-md border border-border bg-card p-4 text-center">
              <dd className="text-2xl font-semibold tabular-nums">{v[i].toLocaleString("en-US")}{s.suffix}</dd>
              <dt className="mt-1 text-xs text-muted-foreground">{s.label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

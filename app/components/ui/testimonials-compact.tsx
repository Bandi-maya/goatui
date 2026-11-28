"use client";

const ITEMS = [
  ["Fast to adopt.", "Lena"],
  ["Looks like our own code.", "Omar"],
  ["Mobile just works.", "Jun"],
  ["Great defaults.", "Ana"],
];

export default function TestimonialsCompact() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-xl px-3 py-6 @xl:px-6 @xl:py-10">
        <ul className="divide-y divide-border rounded-md border border-border bg-card">
          {ITEMS.map(([q, n]) => (
            <li key={n} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5 px-4 py-3">
              <p className="min-w-0 text-sm">&ldquo;{q}&rdquo;</p>
              <p className="text-xs text-muted-foreground">{n}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

"use client";

const FAQS = [
  ["Pick a component", "Browse by category or search by name."],
  ["Copy the code", "One click. TSX or JSX, your choice."],
  ["Paste and adjust", "It reads from your theme variables, so it already matches."],
  ["Ship it", "No package to keep updated."],
];

export default function FaqNumbered() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-2xl px-3 py-6 @xl:px-6 @xl:py-10">
        <h2 className="break-words text-balance text-xl font-semibold tracking-tight @sm:text-2xl @xl:text-3xl">How it works</h2>
        <ol className="mt-4 space-y-4 @xl:mt-6 @xl:space-y-6">
          {FAQS.map(([t, d], i) => (
            <li key={t} className="flex gap-3 @xl:gap-4">
              <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-full bg-secondary text-sm font-semibold tabular-nums">{i + 1}</span>
              <div className="min-w-0 pt-0.5">
                <h3 className="text-sm font-medium @xl:text-base">{t}</h3>
                <p className="mt-0.5 text-sm leading-relaxed text-muted-foreground @xl:text-base">{d}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

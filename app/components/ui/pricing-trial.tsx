"use client";

const STEPS = [
  ["Today", "Start the trial. No card needed."],
  ["Day 12", "We email you a reminder."],
  ["Day 14", "Pick a plan or drop to Free."],
];

export default function PricingTrial() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <h2 className="break-words text-balance text-xl font-semibold tracking-tight @sm:text-2xl @xl:text-3xl">14 days free</h2>
        <ol className="mt-4 @xl:mt-6">
          {STEPS.map(([t, d], i) => (
            <li key={t} className="relative flex gap-3 pb-5 last:pb-0">
              {i < STEPS.length - 1 && <span aria-hidden className="absolute left-[7px] top-4 h-full w-px bg-border" />}
              <span aria-hidden className={`relative mt-1 size-4 shrink-0 rounded-full border-2 ${i === 0 ? "border-primary bg-primary" : "border-border bg-card"}`} />
              <div className="min-w-0">
                <p className="text-sm font-medium">{t}</p>
                <p className="text-sm text-muted-foreground">{d}</p>
              </div>
            </li>
          ))}
        </ol>
        <button type="button" className="mt-5 min-h-11 rounded-xl bg-primary px-6 text-sm font-medium text-primary-foreground transition-[transform,opacity] duration-150 hover:opacity-90 active:scale-[0.97]">Start free trial</button>
      </div>
    </section>
  );
}

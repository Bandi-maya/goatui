"use client";

const STATS = [
  ["557", "components"],
  ["0", "dependencies to install"],
  ["360px", "and up, tested"],
];

export default function CtaStats() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-4xl px-3 py-8 @xl:px-6 @xl:py-14">
        <div className="grid grid-cols-1 divide-y divide-border @sm:grid-cols-3 @sm:divide-x @sm:divide-y-0 border-y border-border">
          {STATS.map(([v, l]) => (
            <div key={l} className="px-2 py-4 text-center @xl:px-4 @xl:py-6">
              <div className="text-xl font-semibold tabular-nums tracking-tight @xl:text-4xl">{v}</div>
              <div className="mt-0.5 text-xs leading-tight text-muted-foreground @xl:text-sm">{l}</div>
            </div>
          ))}
        </div>
        <div className="mt-6 flex flex-col items-start gap-3 @xl:mt-8 @xl:flex-row @xl:items-center @xl:justify-between">
          <p className="max-w-sm text-balance text-lg font-medium @xl:text-2xl">Start with one component. Keep the rest for later.</p>
          <button type="button" className="min-h-11 max-w-full break-words rounded-xl bg-primary px-6 text-sm font-medium text-primary-foreground transition-[transform,opacity] duration-150 hover:opacity-90 active:scale-[0.97]">
            Browse components
          </button>
        </div>
      </div>
    </section>
  );
}

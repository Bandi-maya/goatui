const steps = [
  { when: "Today", what: "Start free, no card" },
  { when: "Day 14", what: "Trial ends, pick a plan" },
  { when: "Day 15", what: "First invoice is issued" },
];

export default function PricingPlanTimeline() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <h2 className="text-base font-semibold">How the trial works</h2>
        <ol className="mt-4 space-y-4 border-l border-border pl-4">
          {steps.map((s) => (
            <li key={s.when} className="relative">
              <span aria-hidden className="absolute -left-[21px] top-1.5 size-2.5 rounded-full bg-primary" />
              <p className="text-xs font-medium text-muted-foreground">{s.when}</p>
              <p className="text-sm break-words">{s.what}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

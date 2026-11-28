const steps = [["Today", "Start free, no card"], ["Day 5", "We send a reminder"], ["Day 7", "Trial ends, pick a plan"]];

export default function PricingTrialTimeline() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <ol className="rounded-md border border-border bg-card p-4">
          {steps.map(([d, t], i) => (
            <li key={d} className="flex gap-3">
              <span className="flex flex-col items-center">
                <span className="mt-1.5 size-2 shrink-0 rounded-full bg-primary" />
                {i < steps.length - 1 && <span className="w-px grow bg-border" />}
              </span>
              <span className={i < steps.length - 1 ? "pb-3" : ""}>
                <span className="block whitespace-nowrap text-sm font-medium">{d}</span>
                <span className="block text-xs text-muted-foreground break-words">{t}</span>
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

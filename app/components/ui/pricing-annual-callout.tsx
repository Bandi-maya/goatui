export default function PricingAnnualCallout() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4 @xl:p-5">
          <span className="inline-block rounded-full bg-secondary px-2.5 py-0.5 text-[11px] font-medium">Best value</span>
          <p className="mt-2 text-sm font-medium">Annual plan</p>
          <p className="mt-1 flex flex-wrap items-baseline gap-x-2 text-2xl font-semibold tabular-nums">$120<span className="text-xs font-normal text-muted-foreground">per year</span><span className="text-xs font-normal text-muted-foreground line-through">$180</span></p>
          <p className="mt-1 text-xs text-muted-foreground break-words">That is $10 a month, billed once.</p>
          <button type="button" className="mt-3 min-h-10 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-[transform,opacity] duration-150 hover:opacity-90 active:scale-[0.97]">Choose annual</button>
        </div>
      </div>
    </section>
  );
}

export default function PricingPromoRibbon() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <p className="inline-block whitespace-nowrap rounded-lg bg-primary px-2 py-0.5 text-xs font-medium text-primary-foreground">Launch week</p>
          <p className="mt-2 text-sm">Pro plan</p>
          <p className="whitespace-nowrap text-2xl font-semibold tabular-nums">$15 <span className="text-sm font-normal text-muted-foreground line-through">$20</span></p>
          <p className="text-xs text-muted-foreground break-words">Offer ends Sunday.</p>
        </div>
      </div>
    </section>
  );
}

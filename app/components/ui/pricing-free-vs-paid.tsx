export default function PricingFreeVsPaid() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-2xl px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="grid gap-2 @xl:grid-cols-2">
          <div className="rounded-md border border-border bg-card p-3">
            <p className="text-sm font-medium">Free</p>
            <p className="mt-1 whitespace-nowrap text-xl font-semibold tabular-nums">$0</p>
            <p className="mt-1 text-xs text-muted-foreground break-words">3 projects, community support.</p>
          </div>
          <div className="rounded-md border border-primary bg-secondary p-3">
            <p className="text-sm font-medium">Paid</p>
            <p className="mt-1 whitespace-nowrap text-xl font-semibold tabular-nums">$19</p>
            <p className="mt-1 text-xs text-muted-foreground break-words">Unlimited projects, priority support.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

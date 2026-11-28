export default function PricingContactSalesRow() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-lg px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="flex flex-col gap-3 rounded-md border border-border bg-card p-4 @xl:flex-row @xl:items-center @xl:justify-between">
          <div className="min-w-0">
            <p className="text-sm font-medium break-words">Need more than 50 seats?</p>
            <p className="mt-0.5 text-xs text-muted-foreground break-words">We offer volume pricing and invoicing.</p>
          </div>
          <a href="#" onClick={(e) => e.preventDefault()} className="inline-flex min-h-10 shrink-0 items-center self-start rounded-lg border border-border px-4 py-2 text-sm font-medium transition-[transform,background-color] duration-150 hover:bg-secondary active:scale-[0.97] @xl:self-auto">Contact sales</a>
        </div>
      </div>
    </section>
  );
}

const lines = [
  { label: "Pro plan, 3 seats", amt: 24 },
  { label: "Extra storage", amt: 6 },
  { label: "Priority support", amt: 9 },
];

export default function PricingBillingSummary() {
  const sub = lines.reduce((s, l) => s + l.amt, 0);
  const tax = Math.round(sub * 0.18 * 100) / 100;
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-sm px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4 @xl:p-5">
          <p className="text-sm font-medium">Order summary</p>
          <dl className="mt-3 space-y-2 text-sm">
            {lines.map((l) => (
              <div key={l.label} className="flex items-baseline justify-between gap-3">
                <dt className="min-w-0 break-words text-muted-foreground">{l.label}</dt>
                <dd className="shrink-0 tabular-nums">${l.amt.toFixed(2)}</dd>
              </div>
            ))}
            <div className="flex items-baseline justify-between gap-3 border-t border-border pt-2">
              <dt className="text-muted-foreground">Tax</dt>
              <dd className="tabular-nums">${tax.toFixed(2)}</dd>
            </div>
            <div className="flex items-baseline justify-between gap-3 font-semibold">
              <dt>Total</dt>
              <dd className="text-lg tabular-nums">${(sub + tax).toFixed(2)}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}

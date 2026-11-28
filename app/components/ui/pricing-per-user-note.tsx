export default function PricingPerUserNote() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <p className="text-sm font-medium">Team</p>
          <p className="mt-1 whitespace-nowrap text-2xl font-semibold tabular-nums">$12</p>
          <p className="text-xs text-muted-foreground break-words">per user, per month, billed yearly</p>
          <ul className="mt-2 space-y-1 text-xs text-muted-foreground">
            <li className="break-words">Unlimited projects</li>
            <li className="break-words">Shared workspaces</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

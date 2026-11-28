export default function CtaTrialDays() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-secondary p-3 @xl:p-4">
          <p className="whitespace-nowrap text-3xl font-semibold tabular-nums">5 days</p>
          <p className="text-xs text-muted-foreground break-words">left in your free trial</p>
          <a href="#" onClick={(e) => e.preventDefault()} className="mt-2 inline-flex min-h-9 items-center whitespace-nowrap rounded-lg bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-transform duration-150 active:scale-[0.97]">Choose a plan</a>
        </div>
      </div>
    </section>
  );
}

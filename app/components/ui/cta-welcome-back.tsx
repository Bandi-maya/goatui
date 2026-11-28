export default function CtaWelcomeBack() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <p className="text-sm font-medium break-words">Welcome back, Asha</p>
          <p className="mt-1 text-xs text-muted-foreground break-words">Your draft has 2 unfinished sections.</p>
          <div className="mt-2 flex flex-wrap gap-2">
            <a href="#" onClick={(e) => e.preventDefault()} className="inline-flex min-h-9 items-center whitespace-nowrap rounded-lg bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-transform duration-150 active:scale-[0.97]">Continue draft</a>
            <a href="#" onClick={(e) => e.preventDefault()} className="inline-flex min-h-9 items-center whitespace-nowrap rounded-lg border border-border px-3 py-1.5 text-xs transition-transform duration-150 active:scale-[0.97]">Start new</a>
          </div>
        </div>
      </div>
    </section>
  );
}

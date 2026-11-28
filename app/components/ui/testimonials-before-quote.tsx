export default function TestimonialsBeforeQuote() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-2xl px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="grid gap-2 @xl:grid-cols-2">
          <div className="rounded-md border border-border bg-card p-3">
            <p className="text-xs font-medium text-muted-foreground">Before</p>
            <p className="mt-1 text-sm break-words">Weeks of design review for every page.</p>
          </div>
          <div className="rounded-md border border-border bg-secondary p-3">
            <p className="text-xs font-medium text-muted-foreground">After</p>
            <p className="mt-1 text-sm break-words">Pages go live the same day.</p>
          </div>
        </div>
        <p className="mt-2 text-xs text-muted-foreground break-words">Maria Chen, Head of Growth</p>
      </div>
    </section>
  );
}

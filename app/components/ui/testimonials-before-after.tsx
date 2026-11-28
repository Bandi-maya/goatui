"use client";

export default function TestimonialsBeforeAfter() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-xl px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="grid gap-3 @xl:grid-cols-2 @xl:gap-4">
          <div className="rounded-md border border-border bg-card p-4">
            <p className="text-xs font-medium text-muted-foreground">Before</p>
            <p className="mt-1 text-sm leading-relaxed">Three weeks to build and test a pricing page across devices.</p>
          </div>
          <div className="rounded-md border border-primary bg-secondary p-4">
            <p className="text-xs font-medium text-muted-foreground">After</p>
            <p className="mt-1 text-sm leading-relaxed">One afternoon. Paste, adjust copy, ship.</p>
          </div>
        </div>
        <p className="mt-3 text-xs text-muted-foreground">Priya Raman, Frontend lead, Northwind</p>
      </div>
    </section>
  );
}

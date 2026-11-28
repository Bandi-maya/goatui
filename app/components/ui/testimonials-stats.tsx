"use client";

export default function TestimonialsStats() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-2xl px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4 @xl:p-6">
          <p className="text-4xl font-semibold tabular-nums tracking-tight @xl:text-5xl">38%</p>
          <p className="mt-1 text-sm text-muted-foreground">faster page builds after switching</p>
          <blockquote className="mt-4 border-t border-border pt-4 text-sm leading-relaxed @xl:text-base">&ldquo;We stopped maintaining our own component set and shipped two features in that time.&rdquo;</blockquote>
          <p className="mt-2 text-xs text-muted-foreground">Daniel Okafor, Engineering manager, Fieldly</p>
        </div>
      </div>
    </section>
  );
}

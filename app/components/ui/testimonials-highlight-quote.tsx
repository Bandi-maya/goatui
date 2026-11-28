export default function TestimonialsHighlightQuote() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-xl px-3 py-6 @xl:px-6 @xl:py-10">
        <figure className="rounded-md border border-border bg-card p-4 @xl:p-5">
          <blockquote className="text-sm leading-relaxed break-words @xl:text-base">
            &ldquo;We shipped our new dashboard in a week. <mark className="rounded bg-secondary px-1 text-foreground">Nothing needed rewriting</mark> and the spacing was right on every screen size.&rdquo;
          </blockquote>
          <figcaption className="mt-3 text-xs text-muted-foreground">Farah Khan, Product engineer</figcaption>
        </figure>
      </div>
    </section>
  );
}

export default function TestimonialsQuoteMark() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <figure className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <span aria-hidden="true" className="block text-4xl leading-none text-primary">&ldquo;</span>
          <blockquote className="text-sm break-words">Every section just fit our theme. No rework at all.</blockquote>
          <figcaption className="mt-2 text-xs text-muted-foreground break-words">Priya Nair, Product designer</figcaption>
        </figure>
      </div>
    </section>
  );
}

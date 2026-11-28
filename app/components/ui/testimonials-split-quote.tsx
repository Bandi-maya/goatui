export default function TestimonialsSplitQuote() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-2xl px-3 py-6 @xl:px-6 @xl:py-10">
        <figure className="grid gap-3 rounded-md border border-border bg-card p-3 @xl:grid-cols-[auto_1fr] @xl:items-center @xl:gap-6 @xl:p-6">
          <span aria-hidden="true" className="grid size-12 place-items-center rounded-full bg-secondary text-sm font-semibold">NK</span>
          <div className="min-w-0">
            <blockquote className="text-sm break-words @xl:text-base">We replaced three tools with this one and our pages load faster.</blockquote>
            <figcaption className="mt-2 text-xs text-muted-foreground break-words">Nora Klein, Operations</figcaption>
          </div>
        </figure>
      </div>
    </section>
  );
}

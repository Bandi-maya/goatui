export default function TestimonialsPullStat() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-2xl px-3 py-6 @xl:px-6 @xl:py-10">
        <figure className="flex flex-col gap-3 rounded-md border border-border bg-card p-4 @xl:flex-row @xl:items-center @xl:gap-6 @xl:p-6">
          <div className="whitespace-nowrap text-3xl font-semibold tabular-nums @xl:text-5xl">3x</div>
          <div className="min-w-0">
            <blockquote className="text-sm break-words @xl:text-base">We ship releases three times faster and review fewer broken pages.</blockquote>
            <figcaption className="mt-2 text-xs text-muted-foreground break-words">Dana Whitfield, Engineering lead</figcaption>
          </div>
        </figure>
      </div>
    </section>
  );
}

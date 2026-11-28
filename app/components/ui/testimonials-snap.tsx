"use client";

const ITEMS = [
  ["It paid for itself the first sprint.", "Priya R.", "Northwind"],
  ["The only library I never have to override.", "Marcus W.", "Indie"],
  ["Our design review shrank to ten minutes.", "Aiko T.", "Lumen"],
  ["Readable, small, themeable.", "Daniel O.", "Fieldly"],
];

export default function TestimonialsSnap() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-4xl py-6 @xl:py-10">
        <h2 className="break-words px-3 text-balance text-xl font-semibold tracking-tight @sm:text-2xl @xl:px-6 @xl:text-3xl">Swipe through</h2>
        <ul className="mt-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-3 pb-2 [scrollbar-width:none] @xl:mt-6 @xl:gap-4 @xl:px-6 [&::-webkit-scrollbar]:hidden" tabIndex={0} aria-label="Testimonials">
          {ITEMS.map(([q, n, c]) => (
            <li key={n} className="w-56 shrink-0 snap-start rounded-md border border-border bg-card p-4 @xl:w-72 @xl:p-5">
              <blockquote className="text-sm leading-relaxed @xl:text-base">&ldquo;{q}&rdquo;</blockquote>
              <p className="mt-4 text-xs"><span className="font-medium">{n}</span> <span className="text-muted-foreground">at {c}</span></p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

"use client";

export default function TestimonialsQa() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-xl px-3 py-6 @xl:px-6 @xl:py-10">
        <dl className="space-y-4">
          <div>
            <dt className="text-xs font-medium text-muted-foreground">What was the hardest part of your old setup?</dt>
            <dd className="mt-1 text-sm leading-relaxed @xl:text-base">Keeping every page consistent on phones.</dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-muted-foreground">What changed?</dt>
            <dd className="mt-1 text-sm leading-relaxed @xl:text-base">We paste a section, change the copy and it already fits.</dd>
          </div>
        </dl>
        <p className="mt-4 border-t border-border pt-3 text-xs text-muted-foreground">Mei Lin, Product designer</p>
      </div>
    </section>
  );
}

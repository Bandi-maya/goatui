"use client";

const FAQS = [
  ["What do I get on the free plan?", "Three projects, community support and basic analytics."],
  ["Can I invite my team?", "Yes. Team plans include role-based access."],
  ["Do you store my code?", "Only if you connect a repository. You can disconnect any time."],
  ["How do upgrades work?", "They apply immediately and are prorated."],
  ["Is there an API?", "Yes, on every paid plan."],
  ["Can I export my data?", "Any time, as JSON or CSV, from settings."],
];

export default function FaqColumns() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-4xl px-3 py-6 @xl:px-6 @xl:py-10">
        <h2 className="break-words text-balance text-xl font-semibold tracking-tight @sm:text-2xl @xl:text-3xl">Before you ask</h2>
        <dl className="mt-4 grid grid-cols-1 gap-x-10 gap-y-5 @xl:mt-6 @3xl:grid-cols-2 @3xl:gap-y-7">
          {FAQS.map(([q, a]) => (
            <div key={q}>
              <dt className="text-sm font-medium @xl:text-base">{q}</dt>
              <dd className="mt-1 text-sm leading-relaxed text-muted-foreground @xl:text-base">{a}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

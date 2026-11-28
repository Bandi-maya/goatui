const items = [
  ["Do I need an account?", "No. Copy a component and use it."],
  ["Which frameworks work?", "Any React setup with Tailwind CSS."],
  ["Can I use it commercially?", "Yes, in unlimited projects."],
  ["How often is it updated?", "New components arrive every week."],
];

export default function FaqTwoColCompact() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-3xl px-3 py-6 @xl:px-6 @xl:py-10">
        <dl className="grid grid-cols-1 gap-x-8 gap-y-4 @3xl:grid-cols-2">
          {items.map(([q, a]) => (
            <div key={q} className="min-w-0 border-t border-border pt-3">
              <dt className="text-sm font-medium break-words">{q}</dt>
              <dd className="mt-1 text-sm text-muted-foreground break-words">{a}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

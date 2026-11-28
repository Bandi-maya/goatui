const rows = [
  ["Copy code", "Click the copy button"],
  ["Switch theme", "Use the theme menu"],
  ["Search", "Press the slash key"],
];

export default function FaqShortcutList() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <h2 className="text-base font-semibold">Quick answers</h2>
        <dl className="mt-3 divide-y divide-border rounded-md border border-border bg-card">
          {rows.map(([a, b]) => (
            <div key={a} className="flex flex-col gap-0.5 px-3 py-3 @xl:flex-row @xl:items-baseline @xl:justify-between @xl:gap-4 @xl:px-4">
              <dt className="text-sm font-medium break-words">{a}</dt>
              <dd className="text-sm text-muted-foreground break-words">{b}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

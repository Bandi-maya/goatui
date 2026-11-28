const items = [["SSO", "Single sign-on lets people log in with your identity provider."], ["SLA", "Our uptime promise with credits if we miss it."]];

export default function FaqTermDefinitions() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <dl className="space-y-2">
          {items.map(([t, d]) => (
            <div key={t} className="rounded-md border border-border bg-card p-3">
              <dt className="whitespace-nowrap text-sm font-medium">{t}</dt>
              <dd className="mt-0.5 text-xs text-muted-foreground break-words">{d}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

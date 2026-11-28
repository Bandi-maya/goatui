const rows = [
  ["Projects", "3", "Unlimited", "Unlimited"],
  ["Seats", "1", "5", "25"],
  ["Storage", "5 GB", "50 GB", "200 GB"],
  ["Support", "Email", "Chat", "Phone"],
];
const heads = ["Free", "Pro", "Team"];

export default function PricingStickyColumnTable() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div tabIndex={0} aria-label="Plan comparison, scrolls sideways" className="overflow-x-auto rounded-md border border-border bg-card">
          <table className="w-full border-separate border-spacing-0 text-left text-xs @xl:text-sm">
            <thead>
              <tr>
                <th scope="col" className="sticky left-0 z-10 border-b border-r border-border bg-card px-3 py-2 font-medium">Feature</th>
                {heads.map((h) => <th key={h} scope="col" className="whitespace-nowrap border-b border-border px-3 py-2 font-medium">{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {rows.map(([f, ...v]) => (
                <tr key={f}>
                  <th scope="row" className="sticky left-0 z-10 border-b border-r border-border bg-card px-3 py-2 font-normal text-muted-foreground">{f}</th>
                  {v.map((c, i) => <td key={i} className="whitespace-nowrap border-b border-border px-3 py-2 tabular-nums">{c}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-muted-foreground">Scroll sideways. Feature names stay put.</p>
      </div>
    </section>
  );
}

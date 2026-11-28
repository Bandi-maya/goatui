const rows = [
  ["Projects", "3", "50"],
  ["Seats", "1", "10"],
  ["Support", "Email", "Chat"],
];

export default function FaqPlanLimitsTable() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <h3 className="text-sm font-medium break-words">What are the limits?</h3>
        <div className="mt-2 overflow-hidden rounded-md border border-border">
          <table className="w-full text-xs">
            <thead className="bg-muted text-left">
              <tr><th className="p-1.5 font-medium @xl:p-2"><span className="sr-only">Limit</span></th><th className="p-1.5 font-medium @xl:p-2">Free</th><th className="p-1.5 font-medium @xl:p-2">Pro</th></tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r[0]} className="border-t border-border">
                  <th scope="row" className="p-1.5 text-left font-medium break-words @xl:p-2">{r[0]}</th>
                  <td className="p-1.5 break-words @xl:p-2">{r[1]}</td>
                  <td className="p-1.5 break-words @xl:p-2">{r[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

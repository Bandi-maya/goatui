const msgs = [
  { me: false, text: "How is the migration going?" },
  { me: true, text: "Done in an afternoon. Components just worked." },
  { me: false, text: "Would you recommend it?" },
  { me: true, text: "Already did, to the whole team." },
];

export default function TestimonialsThread() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <ul className="space-y-2 rounded-md border border-border bg-card p-3 @xl:p-4">
          {msgs.map((m, i) => (
            <li key={i} className={`flex ${m.me ? "justify-end" : "justify-start"}`}>
              <p className={`max-w-[92%] rounded-md px-2.5 py-1.5 text-xs @xl:max-w-[85%] @xl:px-3 @xl:py-2 @xl:text-sm [overflow-wrap:anywhere] ${m.me ? "bg-primary text-primary-foreground" : "bg-secondary text-foreground"}`}>{m.text}</p>
            </li>
          ))}
        </ul>
        <p className="mt-2 text-center text-xs text-muted-foreground">Shared with permission</p>
      </div>
    </section>
  );
}

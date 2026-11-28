const cards = [
  ["Start free", "Try every component with no card."],
  ["Talk to sales", "Plan a rollout for your whole team."],
];

export default function CtaCardPair() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-2xl px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="grid grid-cols-1 gap-3 @xl:grid-cols-2">
          {cards.map(([t, d], i) => (
            <div key={t} className="flex flex-col rounded-md border border-border bg-card p-4">
              <h3 className="text-sm font-semibold break-words">{t}</h3>
              <p className="mt-1 flex-1 text-sm text-muted-foreground break-words">{d}</p>
              <a href="#" onClick={(e) => e.preventDefault()} className={`mt-3 inline-flex min-h-10 items-center self-start rounded-lg px-4 py-2 text-sm font-medium transition-[transform,opacity] duration-150 active:scale-[0.97] ${i === 0 ? "bg-primary text-primary-foreground hover:opacity-90" : "border border-border hover:bg-secondary"}`}>{i === 0 ? "Get started" : "Contact us"}</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

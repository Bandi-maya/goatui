const people = ["AR", "KI", "LP", "MC"];

export default function TestimonialsAvatarStack() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 rounded-md border border-border bg-card p-3 @xl:p-4">
          <div className="flex -space-x-2" aria-hidden="true">
            {people.map((p) => <span key={p} className="grid size-8 place-items-center rounded-full border-2 border-card bg-secondary text-xs font-medium">{p}</span>)}
          </div>
          <p className="text-sm break-words">Loved by 2,400 teams</p>
        </div>
      </div>
    </section>
  );
}

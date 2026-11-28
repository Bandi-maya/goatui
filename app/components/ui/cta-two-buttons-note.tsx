export default function CtaTwoButtonsNote() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-lg px-3 py-6 text-center @xl:px-6 @xl:py-10">
        <h2 className="text-lg font-semibold tracking-tight break-words @xl:text-2xl">Build faster with ready parts</h2>
        <p className="mx-auto mt-2 max-w-sm text-sm text-muted-foreground break-words">Pick a component, paste it, ship it.</p>
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          <a href="#" onClick={(e) => e.preventDefault()} className="inline-flex min-h-11 items-center rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-[transform,opacity] duration-150 hover:opacity-90 active:scale-[0.97]">Browse components</a>
          <a href="#" onClick={(e) => e.preventDefault()} className="inline-flex min-h-11 items-center rounded-lg border border-border px-4 py-2 text-sm font-medium transition-[transform,background-color] duration-150 hover:bg-secondary active:scale-[0.97]">Read the docs</a>
        </div>
        <p className="mt-3 text-xs text-muted-foreground">No sign-up needed.</p>
      </div>
    </section>
  );
}

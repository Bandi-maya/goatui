export default function CtaStickyNote() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-dashed border-border bg-secondary p-3 @xl:p-4">
          <p className="text-sm break-words">Tip: press the button to see the pricing page.</p>
          <a href="#" onClick={(e) => e.preventDefault()} className="mt-2 inline-flex min-h-9 items-center whitespace-nowrap rounded-lg bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-transform duration-150 active:scale-[0.97]">See pricing</a>
        </div>
      </div>
    </section>
  );
}

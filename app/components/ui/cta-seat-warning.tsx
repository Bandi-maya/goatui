export default function CtaSeatWarning() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div role="status" className="rounded-md border border-border bg-secondary p-3 @xl:p-4">
          <p className="text-sm font-medium break-words">Only 2 seats left</p>
          <div className="mt-2 h-1.5 rounded-full bg-border"><div className="h-full w-[85%] rounded-full bg-primary" /></div>
          <a href="#" onClick={(e) => e.preventDefault()} className="mt-3 inline-flex min-h-9 items-center whitespace-nowrap rounded-lg bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-transform duration-150 active:scale-[0.97]">Add seats</a>
        </div>
      </div>
    </section>
  );
}

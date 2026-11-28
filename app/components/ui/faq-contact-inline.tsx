export default function FaqContactInline() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-secondary p-3 @xl:p-4">
          <p className="text-sm font-medium break-words">Still have questions?</p>
          <p className="mt-1 text-xs text-muted-foreground break-words">We reply within one business day.</p>
          <a href="#" onClick={(e) => e.preventDefault()} className="mt-2 inline-flex min-h-9 items-center whitespace-nowrap rounded-lg bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-transform duration-150 active:scale-[0.97]">Contact us</a>
        </div>
      </div>
    </section>
  );
}

export default function CtaSocialProofBar() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-lg px-3 py-6 text-center @xl:px-6 @xl:py-10">
        <p className="text-xs text-muted-foreground break-words">Trusted by 4,800 developers</p>
        <h2 className="mt-1 text-lg font-semibold tracking-tight break-words @xl:text-2xl">Join them today</h2>
        <a href="#" onClick={(e) => e.preventDefault()} className="mt-4 inline-flex min-h-11 items-center rounded-lg bg-primary px-5 py-2 text-sm font-medium text-primary-foreground transition-[transform,opacity] duration-150 hover:opacity-90 active:scale-[0.97]">Create free account</a>
      </div>
    </section>
  );
}

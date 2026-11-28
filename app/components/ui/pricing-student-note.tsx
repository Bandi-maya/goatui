export default function PricingStudentNote() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-secondary p-3 @xl:p-4">
          <p className="text-sm font-medium break-words">Students and teachers</p>
          <p className="mt-1 whitespace-nowrap text-2xl font-semibold tabular-nums">50% off</p>
          <p className="text-xs text-muted-foreground break-words">Verify with a school email to apply the discount.</p>
          <a href="#" onClick={(e) => e.preventDefault()} className="mt-2 inline-flex min-h-9 items-center whitespace-nowrap rounded-lg border border-border bg-background px-3 py-1.5 text-xs transition-transform duration-150 active:scale-[0.97]">Verify email</a>
        </div>
      </div>
    </section>
  );
}

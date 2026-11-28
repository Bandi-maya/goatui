export default function TestimonialsReplyThread() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <article className="rounded-md border border-border bg-card p-4">
          <p className="text-xs font-medium">Jonas P.</p>
          <p className="mt-1 text-sm break-words">&ldquo;Is it production ready?&rdquo;</p>
          <div className="mt-3 border-l-2 border-border pl-3">
            <p className="text-xs font-medium">Rae S., verified user</p>
            <p className="mt-1 text-sm text-muted-foreground break-words">We run it in production for two years now. No complaints.</p>
          </div>
        </article>
      </div>
    </section>
  );
}

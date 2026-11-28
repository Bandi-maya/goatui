"use client";

export default function FaqPrintAnswer() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4">
          <p className="text-sm font-medium break-words">How do I set up single sign-on?</p>
          <ol className="mt-1 list-decimal space-y-1 pl-5 text-sm text-muted-foreground">
            <li className="break-words">Open Settings, then Security.</li>
            <li className="break-words">Paste your identity provider URL.</li>
            <li className="break-words">Test the login and save.</li>
          </ol>
          <button type="button" onClick={() => window.print()} className="mt-3 rounded-md border border-border px-3 py-1.5 text-xs transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none">Print this answer</button>
        </div>
      </div>
    </section>
  );
}

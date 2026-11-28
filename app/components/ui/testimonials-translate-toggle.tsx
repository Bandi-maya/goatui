"use client";

import * as React from "react";

const q = { en: "Setup took ten minutes.", es: "La configuración tomó diez minutos." };

export default function TestimonialsTranslateToggle() {
  const [orig, setOrig] = React.useState(true);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <figure className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <blockquote key={String(orig)} lang={orig ? "es" : "en"} className="text-sm break-words animate-in fade-in duration-200 motion-reduce:animate-none">{orig ? q.es : q.en}</blockquote>
          <figcaption className="mt-1 text-xs text-muted-foreground break-words">Lucía, Madrid</figcaption>
          <button type="button" onClick={() => setOrig((o) => !o)} className="mt-2 min-h-8 whitespace-nowrap rounded-lg border border-border px-3 text-xs transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none">{orig ? "Translate" : "Show original"}</button>
        </figure>
      </div>
    </section>
  );
}

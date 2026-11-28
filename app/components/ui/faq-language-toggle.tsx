"use client";

import { useState } from "react";

const T = {
  EN: [
    ["How do I reset my password?", "Use the reset link on the sign-in page."],
    ["Can I cancel any time?", "Yes, in settings."],
  ],
  ES: [
    ["¿Cómo restablezco mi contraseña?", "Usa el enlace en la página de acceso."],
    ["¿Puedo cancelar en cualquier momento?", "Sí, en ajustes."],
  ],
} as const;

export default function FaqLanguageToggle() {
  const [l, setL] = useState<keyof typeof T>("EN");
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-xl px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="flex gap-2" role="radiogroup" aria-label="Language">
          {(Object.keys(T) as (keyof typeof T)[]).map((k) => (
            <button
              key={k}
              type="button"
              role="radio"
              aria-checked={l === k}
              onClick={() => setL(k)}
              className={`rounded-md border px-3 py-1.5 text-sm transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none ${l === k ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card"}`}
            >
              {k}
            </button>
          ))}
        </div>
        <ul className="mt-3 divide-y divide-border rounded-md border border-border bg-card" lang={l.toLowerCase()}>
          {T[l].map(([q, a]) => (
            <li key={q} className="px-4 py-3">
              <p className="text-sm font-medium break-words">{q}</p>
              <p className="mt-0.5 text-sm text-muted-foreground break-words">{a}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

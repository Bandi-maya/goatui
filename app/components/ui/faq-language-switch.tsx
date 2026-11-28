"use client";

import { useState } from "react";

const L = {
  EN: ["Can I cancel anytime?", "Yes. Cancel from Settings and keep access until the period ends."],
  ES: ["¿Puedo cancelar cuando quiera?", "Sí. Cancela desde Ajustes y conserva el acceso hasta el fin del periodo."],
  FR: ["Puis-je annuler à tout moment ?", "Oui. Annulez dans Paramètres et gardez l'accès jusqu'à la fin de la période."],
} as const;

export default function FaqLanguageSwitch() {
  const [l, setL] = useState<keyof typeof L>("EN");
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="flex flex-wrap gap-1.5" role="radiogroup" aria-label="Language">
          {(Object.keys(L) as (keyof typeof L)[]).map((k) => (
            <button key={k} type="button" role="radio" aria-checked={l === k} onClick={() => setL(k)} className={`rounded-md border px-2.5 py-1.5 text-left text-xs transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none ${l === k ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card"}`}>{k}</button>
          ))}
        </div>
        <div className="mt-3 rounded-md border border-border bg-card p-4" aria-live="polite">
          <p className="text-sm font-medium break-words">{L[l][0]}</p>
          <p className="mt-1 text-sm text-muted-foreground break-words">{L[l][1]}</p>
        </div>
      </div>
    </section>
  );
}

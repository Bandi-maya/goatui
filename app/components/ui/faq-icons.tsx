"use client";

import { HugeiconsIcon } from "@hugeicons/react";
import { Shield01Icon, CreditCardIcon, CustomerSupportIcon } from "@hugeicons/core-free-icons";

const ITEMS = [
  [Shield01Icon, "Is my data safe?", "Everything is encrypted in transit and at rest."],
  [CreditCardIcon, "How does billing work?", "Monthly or yearly, cancel any time from settings."],
  [CustomerSupportIcon, "Who answers support?", "A real person, usually within a working day."],
] as const;

export default function FaqIcons() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-xl px-3 py-6 @xl:px-6 @xl:py-10">
        <ul className="space-y-4 @xl:space-y-5">
          {ITEMS.map(([icon, q, a]) => (
            <li key={q} className="flex gap-3">
              <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-xl bg-secondary"><HugeiconsIcon icon={icon} size={20} /></span>
              <div className="min-w-0">
                <h3 className="text-sm font-medium @xl:text-base">{q}</h3>
                <p className="mt-0.5 text-sm leading-relaxed text-muted-foreground">{a}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

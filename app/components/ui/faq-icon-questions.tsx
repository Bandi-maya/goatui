import { HugeiconsIcon } from "@hugeicons/react";
import { CreditCardIcon, UserIcon, Shield01Icon } from "@hugeicons/core-free-icons";

const items = [[CreditCardIcon, "Payments", "We accept all major cards."], [UserIcon, "Accounts", "One login for every project."], [Shield01Icon, "Security", "Data is encrypted at rest."]] as const;

export default function FaqIconQuestions() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-2xl px-3 py-6 @xl:px-6 @xl:py-10">
        <ul className="grid gap-2 @xl:grid-cols-3">
          {items.map(([Icon, t, d]) => (
            <li key={t} className="rounded-md border border-border bg-card p-3">
              <HugeiconsIcon icon={Icon} size={18} />
              <p className="mt-1 text-sm font-medium break-words">{t}</p>
              <p className="text-xs text-muted-foreground break-words">{d}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

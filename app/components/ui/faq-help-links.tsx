import { HugeiconsIcon } from "@hugeicons/react";
import { ChevronRightIcon } from "@hugeicons/core-free-icons";

const links = ["Getting started guide", "Billing and invoices", "Account security"];

export default function FaqHelpLinks() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <ul className="divide-y divide-border rounded-md border border-border bg-card">
          {links.map((l) => (
            <li key={l}>
              <a href="#" onClick={(e) => e.preventDefault()} className="flex min-h-10 items-center justify-between gap-2 px-3 py-2 text-sm transition-colors duration-150 hover:bg-secondary">
                <span className="break-words">{l}</span>
                <HugeiconsIcon icon={ChevronRightIcon} size={16} className="shrink-0 text-muted-foreground" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

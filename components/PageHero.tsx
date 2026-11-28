import GoatMark from "@/components/GoatMark";

export default function PageHero({ eyebrow, title, lead }: { eyebrow: string; title: string; lead: string }) {
  return (
    <div className="border-b border-border pb-8 text-left">
      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
        <GoatMark className="size-6" />
        <span>{eyebrow}</span>
      </div>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">{title}</h1>
      <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">{lead}</p>
    </div>
  );
}

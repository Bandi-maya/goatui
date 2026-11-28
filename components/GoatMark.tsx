export default function GoatMark({ className = "size-8" }: { className?: string }) {
  return (
    <span className={`inline-grid shrink-0 place-items-center rounded-md bg-primary text-primary-foreground ${className}`} aria-hidden="true">
      <svg viewBox="0 0 32 32" className="size-[70%]" fill="currentColor">
        <path d="M16 3 L21 8 L19 14 L22 13 L16 29 L10 13 L13 14 L11 8 Z" />
        <circle cx="16" cy="11" r="1.6" className="fill-primary" />
      </svg>
    </span>
  );
}

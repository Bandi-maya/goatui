"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"

export interface DropdownProps {
  label?: string
  items?: string[]
  onSelect?: (item: string) => void
}

const DEFAULT_ITEMS = ["Profile", "Billing", "Team settings", "Sign out"]

export default function Dropdown({ label = "Account", items = DEFAULT_ITEMS, onSelect }: DropdownProps) {
  const [open, setOpen] = React.useState(false)
  const [picked, setPicked] = React.useState<string | null>(null)
  const ref = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    if (!open) return
    const onDown = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false) }
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false) }
    document.addEventListener("mousedown", onDown)
    document.addEventListener("keydown", onKey)
    return () => { document.removeEventListener("mousedown", onDown); document.removeEventListener("keydown", onKey) }
  }, [open])

  return (
    <div ref={ref} className="relative inline-block text-left">
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="inline-flex items-center gap-2 rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] px-4 py-2 text-sm font-semibold text-[hsl(var(--foreground))] transition-[transform,background-color] duration-150 ease-out active:scale-[0.97] hover:bg-[hsl(var(--muted))]"
      >
        <span>{picked ?? label}</span>
        <svg viewBox="0 0 24 24" className={`h-4 w-4 transition-transform duration-200 ease-out ${open ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="m6 9 6 6 6-6" /></svg>
      </button>
      <AnimatePresence>
        {open && (
          <motion.ul
            role="menu"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="absolute left-0 top-full z-20 mt-2 min-w-[12rem] overflow-hidden rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--popover))] p-1 shadow-lg"
          >
            {items.map((item) => (
              <li key={item} role="none">
                <button
                  role="menuitem"
                  type="button"
                  onClick={() => { setPicked(item); onSelect?.(item); setOpen(false) }}
                  className="flex w-full items-center rounded-lg px-3 py-2 text-left text-sm text-[hsl(var(--foreground))] transition-colors duration-150 hover:bg-[hsl(var(--muted))]"
                >
                  {item}
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  )
}

"use client"

import React, { useEffect, useRef, useState } from "react"

// Shows a fixed-size page (iframe) scaled to the available width.
export function ScaledFrame({ src, title, w = 800, h = 600, interactive = true, maxScale = 1, lazy = false, fill = false }: { src: string; title: string; w?: number; h?: number; interactive?: boolean; maxScale?: number; lazy?: boolean; fill?: boolean }) {
  const box = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(1)
  const [bh, setBh] = useState(h)
  useEffect(() => {
    const el = box.current
    if (!el) return
    const fit = () => { const k = Math.min(maxScale, el.clientWidth / w); setScale(k); if (fill && k > 0) setBh(Math.ceil(el.clientHeight / k)) }
    const ro = new ResizeObserver(fit)
    ro.observe(el)
    fit()
    return () => ro.disconnect()
  }, [w, maxScale, fill])
  return (
    <div ref={box} className={fill ? "h-full w-full overflow-hidden" : "w-full overflow-hidden"} style={fill ? undefined : { height: h * scale }}>
      <iframe src={src} title={title} width={w} height={fill ? bh : h} loading={lazy ? "lazy" : undefined} tabIndex={interactive ? undefined : -1} className={`block origin-top-left border-0 ${interactive ? "" : "pointer-events-none"}`} style={{ transform: `scale(${scale})` }} />
    </div>
  )
}

// Mounts children only once the box has scrolled near the viewport.
export function WhenVisible({ children, className, style }: { children: React.ReactNode; className?: string; style?: React.CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null)
  const [on, setOn] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (typeof IntersectionObserver === "undefined") { setOn(true); return }
    // Mount once and keep it mounted: unmounting on scroll-away emptied the stage and dropped demo state.
    const io = new IntersectionObserver((e) => { if (e.some((x) => x.isIntersecting)) { setOn(true); io.disconnect() } }, { rootMargin: "500px" })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return <div ref={ref} className={className} style={style}>{on ? children : null}</div>
}

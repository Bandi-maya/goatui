"use client"

import React from "react"

// One dynamic import per family; each pulls in its own css. A component is picked by export name.
const loaders: Record<string, () => Promise<Record<string, any>>> = {
  ButtonFamily: () => import("./ButtonFamily"),
  BadgesFamily: () => import("./BadgesFamily.css").then(() => import("./BadgesFamily")),
  CardFamily: () => import("./CardFamily"),
  ChartFamily: () => import("./ChartFamily.css").then(() => import("./ChartFamily")),
  DataDisplayFamily: () => import("./DataDisplayFamily"),
  FormsFamily: () => import("./FormsFamily"),
  InputFamily: () => import("./InputFamily"),
  MenuFamily: () => import("./MenuFamily"),
  ModalFamily: () => import("./ModalFamily"),
  NavFlowFamily: () => import("./NavFlowFamily"),
  NavbarFamily: () => import("./NavbarFamily"),
  SectionsFamily: () => import("./SectionsFamily"),
  SliderFamily: () => import("./SliderFamily"),
  TableFamily: () => import("./TableFamily.css").then(() => import("./TableFamily")),
  ToastFamily: () => import("./ToastFamily"),
  LoadersFamily: () => import("./LoadersFamily"),
  CardBatchD: () => import("./CardBatchD.css").then(() => import("./CardBatchD")),
  ChartBatchD: () => import("./ChartBatchD.css").then(() => import("./ChartBatchD")),
  DataBatchD: () => import("./DataBatchD.css").then(() => import("./DataBatchD")),
  GlassHorizonFamily: () => import("./GlassHorizonFamily.css").then(() => import("./GlassHorizonFamily")),
  CardBatchE: () => import("./CardBatchE.css").then(() => import("./CardBatchE")),
  ChartBatchE: () => import("./ChartBatchE.css").then(() => import("./ChartBatchE")),
  DataBatchE: () => import("./DataBatchE.css").then(() => import("./DataBatchE")),
  NavBatchS: () => import("./NavBatchS"),
  TabBatchT: () => import("./TabBatchT"),
  TabBatchX: () => import("./TabBatchX"),
  MenuBatchU: () => import("./MenuBatchU"),
  OverlayBatchV: () => import("./OverlayBatchV"),
  NavBatchY: () => import("./NavBatchY"),
  TabBatchAB: () => import("./TabBatchAB"),
  MenuBatchZ: () => import("./MenuBatchZ"),
  OverlayBatchAA: () => import("./OverlayBatchAA"),
  NavBatchAC: () => import("./NavBatchAC"),
  CarouselFamily: () => import("./CarouselFamily.css").then(() => import("./CarouselFamily")),
  GalleryFamily: () => import("./GalleryFamily.css").then(() => import("./GalleryFamily")),
  MarqueeFamily: () => import("./MarqueeFamily.css").then(() => import("./MarqueeFamily")),
  BentoFamily: () => import("./BentoFamily.css").then(() => import("./BentoFamily")),
  MenuBatchAD: () => import("./MenuBatchAD"),
  OverlayBatchAE: () => import("./OverlayBatchAE"),
  TabBatchAF: () => import("./TabBatchAF"),
  NavBatchAG: () => import("./NavBatchAG"),
  MenuBatchAH: () => import("./MenuBatchAH"),
  OverlayBatchAI: () => import("./OverlayBatchAI"),
  TabBatchAJ: () => import("./TabBatchAJ"),
  NavBatchAK: () => import("./NavBatchAK"),
  MenuBatchAL: () => import("./MenuBatchAL"),
  OverlayBatchAM: () => import("./OverlayBatchAM"),
  TabBatchAN: () => import("./TabBatchAN"),
  GlassSvgFamily: () => import("./GlassSvgFamily.css").then(() => import("./GlassSvgFamily")),
  NavBatchAO: () => import("./NavBatchAO"),
  MenuBatchAP: () => import("./MenuBatchAP"),
  OverlayBatchAQ: () => import("./OverlayBatchAQ"),
  TabBatchAR: () => import("./TabBatchAR"),
  NavBatchAS: () => import("./NavBatchAS"),
  MenuBatchAT: () => import("./MenuBatchAT"),
  OverlayBatchAU: () => import("./OverlayBatchAU"),
  HigActionBatch: () => import("./HigActionBatch.css").then(() => import("./HigActionBatch")),
  HigInputBatch: () => import("./HigInputBatch.css").then(() => import("./HigInputBatch")),
  HigTabBatch: () => import("./HigTabBatch.css").then(() => import("./HigTabBatch")),
  HigMenuBatch: () => import("./HigMenuBatch.css").then(() => import("./HigMenuBatch")),
  HigCardBatch: () => import("./HigCardBatch.css").then(() => import("./HigCardBatch")),
  HigToastBatch: () => import("./HigToastBatch.css").then(() => import("./HigToastBatch")),
  HigModalBatch: () => import("./HigModalBatch.css").then(() => import("./HigModalBatch")),
  HigFormBatch: () => import("./HigFormBatch.css").then(() => import("./HigFormBatch")),
  TabBatchAV: () => import("./TabBatchAV"),
  GlassHorizon2Family: () => import("./GlassHorizonFamily.css").then(() => import("./GlassHorizon2Family")),
  NavBatchAW: () => import("./NavBatchAW"),
  MenuBatchAX: () => import("./MenuBatchAX"),
  OverlayBatchAY: () => import("./OverlayBatchAY"),
  TabBatchAZ: () => import("./TabBatchAZ"),
  NavBatchBA: () => import("./NavBatchBA"),
  NavBatchBE: () => import("./NavBatchBE"),
  MenuBatchBB: () => import("./MenuBatchBB"),
  MenuBatchBF: () => import("./MenuBatchBF"),
  OverlayBatchBC: () => import("./OverlayBatchBC"),
  TabBatchBD: () => import("./TabBatchBD"),
  OverlayBatchBG: () => import("./OverlayBatchBG"),
  TabBatchBH: () => import("./TabBatchBH"),
  MenuBatchBJ: () => import("./MenuBatchBJ"),
  NavBatchBI: () => import("./NavBatchBI"),
  OverlayBatchBK: () => import("./OverlayBatchBK"),
  TabBatchBL: () => import("./TabBatchBL"),
  NavBatchBM: () => import("./NavBatchBM"),
  MenuBatchBN: () => import("./MenuBatchBN"),
  OverlayBatchBO: () => import("./OverlayBatchBO"),
  TabBatchBP: () => import("./TabBatchBP"),
  NavBatchBQ: () => import("./NavBatchBQ"),
  MenuBatchBR: () => import("./MenuBatchBR"),
  OverlayBatchBS: () => import("./OverlayBatchBS"),
  TabBatchBT: () => import("./TabBatchBT"),
  NavBatchBU: () => import("./NavBatchBU"),
  MenuBatchBV: () => import("./MenuBatchBV"),
  OverlayBatchBW: () => import("./OverlayBatchBW"),
  TabBatchBX: () => import("./TabBatchBX"),
  NavBatchBY: () => import("./NavBatchBY"),
  MenuBatchBZ: () => import("./MenuBatchBZ"),
  OverlayBatchCA: () => import("./OverlayBatchCA"),
  TabBatchCB: () => import("./TabBatchCB"),
  NavBatchCC: () => import("./NavBatchCC"),
  MenuBatchCD: () => import("./MenuBatchCD"),
  OverlayBatchCE: () => import("./OverlayBatchCE"),
  TabBatchCF: () => import("./TabBatchCF"),
  NavBatchCG: () => import("./NavBatchCG"),
  MenuBatchCH: () => import("./MenuBatchCH"),
  OverlayBatchCI: () => import("./OverlayBatchCI"),
  TabBatchCJ: () => import("./TabBatchCJ"),
  NavBatchCK: () => import("./NavBatchCK"),
  MenuBatchCL: () => import("./MenuBatchCL"),
  OverlayBatchCM: () => import("./OverlayBatchCM"),
  TabBatchCN: () => import("./TabBatchCN"),
  NavBatchCO: () => import("./NavBatchCO"),
  MenuBatchCP: () => import("./MenuBatchCP"),
  OverlayBatchCQ: () => import("./OverlayBatchCQ"),
  TabBatchCR: () => import("./TabBatchCR"),
  NavBatchCS: () => import("./NavBatchCS"),
  MenuBatchCT: () => import("./MenuBatchCT"),
  OverlayBatchCU: () => import("./OverlayBatchCU"),
  TabBatchCV: () => import("./TabBatchCV"),
  NavBatchCW: () => import("./NavBatchCW"),
  MenuBatchCX: () => import("./MenuBatchCX"),
  OverlayBatchCY: () => import("./OverlayBatchCY"),
  TabBatchCZ: () => import("./TabBatchCZ"),
  NavBatchDA: () => import("./NavBatchDA"),
  MenuBatchDB: () => import("./MenuBatchDB"),
  OverlayBatchDC: () => import("./OverlayBatchDC"),
  TabBatchDD: () => import("./TabBatchDD"),
  NavBatchDE: () => import("./NavBatchDE"),
  MenuBatchDF: () => import("./MenuBatchDF"),
  OverlayBatchDG: () => import("./OverlayBatchDG"),
  TabBatchDH: () => import("./TabBatchDH"),
  NavBatchDI: () => import("./NavBatchDI"),
  MenuBatchDJ: () => import("./MenuBatchDJ"),
  OverlayBatchDK: () => import("./OverlayBatchDK"),
  TabBatchDL: () => import("./TabBatchDL"),
  NavBatchDM: () => import("./NavBatchDM"),
  MenuBatchDN: () => import("./MenuBatchDN"),
  OverlayBatchDO: () => import("./OverlayBatchDO"),
  TabBatchDP: () => import("./TabBatchDP"),
  NavBatchDQ: () => import("./NavBatchDQ"),
  MenuBatchDR: () => import("./MenuBatchDR"),
  OverlayBatchDS: () => import("./OverlayBatchDS"),
  TabBatchDT: () => import("./TabBatchDT"),
  NavBatchDU: () => import("./NavBatchDU"),
  MenuBatchDV: () => import("./MenuBatchDV"),
  AccordionFamily: () => import("./AccordionFamily"),
  OverlayFamily: () => import("./OverlayFamily").then((m) => Object.fromEntries(m.OVERLAY_FAMILY.map((o: any) => [o.name, o.Component]))),
  BackgroundsFamily: () => import("./BackgroundsFamily"),
  TextAnimationFamily: () => import("./TextAnimationFamily"),
  EffectsFamily: () => import("./EffectsFamily"),
  HeroFamily: () => import("./HeroFamily"),
  CardBatchB: () => import("./CardBatchB.css").then(() => import("./CardBatchB")),
  ChartBatchB: () => import("./ChartBatchB.css").then(() => import("./ChartBatchB")),
  DataBatchB: () => import("./DataBatchB.css").then(() => import("./DataBatchB")),
  CardBatchC: () => import("./CardBatchC.css").then(() => import("./CardBatchC")),
  ChartBatchC: () => import("./ChartBatchC.css").then(() => import("./ChartBatchC")),
  DataBatchC: () => import("./DataBatchC.css").then(() => import("./DataBatchC")),
  OverlayPlusFamily: () => import("./OverlayPlusFamily"),
  PaginationFamily: () => import("./PaginationFamily"),
  TabBatchE: () => import("./TabBatchE"),
  ButtonFamilyC: () => import("./ButtonFamilyC"),
  InputFamilyC: () => import("./InputFamilyC"),
  FormsFamilyC: () => import("./FormsFamilyC"),
  ButtonFamilyD: () => import("./ButtonFamilyD"),
  InputFamilyD: () => import("./InputFamilyD"),
  FormsFamilyD: () => import("./FormsFamilyD"),
  MenuExtraFamily: () => import("./MenuExtraFamily"),
  ModalExtraFamily: () => import("./ModalExtraFamily"),
  GlassKitFamily: () => import("./GlassKitFamily.css").then(() => import("./GlassKitFamily")),
  GlassNavFamily: () => import("./GlassNavFamily.css").then(() => import("./GlassNavFamily")),
  GlassActionsFamily: () => import("./GlassActionsFamily.css").then(() => import("./GlassActionsFamily")),
  GlassDisplayFamily: () => import("./GlassDisplayFamily.css").then(() => import("./GlassDisplayFamily")),
  GlassFeedbackFamily: () => import("./GlassFeedbackFamily.css").then(() => import("./GlassFeedbackFamily")),
  GlassMarketingFamily: () => import("./GlassMarketingFamily.css").then(() => import("./GlassMarketingFamily")),
  GlassFileFamily: () => import("./GlassFileFamily.css").then(() => import("./GlassFileFamily")),
  GlassMedia2Family: () => import("./GlassMedia2Family.css").then(() => import("./GlassMedia2Family")),
  GlassLensFamily: () => import("./GlassLensFamily.css").then(() => import("./GlassLensFamily")),
  GlassShowFamily: () => import("./GlassShowFamily.css").then(() => import("./GlassShowFamily")),
  GlassToolbarFamily: () => import("./GlassToolbarFamily.css").then(() => import("./GlassToolbarFamily")),
  GlassBannerFamily: () => import("./GlassBannerFamily.css").then(() => import("./GlassBannerFamily")),
  GlassOver3Family: () => import("./GlassOver3Family.css").then(() => import("./GlassOver3Family")),
  NavBatchI: () => import("./NavBatchI"),
  GlassFeed2Family: () => import("./GlassFeed2Family.css").then(() => import("./GlassFeed2Family")),
  GlassSoc2Family: () => import("./GlassSoc2Family.css").then(() => import("./GlassSoc2Family")),
  GlassTimeFamily: () => import("./GlassTimeFamily.css").then(() => import("./GlassTimeFamily")),
  GlassNav3Family: () => import("./GlassNav3Family.css").then(() => import("./GlassNav3Family")),
  GlassCmdFamily: () => import("./GlassCmdFamily.css").then(() => import("./GlassCmdFamily")),
  GlassFlowFamily: () => import("./GlassFlowFamily.css").then(() => import("./GlassFlowFamily")),
  GlassInput2Family: () => import("./GlassInput2Family.css").then(() => import("./GlassInput2Family")),
  OverlayBatchH: () => import("./OverlayBatchH"),
  GlassProdFamily: () => import("./GlassProdFamily.css").then(() => import("./GlassProdFamily")),
  GlassMsgFamily: () => import("./GlassMsgFamily.css").then(() => import("./GlassMsgFamily")),
  GlassPriceFamily: () => import("./GlassPriceFamily.css").then(() => import("./GlassPriceFamily")),
  GlassOver2Family: () => import("./GlassOver2Family.css").then(() => import("./GlassOver2Family")),
  OverlayBatchL: () => import("./OverlayBatchL"),
  NavBatchM: () => import("./NavBatchM"),
  TabBatchP: () => import("./TabBatchP"),
  OverlayBatchQ: () => import("./OverlayBatchQ"),
  CheckboxFamily: () => import("./CheckboxFamily"),
  ComboboxFamily: () => import("./ComboboxFamily"),
  RangeFamily: () => import("./RangeFamily"),
  SelectFamily: () => import("./SelectFamily"),
  ToggleFamily: () => import("./ToggleFamily"),
  MenuBatchR: () => import("./MenuBatchR"),
  MenuBatchG: () => import("./MenuBatchG"),
  MenuBatchK: () => import("./MenuBatchK"),
  GlassExtraFamily: () => import("./GlassExtraFamily.css").then(() => import("./GlassExtraFamily")),
  GlassNav2Family: () => import("./GlassNav2Family.css").then(() => import("./GlassNav2Family")),
  GlassPickFamily: () => import("./GlassPickFamily.css").then(() => import("./GlassPickFamily")),
  GlassSeqFamily: () => import("./GlassSeqFamily.css").then(() => import("./GlassSeqFamily")),
  GlassCodeFamily: () => import("./GlassCodeFamily.css").then(() => import("./GlassCodeFamily")),
  TabBatchF: () => import("./TabBatchF"),
  TabBatchJ: () => import("./TabBatchJ"),
  GlassChatFamily: () => import("./GlassChatFamily.css").then(() => import("./GlassChatFamily")),
  GlassFormFamily: () => import("./GlassFormFamily.css").then(() => import("./GlassFormFamily")),
  GlassLayoutFamily: () => import("./GlassLayoutFamily.css").then(() => import("./GlassLayoutFamily")),
  GlassMediaFamily: () => import("./GlassMediaFamily.css").then(() => import("./GlassMediaFamily")),
  GlassSocialFamily: () => import("./GlassSocialFamily.css").then(() => import("./GlassSocialFamily")),
  GlassTableFamily: () => import("./GlassTableFamily.css").then(() => import("./GlassTableFamily")),
  NavExtraFamily: () => import("./NavExtraFamily"),
  NavSideFamily: () => import("./NavSideFamily"),
  ButtonFamilyB: () => import("./ButtonFamilyB"),
  InputFamilyB: () => import("./InputFamilyB"),
  FormsFamilyB: () => import("./FormsFamilyB"),
  TabBatchA: () => import("./TabBatchA.css").then(() => import("./TabBatchA")),
  TabBatchB: () => import("./TabBatchB.css").then(() => import("./TabBatchB")),
  TabBatchC: () => import("./TabBatchC.css").then(() => import("./TabBatchC")),
  TabBatchD: () => import("./TabBatchD.css").then(() => import("./TabBatchD")),
}

// Components that need props get a small stateful demo wrapper (what the lab pages did by hand).
const DEMOS: Record<string, (C: any) => React.ComponentType<any>> = {
  "ButtonFamily.PlayPauseMorphButton": (C) => function Demo() {
    const [playing, setPlaying] = React.useState(false)
    const [progress, setProgress] = React.useState(0)
    React.useEffect(() => {
      if (!playing) return
      const t = setInterval(() => setProgress((p) => (p >= 1 ? 0 : p + 0.02)), 120)
      return () => clearInterval(t)
    }, [playing])
    return <C playing={playing} onToggle={setPlaying} label="Sundown" progress={progress} />
  },
  "ButtonFamily.SubmitFlowButton": (C) => function Demo() {
    const [email, setEmail] = React.useState("")
    const [msg, setMsg] = React.useState("")
    return (
      <div className="flex w-full max-w-xs flex-col items-stretch gap-2">
        <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className="rounded-lg border border-border bg-background px-3 py-2 text-sm" />
        <C email={() => email} onState={(m: string) => setMsg(m)} />
        {msg && <p className="text-xs text-muted-foreground">{msg}</p>}
      </div>
    )
  },
}

// Overlay previews start open inside the contained stage (see .gmf-stagewrap), so the card shows what the component really looks like.
// Closing it (backdrop, Esc, buttons) brings the trigger back, which opens it again.
function openStage(C: any): React.ComponentType<any> {
  return function OpenStage() { return <C contained defaultOpen /> }
}

const cache = new Map<string, React.LazyExoticComponent<React.ComponentType<any>>>()

// A chunk can fail once on a slow or flaky network. Retry before giving up, and never cache a failure.
function loadWithRetry<T>(load: () => Promise<T>, tries = 3): Promise<T> {
  return load().catch((err) => {
    if (tries <= 1) throw err
    return new Promise<T>((res) => setTimeout(res, 400)).then(() => loadWithRetry(load, tries - 1))
  })
}

export function familyComponent(family: string, name: string) {
  const key = `${family}.${name}`
  let c = cache.get(key)
  if (!c) {
    c = React.lazy(() => loadWithRetry(() => loaders[family]()).catch((err) => { cache.delete(key); throw err }).then((m) => ({ default: DEMOS[key] ? DEMOS[key](m[name]) : (family === "ModalFamily" || family === "MenuFamily") && m[name] ? openStage(m[name]) : m[name] || (() => null) })))
    cache.set(key, c)
  }
  return c
}

class Boundary extends React.Component<{ children: React.ReactNode }, { err: boolean }> {
  state = { err: false }
  static getDerivedStateFromError() { return { err: true } }
  render() {
    return this.state.err
      ? <div className="flex items-center gap-2 text-xs text-muted-foreground">Preview failed to load <button type="button" className="rounded-md border border-border px-2 py-1 font-semibold text-foreground" onClick={() => this.setState({ err: false })}>Retry</button></div>
      : this.props.children
  }
}

// Some families keep their design tokens on a root class that the lab pages added by hand.
const ROOT: Record<string, string> = { InputFamily: "ifx", FormsFamily: "ffx", NavbarFamily: "nf-root", TableFamily: "tf-root", ToastFamily: "tf-root", ButtonFamily: "bf-page" }

export function LiveFamily({ family, name }: { family: string; name: string }) {
  const C = familyComponent(family, name)
  return (
    <div style={{ display: "contents" }} onClickCapture={(e) => { const a = (e.target as HTMLElement).closest?.("a"); if (a && (a.getAttribute("href") || "").startsWith("#")) e.preventDefault() }}>
    <Boundary>
      <React.Suspense fallback={<div className="h-6 w-6 animate-spin rounded-full border-2 border-muted border-t-primary" />}>
        {ROOT[family] ? <div className={ROOT[family]} style={family === "ButtonFamily" ? { background: "transparent", minHeight: 0, padding: 0, width: "100%", display: "flex", justifyContent: "center", alignItems: "center" } : { background: "transparent", minHeight: 0, padding: 0, width: "100%" }}><C /></div> : family === "ModalFamily" ? <div className="gmf gmf-stagewrap"><C /></div> : family === "MenuFamily" ? <div className="gm-card-stage" style={{ width: "100%", minHeight: 480, flex: "none", padding: "56px 0 0", alignItems: "flex-start" }}><C /></div> : <C />}
      </React.Suspense>
    </Boundary>
    </div>
  )
}

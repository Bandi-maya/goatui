"use client"

import React, { useState } from "react"
import Alert from "@/app/components/ui/alert"
import Badge from "@/app/components/ui/badge"
import Button from "@/app/components/ui/button"
import Steps from "@/app/components/ui/steps"
import TimePicker from "@/app/components/ui/time-picker"
import Rating from "@/app/components/ui/rating"
import Slider from "@/app/components/ui/slider"
import Switch from "@/app/components/ui/switch"
import Checkbox from "@/app/components/ui/checkbox"
import Calendar from "@/app/components/ui/calendar"
import { Trash2, UploadCloud } from "lucide-react"
import Tag from "@/app/components/ui/tag"
import Notification from "@/app/components/ui/notification"
import Chip from "@/app/components/ui/chip"
import Progress from "@/app/components/ui/progress"
import Skeleton from "@/app/components/ui/skeleton"
import Stepper from "@/app/components/ui/stepper"
import Modal from "@/app/components/ui/modal"
import AppModal from "@/app/components/ui/AppModal"
import Sheet from "@/app/components/ui/sheet"
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/app/components/ui/card"
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogFooter, DialogTitle, DialogDescription, DialogClose } from "@/app/components/ui/dialog"
import { Drawer, DrawerTrigger, DrawerContent, DrawerHeader, DrawerFooter, DrawerTitle, DrawerDescription, DrawerClose } from "@/app/components/ui/drawer"
import { Popover, PopoverTrigger, PopoverContent } from "@/app/components/ui/popover"
import { HoverCard, HoverCardTrigger, HoverCardContent } from "@/app/components/ui/hover-card"

// Preview demos for registry primitives that need children or props to show anything.
// The detail page prefers these over the bare component. Source shown to the user is unchanged.
const Stage = ({ children }: { children: React.ReactNode }) => <div className="flex w-full max-w-full flex-col items-center gap-4">{children}</div>

function ButtonDemo() {
  return <Stage><div className="flex flex-wrap items-center justify-center gap-3"><Button>Save changes</Button><Button variant="outline">Cancel</Button><Button variant="secondary">Secondary</Button><Button variant="ghost">Ghost</Button></div></Stage>
}
function AlertDemo() {
  return <div className="w-full max-w-md"><Alert variant="info" title="Heads up" description="Your changes are saved locally until you publish." /></div>
}
function BadgeDemo() {
  return <div className="flex flex-wrap items-center justify-center gap-2"><Badge>New</Badge><Badge variant="secondary">Beta</Badge><Badge variant="outline">Draft</Badge></div>
}
function ChipDemo() {
  const [on, setOn] = useState(["Design", "Code"])
  return <div className="flex flex-wrap items-center justify-center gap-2">{on.map((t) => <Chip key={t} label={t} onDelete={() => setOn(on.filter((x) => x !== t))} />)}{on.length === 0 && <Button size="sm" variant="outline" onClick={() => setOn(["Design", "Code"])}>Reset chips</Button>}</div>
}
function CardDemo() {
  return <div className="w-full max-w-sm"><Card><CardHeader><CardTitle>Project Atlas</CardTitle><CardDescription>Last edited 2 hours ago</CardDescription></CardHeader><CardContent><p className="text-sm text-muted-foreground">Twelve components shipped this week.</p></CardContent><CardFooter><Button size="sm">Open</Button></CardFooter></Card></div>
}
function ProgressDemo() {
  return <div className="w-full max-w-sm space-y-4"><Progress value={64} showLabel /><Progress value={90} variant="success" /></div>
}
function ProgressBarDemo() {
  return <div className="h-2 w-full max-w-xs overflow-hidden rounded-full bg-muted"><div className="h-full w-2/3 rounded-full bg-primary" /></div>
}
function SkeletonDemo() {
  return <div className="flex w-full max-w-sm items-center gap-4"><Skeleton className="h-12 w-12 shrink-0 rounded-full" /><div className="flex-1 space-y-2"><Skeleton className="h-4 w-full" /><Skeleton className="h-4 w-3/4" /></div></div>
}
function StepperDemo() {
  const [s, setS] = useState(1)
  return <div className="w-full max-w-lg space-y-4"><Stepper currentStep={s} onStepClick={setS} steps={[{ label: "Account" }, { label: "Profile" }, { label: "Review" }]} /><div className="flex justify-center gap-2"><Button size="sm" variant="outline" onClick={() => setS(Math.max(0, s - 1))}>Back</Button><Button size="sm" onClick={() => setS(Math.min(2, s + 1))}>Next</Button></div></div>
}
function OpenView({ title, text, actions, align }: { title: string; text: string; actions: string[]; align?: "bottom" | "side" }) {
  return (
    <div className="flex w-full flex-col items-center gap-3">
      <div className={"w-full rounded-xl border border-border bg-card p-4 text-left shadow-lg " + (align === "side" ? "max-w-[240px] self-end" : "max-w-xs")} aria-hidden="true">
        <p className="text-sm font-semibold">{title}</p>
        <p className="mt-1 text-xs text-muted-foreground">{text}</p>
        <div className="mt-3 flex justify-end gap-2">{actions.map((a, i) => <span key={a} className={"rounded-md px-2.5 py-1 text-xs font-medium " + (i === actions.length - 1 ? "bg-primary text-primary-foreground" : "border border-border")}>{a}</span>)}</div>
      </div>
    </div>
  )
}
function ModalDemo() {
  const [o, setO] = useState(false)
  return <div className="flex flex-col items-center gap-4"><OpenView title="Delete project" text="This cannot be undone." actions={["Cancel","Delete"]} /><Button onClick={() => setO(true)}>Open modal</Button><Modal isOpen={o} onClose={() => setO(false)} title="Delete project" description="This cannot be undone."><div className="flex justify-end gap-2"><Button variant="outline" onClick={() => setO(false)}>Cancel</Button><Button onClick={() => setO(false)}>Delete</Button></div></Modal></div>
}
function AppModalDemo() {
  const [o, setO] = useState(false)
  return <div className="flex flex-col items-center gap-4"><OpenView title="Invite your team" text="Share the workspace link with up to 10 people." actions={["Done"]} /><Button onClick={() => setO(true)}>Open app modal</Button><AppModal isOpen={o} onClose={() => setO(false)}><div className="space-y-4 p-6"><h3 className="text-lg font-semibold">Invite your team</h3><p className="text-sm text-muted-foreground">Share the workspace link with up to 10 people.</p><div className="flex justify-end"><Button onClick={() => setO(false)}>Done</Button></div></div></AppModal></div>
}
function SheetDemo() {
  const [o, setO] = useState(false)
  return <div className="flex flex-col items-center gap-4"><OpenView title="Filters" text="Narrow the list." actions={["Apply"]} /><Button onClick={() => setO(true)}>Open sheet</Button><Sheet isOpen={o} onClose={() => setO(false)} side="right" title="Filters" description="Narrow the list."><div className="pt-2"><Button onClick={() => setO(false)}>Apply</Button></div></Sheet></div>
}
function DialogDemo() {
  return <div className="flex flex-col items-center gap-4"><OpenView title="Rename file" text="Pick a new name for this file." actions={["Cancel","Save"]} /><Dialog><DialogTrigger asChild><Button>Open dialog</Button></DialogTrigger><DialogContent><DialogHeader><DialogTitle>Rename file</DialogTitle><DialogDescription>Pick a new name for this file.</DialogDescription></DialogHeader><DialogFooter><DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose><DialogClose asChild><Button>Save</Button></DialogClose></DialogFooter></DialogContent></Dialog></div>
}
function DrawerDemo() {
  return <div className="flex flex-col items-center gap-4"><OpenView title="Cart" text="2 items ready to check out." actions={["Checkout"]} /><Drawer><DrawerTrigger asChild><Button>Open drawer</Button></DrawerTrigger><DrawerContent><DrawerHeader><DrawerTitle>Cart</DrawerTitle><DrawerDescription>2 items ready to check out.</DrawerDescription></DrawerHeader><DrawerFooter><DrawerClose asChild><Button>Checkout</Button></DrawerClose></DrawerFooter></DrawerContent></Drawer></div>
}
function PopoverDemo() {
  return <div className="flex flex-col items-center gap-4"><OpenView title="Dimensions" text="Set width and height for the layer." actions={[]} /><Popover><PopoverTrigger asChild><Button variant="outline">Open popover</Button></PopoverTrigger><PopoverContent><div className="space-y-1 p-1"><p className="text-sm font-semibold">Dimensions</p><p className="text-xs text-muted-foreground">Set width and height for the layer.</p></div></PopoverContent></Popover></div>
}
function HoverCardDemo() {
  return <div className="flex flex-col items-center gap-4"><OpenView title="GOAT UI" text="Copy-paste components for React." actions={[]} /><HoverCard><HoverCardTrigger><Button variant="outline">Hover @goatui</Button></HoverCardTrigger><HoverCardContent><div className="space-y-1 p-1"><p className="text-sm font-semibold">GOAT UI</p><p className="text-xs text-muted-foreground">Copy-paste components for React.</p></div></HoverCardContent></HoverCard></div>
}

function StepsDemo() {
  const [a, setA] = useState(1)
  return <Steps antdStepActive={a} setAntdStepActive={setA} />
}
function TimePickerDemo() {
  const [t, setT] = useState("09:30 AM")
  return <div className="flex flex-col items-center gap-3"><TimePicker value={t} onValueChange={setT} /><p className="text-xs text-muted-foreground">Selected: {t}</p></div>
}
function RatingDemo() {
  const [v, setV] = useState(3)
  return <div className="flex flex-col items-center gap-2"><Rating value={v} onValueChange={setV} /><p className="text-xs text-muted-foreground">{v} of 5</p></div>
}
function RadioDemo() {
  const [v, setV] = useState("starter")
  return <div role="radiogroup" className="flex flex-col gap-2 text-sm">{[["starter", "Starter"], ["team", "Team"], ["scale", "Scale"]].map(([k, l]) => <label key={k} className="flex cursor-pointer items-center gap-2"><input type="radio" name="radio-demo" checked={v === k} onChange={() => setV(k)} className="h-4 w-4 accent-primary" />{l}</label>)}</div>
}
function SliderDemo() {
  const [v, setV] = useState(40)
  return <div className="w-full max-w-xs space-y-2"><Slider value={v} onValueChange={setV} /><p className="text-center text-xs text-muted-foreground">Volume {v}</p></div>
}
function SwitchDemo() {
  const [on, setOn] = useState(true)
  return <div className="flex items-center gap-3"><Switch checked={on} onCheckedChange={setOn} /><span className="text-sm">{on ? "Notifications on" : "Notifications off"}</span></div>
}
function CheckboxDemo() {
  const [on, setOn] = useState(true)
  return <label className="flex cursor-pointer items-center gap-3 text-sm"><Checkbox checked={on} onCheckedChange={(v: any) => setOn(!!v)} />Accept terms</label>
}
function CalendarDemo() {
  const [d, setD] = useState<Date | null>(new Date())
  return <div className="flex max-w-full flex-col items-center gap-2"><Calendar value={d} onChange={(x: Date) => setD(x)} /><p className="text-xs text-muted-foreground">{d ? d.toDateString() : "Pick a day"}</p></div>
}

const fmtSize = (n: number) => (n < 1024 ? n + " B" : n < 1048576 ? (n / 1024).toFixed(1) + " KB" : (n / 1048576).toFixed(1) + " MB")
function UploadDemo() {
  const [files, setFiles] = useState<File[]>([])
  const [over, setOver] = useState(false)
  const inputRef = React.useRef<HTMLInputElement>(null)
  const add = (l: FileList | null) => { if (l && l.length) setFiles((f) => [...f, ...Array.from(l)]) }
  return (
    <div className="w-full max-w-sm text-left">
      <input ref={inputRef} type="file" multiple className="sr-only" tabIndex={-1} aria-hidden="true" onChange={(e) => { add(e.target.files); e.target.value = "" }} />
      <div role="button" tabIndex={0} aria-label="Choose files to upload"
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); inputRef.current?.click() } }}
        onDragOver={(e) => { e.preventDefault(); setOver(true) }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => { e.preventDefault(); setOver(false); add(e.dataTransfer.files) }}
        className={"flex w-full cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed p-6 text-center transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary " + (over ? "border-primary bg-primary/5" : "border-border bg-card")}>
        <UploadCloud className="mb-2 h-8 w-8 text-primary" />
        <span className="text-xs font-bold text-foreground">Click to choose files or drag them here</span>
        <p className="mt-1 text-[11px] text-muted-foreground">Any file type. Nothing leaves your browser.</p>
      </div>
      {files.length > 0 && <ul className="mt-3 space-y-2">{files.map((f, i) => (
        <li key={f.name + i} className="flex items-center justify-between gap-3 rounded-xl border border-border bg-card p-2.5 text-xs">
          <span className="min-w-0 break-all font-semibold text-foreground">{f.name}</span>
          <span className="shrink-0 text-muted-foreground">{fmtSize(f.size)}</span>
          <button type="button" aria-label={"Remove " + f.name} onClick={() => setFiles(files.filter((_, j) => j !== i))} className="shrink-0 rounded p-1 text-muted-foreground transition-colors hover:text-foreground"><Trash2 className="h-3.5 w-3.5" /></button>
        </li>))}</ul>}
    </div>
  )
}

function TagDemo() {
  return <div className="flex flex-wrap items-center justify-center gap-2"><Tag label="Default" /><Tag variant="success" showDot label="Active" /><Tag variant="warning" showDot label="Pending" /><Tag variant="error" showDot label="Failed" /><Tag variant="info" label="Beta" /></div>
}
function NotificationDemo() {
  const [shown, setShown] = useState(true)
  const [note, setNote] = useState("")
  return (
    <div className="flex w-full max-w-sm flex-col items-center gap-3">
      {shown ? <Notification variant="success" duration={3600000} title="Deploy finished" description="goat-ui build 118 is live on production." onClose={() => setShown(false)} actions={[{ label: "View logs", onClick: () => setNote("Opening logs...") }]} /> : <Button size="sm" variant="outline" onClick={() => { setShown(true); setNote("") }}>Show notification</Button>}
      {note && <p className="text-xs text-muted-foreground">{note}</p>}
    </div>
  )
}

export const REGISTRY_DEMOS: Record<string, React.ComponentType> = {
  Button: ButtonDemo, Alert: AlertDemo, Badge: BadgeDemo, Chip: ChipDemo, Card: CardDemo, Progress: ProgressDemo, ProgressBar: ProgressBarDemo,
  Skeleton: SkeletonDemo, Stepper: StepperDemo, Modal: ModalDemo, AppModal: AppModalDemo, Sheet: SheetDemo, Dialog: DialogDemo, Drawer: DrawerDemo,
  Steps: StepsDemo, TimePicker: TimePickerDemo, Rating: RatingDemo, Radio: RadioDemo, Slider: SliderDemo, Switch: SwitchDemo, Checkbox: CheckboxDemo, Calendar: CalendarDemo,
  Upload: UploadDemo, Tag: TagDemo, Notification: NotificationDemo,
  Popover: PopoverDemo, HoverCard: HoverCardDemo,
}

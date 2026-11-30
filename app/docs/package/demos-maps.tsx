"use client";

import * as React from "react";
import type { ReactElement } from "react";
import { AddressAutocompleteList, DeliveryRadiusSlider, DistanceEtaPill, GeofenceBadge, LiveTrackingCard, LocationPickerCard, MapMarkerLabel, PinDropSheet, PlaceResultRow, RouteStepsList, SavedPlaceChips, StoreLocatorItem, type AddressSuggestion } from "@goatui/react";

const Frame = ({ children }: { children: React.ReactNode }) => <div className="max-w-md space-y-3 rounded-xl border border-border bg-background p-5 text-sm">{children}</div>;
const btn = "inline-flex min-h-11 items-center rounded-lg border border-border bg-card px-4 font-medium";

function Picker() {
  const [v, setV] = React.useState<{ label: string; address?: string } | null>({ label: "Home", address: "12 Oak Street, Austin" });
  const [loc, setLoc] = React.useState(false);
  return <Frame><LocationPickerCard value={v} locating={loc} onChangeClick={() => setV({ label: "Office", address: "400 Congress Ave, Austin" })} onUseCurrent={() => { setLoc(true); setTimeout(() => { setLoc(false); setV({ label: "Current location" }); }, 800); }} /></Frame>;
}
const all: AddressSuggestion[] = [{ id: "1", primary: "12 Oak Street", secondary: "Austin, TX" }, { id: "2", primary: "12 Oak Avenue", secondary: "Round Rock, TX" }, { id: "3", primary: "120 Elm Street", secondary: "Austin, TX" }];
function Autocomplete() {
  const [q, setQ] = React.useState("");
  const list = all.filter((s) => s.primary.toLowerCase().includes(q.trim().toLowerCase()));
  return <Frame><AddressAutocompleteList label="Delivery address" value={q} onValueChange={setQ} suggestions={list} onSelect={(s) => setQ(`${s.primary}, ${s.secondary}`)} /><div className="h-40" /></Frame>;
}
function Place() { const [s, setS] = React.useState(false); return <Frame><PlaceResultRow name="Cafe Nero" category="Cafe" address="3 High St" distance="400 m" rating={4.3} status="Open until 9 PM" statusTone="open" selected={s} onSelect={() => setS((x) => !x)} /></Frame>; }
function Steps() {
  const [i, setI] = React.useState(1);
  return <Frame><RouteStepsList currentIndex={i} steps={[{ id: "a", instruction: "Head north on Main St", distanceMeters: 200 }, { id: "b", instruction: "Turn left on Elm St", maneuver: "left", distanceMeters: 1500, durationSeconds: 120 }, { id: "c", instruction: "Take the roundabout, second exit", maneuver: "roundabout", distanceMeters: 800 }, { id: "d", instruction: "Arrive at 5 Elm St", maneuver: "arrive" }]} /><button className={btn} onClick={() => setI((n) => (n + 1) % 4)}>Next step</button></Frame>;
}
function Pill() { return <Frame><div className="flex flex-wrap gap-2"><DistanceEtaPill mode="drive" durationSeconds={720} distanceMeters={3400} /><DistanceEtaPill mode="walk" durationSeconds={600} distanceMeters={800} /><DistanceEtaPill mode="bike" durationSeconds={1500} distanceMeters={6200} units="imperial" /><DistanceEtaPill mode="transit" durationSeconds={2400} /></div></Frame>; }
function Marker() {
  const [s, setS] = React.useState(0);
  return <Frame><div className="relative h-40 rounded-lg bg-muted" style={{ backgroundImage: "linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)", backgroundSize: "24px 24px" }}>{[["Depot", 25, 60], ["Store", 60, 45], ["Drop", 80, 85]].map(([l, x, y], i) => <div key={String(l)} className="absolute" style={{ left: `${x}%`, top: `${y}%` }}><MapMarkerLabel label={String(l)} index={i + 1} tone={i === 0 ? "accent" : "default"} selected={s === i} onSelect={() => setS(i)} /></div>)}</div></Frame>;
}
function Saved() {
  const [id, setId] = React.useState<string | null>("h");
  return <Frame><SavedPlaceChips places={[{ id: "h", label: "Home", kind: "home" }, { id: "w", label: "Work", kind: "work" }, { id: "g", label: "Gym" }]} selectedId={id} onSelect={(p) => setId(p.id)} onAdd={() => {}} /></Frame>;
}
function Store() { return <Frame><ul className="space-y-2"><StoreLocatorItem name="Main Store" address="9 Park Rd" distance="2.1 km" open hours="until 8 PM" phone="+1 555 010 2000" services={["Pickup", "Returns"]} directionsHref="https://example.com" selected /><StoreLocatorItem name="Mall Kiosk" address="Level 2, City Mall" distance="4.8 km" open={false} hours="opens 10 AM" /></ul></Frame>; }
function Radius() { return <Frame><DeliveryRadiusSlider defaultValue={6} max={20} helper={(v) => (v > 10 ? "Fee applies beyond 10 km" : "Free delivery")} /></Frame>; }
function Tracking() {
  const [t] = React.useState(() => Date.now());
  return <Frame><LiveTrackingCard title="Order 1042" subject="Sam, courier" status="en-route" eta="6:40 PM" progress={60} lastUpdated={new Date(t - 20000)} actions={<button className={btn}>Call courier</button>} /><LiveTrackingCard title="Order 1043" status="en-route" eta="7:05 PM" progress={30} lastUpdated={new Date(t - 600000)} /></Frame>;
}
function Fence() { return <Frame><div className="flex flex-wrap gap-2"><GeofenceBadge state="inside" zone="Downtown" /><GeofenceBadge state="entering" zone="Campus" /><GeofenceBadge state="exiting" zone="Campus" /><GeofenceBadge state="outside" zone="Downtown" /><GeofenceBadge state="unknown" /></div></Frame>; }
function Sheet() {
  const [o, setO] = React.useState(false);
  return <Frame><button className={btn} onClick={() => setO(true)}>Drop pin</button><PinDropSheet open={o} address="5 Elm St, Austin" coordinates={{ lat: 30.26715, lng: -97.74306 }} onConfirm={() => setO(false)} onCancel={() => setO(false)} /></Frame>;
}

export const MAPS_DEMOS: Record<string, () => ReactElement> = {
  "location-picker-card": () => <Picker />,
  "address-autocomplete-list": () => <Autocomplete />,
  "place-result-row": () => <Place />,
  "route-steps-list": () => <Steps />,
  "distance-eta-pill": () => <Pill />,
  "map-marker-label": () => <Marker />,
  "saved-place-chips": () => <Saved />,
  "store-locator-item": () => <Store />,
  "delivery-radius-slider": () => <Radius />,
  "live-tracking-card": () => <Tracking />,
  "geofence-badge": () => <Fence />,
  "pin-drop-sheet": () => <Sheet />,
};

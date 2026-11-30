"use client";

import * as React from "react";
import {
  CommuteWeekRow, DayPassCard, DeskZoneTile, EquipmentCheckoutRow, FacilityIssueRow, LockerAssignTile, OfficeOccupancyMeter, ParkingRequestRow, RoomAvailabilityStrip,
  TeamZoneChips, VisitorCheckInRow, WifiPrinterStatusRow,
} from "@goatui/react";

const Visitors = () => { const [s, setS] = React.useState<("expected" | "arrived" | "left")[]>(["expected", "arrived", "left"]); const set = (i: number, v: "expected" | "arrived" | "left") => setS(s.map((x, k) => (k === i ? v : x)));
  return <ul className="flex w-full max-w-md flex-col gap-2">{[["Asha Rao", "Northwind", "Ravi", "10:30"], ["Tom Bell", "Fabrikam", "Priya", "11:15"], ["Lena Ortiz", "", "Ravi", "09:00"]].map((v, i) => <VisitorCheckInRow key={v[0]} visitor={v[0]} company={v[1] || undefined} host={v[2]} time={v[3]} state={s[i]} onCheckIn={() => set(i, "arrived")} onCheckOut={() => set(i, "left")} />)}</ul>; };
const Lockers = () => { const [a, setA] = React.useState<string | undefined>(undefined); return <div className="flex flex-wrap gap-3"><LockerAssignTile number="14" bank="North bank" assignedTo={a} until="31 Dec" onAssign={() => setA("Maya")} onRelease={() => setA(undefined)} /><LockerAssignTile number="15" bank="North bank" assignedTo="Ravi" until="15 Dec" /></div>; };

export const OFFICE_DEMOS: Record<string, () => React.ReactElement> = {
  "desk-zone-tile": () => <div className="flex flex-col gap-3"><DeskZoneTile zone="Quiet zone" floor="Floor 2" total={12} free={4} tags={["Window", "Standing desks"]} onBook={() => undefined} /><DeskZoneTile zone="Open plan" floor="Floor 1" total={20} free={0} onBook={() => undefined} /></div>,
  "room-availability-strip": () => <div className="flex w-full max-w-md flex-col gap-3"><RoomAvailabilityStrip room="Oak room" capacity={8} busy={[[9, 10.5], [13, 14], [15.5, 17]]} now={11.25} /><RoomAvailabilityStrip room="Birch room" capacity={4} busy={[[10, 12]]} now={10.5} /></div>,
  "visitor-check-in-row": () => <Visitors />,
  "locker-assign-tile": () => <Lockers />,
  "office-occupancy-meter": () => <div className="flex w-full max-w-md flex-col gap-3"><OfficeOccupancyMeter present={34} capacity={120} /><OfficeOccupancyMeter present={96} capacity={120} label="Floor 2" /></div>,
  "commute-week-row": () => <CommuteWeekRow defaultPlan={["office", "home", "office", "office", "off"]} leaveBy="08:15" />,
  "parking-request-row": () => <ul className="flex w-full max-w-md flex-col gap-2"><ParkingRequestRow date="Tue 3 Dec" plate="KA01 AB 1234" state="approved" spot="B12" onCancel={() => undefined} /><ParkingRequestRow date="Wed 4 Dec" plate="KA01 AB 1234" state="waitlist" position={3} onCancel={() => undefined} /><ParkingRequestRow date="Thu 5 Dec" plate="KA01 AB 1234" state="requested" onCancel={() => undefined} /></ul>,
  "equipment-checkout-row": () => <ul className="flex w-full max-w-md flex-col gap-2"><EquipmentCheckoutRow item="Projector" tag="AV-014" onCheckOut={() => undefined} /><EquipmentCheckoutRow item="Laptop stand" tag="DK-221" heldBy="Priya" dueOn="Fri 6 Dec" onReturn={() => undefined} /><EquipmentCheckoutRow item="Camera kit" tag="AV-032" heldBy="Ravi" dueOn="Mon 25 Nov" overdue onReturn={() => undefined} /></ul>,
  "team-zone-chips": () => <TeamZoneChips defaultValue="design" zones={[{ id: "design", team: "Design", zone: "North", inToday: 6 }, { id: "eng", team: "Engineering", zone: "East", inToday: 14 }, { id: "legal", team: "Legal", zone: "West", inToday: 0 }, { id: "ops", team: "Ops", zone: "South", inToday: 3 }]} />,
  "day-pass-card": () => <div className="flex flex-col gap-3"><DayPassCard site="Hub North" date="Mon 2 Dec" code="4821" state="valid" price="Rs 600" includes={["Desk", "Coffee", "Wi-Fi"]} onUse={() => undefined} /><DayPassCard site="Hub North" date="Fri 29 Nov" code="1930" state="used" price="Rs 600" /></div>,
  "wifi-printer-status-row": () => <WifiPrinterStatusRow services={[{ id: "w", name: "Wi-Fi", state: "online", detail: "220 Mbps" }, { id: "p", name: "Printer 2F", state: "offline", detail: "Paper jam" }, { id: "v", name: "VPN", state: "slow", detail: "High latency" }]} />,
  "facility-issue-row": () => <ul className="flex w-full max-w-md flex-col gap-2"><FacilityIssueRow title="Broken blind" place="Floor 2, east window" stage="in-progress" age="2 days ago" alsoReported={3} onMeToo={() => undefined} /><FacilityIssueRow title="Kitchen tap drips" place="Floor 1" stage="reported" age="today" alsoReported={0} onMeToo={() => undefined} /><FacilityIssueRow title="Lift 2 light out" place="Lobby" stage="fixed" age="last week" /></ul>,
};

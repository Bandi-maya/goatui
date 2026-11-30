"use client";

import * as React from "react";
import {
  HostelDormBedRow, HostelRoomTypeRow, HostelCheckinRow, HostelLockerRow, HostelKitchenRotaRow, HostelBreakfastRow, HostelEventRow, HostelLaundryTokenRow, HostelLinenHireRow, HostelCityTaxRow, HostelLuggageRow, HostelBuddyBoardRow,
} from "@goatui/react";

const W = "flex w-full max-w-md flex-col gap-2";

export const HOSTEL_DEMOS: Record<string, () => React.ReactElement> = {
  "hostel-dorm-bed-row": () => <HostelDormBedRow dorm="Mixed 8-bed dorm" price={22} defaultSelected="3" beds={[{ id: "1", label: "1", kind: "lower", taken: true }, { id: "2", label: "2", kind: "upper" }, { id: "3", label: "3", kind: "lower" }, { id: "4", label: "4", kind: "upper", taken: true }, { id: "5", label: "5", kind: "pod" }, { id: "6", label: "6", kind: "pod" }, { id: "7", label: "7", kind: "lower" }, { id: "8", label: "8", kind: "upper" }]} />,
  "hostel-room-type-row": () => <HostelRoomTypeRow defaultSelected="dbl" rooms={[{ id: "dbl", name: "Private double", sleeps: 2, price: 78, beds: "Double bed", left: 3 }, { id: "twin", name: "Private twin", sleeps: 2, price: 72, beds: "Two single beds", left: 1 }, { id: "bunk", name: "Family bunk room", sleeps: 4, price: 110, beds: "Two bunk beds", left: 0 }]} />,
  "hostel-checkin-row": () => <div className={W}><HostelCheckinRow from="14:00" until="22:00" lateNote="Use the code sent by email after 22:00" defaultLate /><HostelCheckinRow from="14:00" until="22:00" /></div>,
  "hostel-locker-row": () => <div className={W}><HostelLockerRow locker="14" size="Fits a 65 L bag" padlockFee={3} defaultHire /><HostelLockerRow locker="15" size="Fits a 45 L bag" padlockFee={0} /></div>,
  "hostel-kitchen-rota-row": () => <HostelKitchenRotaRow shifts={[{ id: "a", day: "Wed", task: "Wash up after dinner", mine: true, done: true }, { id: "b", day: "Thu", task: "Wipe the hobs", mine: true }, { id: "c", day: "Fri", task: "Empty the bins" }]} />,
  "hostel-breakfast-row": () => <div className={W}><HostelBreakfastRow included hours="07:30 to 10:00" items="Toast, cereal, fruit, tea and coffee" /><HostelBreakfastRow included={false} hours="07:30 to 10:00" price={5} /></div>,
  "hostel-event-row": () => <div className={W}><HostelEventRow event="Pasta night" when="19:30, Common room" going={5} spotsLeft={4} defaultJoined /><HostelEventRow event="Pub quiz" when="21:00, Harbour Bar" going={11} spotsLeft={0} /></div>,
  "hostel-laundry-token-row": () => <HostelLaundryTokenRow tokenPrice={2} perWash={2} defaultCount={4} />,
  "hostel-linen-hire-row": () => <HostelLinenHireRow items={[{ id: "sheet", name: "Sheet set", price: 4, hired: true }, { id: "towel", name: "Towel", price: 3 }, { id: "pillow", name: "Pillowcase", price: 0 }]} />,
  "hostel-city-tax-row": () => <div className={W}><HostelCityTaxRow rate={2} nights={3} guests={2} payAt="Pay at the desk" /><HostelCityTaxRow rate={2} nights={3} guests={2} exempt={2} /></div>,
  "hostel-luggage-row": () => <HostelLuggageRow checkout="10:30" storedUntil="Until 20:00" fee={2} defaultStore />,
  "hostel-buddy-board-row": () => <HostelBuddyBoardRow posts={[{ id: "a", name: "Mia", plan: "Walking tour of the old town", when: "Tomorrow 10:00", joined: true }, { id: "b", name: "Jonas", plan: "Day trip to the lake", when: "Saturday 08:30" }]} />,
};

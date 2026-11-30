"use client";

import * as React from "react";
import {
  FerrySailingRow, FerryFareRow, FerryCabinRow, FerryBoardingRow, FerryNoticeRow, FerryBagRow, FerryPetRow, FerryReturnRow, FerryFoodRow, FerryPortRow, FerryAmendRow, FerryRefRow,
} from "@goatui/react";

export const FERRYBOOK_DEMOS: Record<string, () => React.ReactElement> = {
  "ferry-sailing-row": () => <FerrySailingRow from="Harbour Quay" to="Isle of Mara" defaultSelected="b" sailings={[{ id: "a", departs: "09:00", arrives: "11:10", duration: "2 h 10 min", vessel: "Mara Star" }, { id: "b", departs: "14:30", arrives: "16:45", duration: "2 h 15 min", vessel: "Sea Finch" }, { id: "c", departs: "18:15", arrives: "20:25", duration: "2 h 10 min", vessel: "Mara Star" }]} />,
  "ferry-fare-row": () => <FerryFareRow adultFare={34} childFare={17} defaultAdults={2} defaultChildren={1} defaultVehicle="car" vehicles={[{ id: "foot", name: "Foot passengers", fare: 0 }, { id: "car", name: "Car", fare: 84, note: "Up to 1.9 m high" }, { id: "van", name: "Van", fare: 112, note: "Up to 2.4 m high" }]} />,
  "ferry-cabin-row": () => <FerryCabinRow deck="Deck 4" defaultSelected="4012" options={[{ id: "4010", label: "4010", beds: 2, taken: true }, { id: "4012", label: "4012", beds: 2 }, { id: "4014", label: "4014", beds: 4 }, { id: "s22c", label: "22C" }, { id: "s22d", label: "22D", taken: true }, { id: "s23a", label: "23A" }]} />,
  "ferry-boarding-row": () => <FerryBoardingRow checkInCloses="13:45, 45 min before sailing" footCloses="14:10" vehicleCloses="14:00" lane="Lane 6" />,
  "ferry-notice-row": () => <FerryNoticeRow level="delay" headline="Sailing delayed by weather" message="New departure 15:30, set by the operator. Updates on the ticket page." choices={[{ id: "keep", label: "Keep my sailing" }, { id: "move", label: "Move to a later sailing" }, { id: "refund", label: "Ask for a refund" }]} defaultChosen="keep" />,
  "ferry-bag-row": () => <FerryBagRow note="Bikes go on the car deck" items={[{ id: "bag", name: "Large bag", fee: 0, max: 3, count: 1 }, { id: "bike", name: "Bicycle", fee: 8, max: 4, count: 2 }]} />,
  "ferry-pet-row": () => <FerryPetRow where="Kennels on deck 3" fee={12} docs={[{ id: "pass", label: "Pet passport", received: true }, { id: "chip", label: "Microchip record", received: false }]} />,
  "ferry-return-row": () => <FerryReturnRow defaultSelected="r2" options={[{ id: "r1", date: "20 Oct", departs: "09:30", fare: 0 }, { id: "r2", date: "21 Oct", departs: "16:30", fare: 48 }]} />,
  "ferry-food-row": () => <FerryFoodRow collect="Collect at the cafe on deck 5" items={[{ id: "a", name: "Breakfast roll", price: 6.5, added: true }, { id: "b", name: "Veggie pasty", price: 5, note: "Vegetarian" }, { id: "c", name: "Tea and cake", price: 4.25 }]} />,
  "ferry-port-row": () => <FerryPortRow port="Mara Town" arrives="16:45" terminal="Berth 2, ferry terminal" defaultOpen onward={[{ id: "a", mode: "Bus 12", note: "Stop B, every 20 min" }, { id: "b", mode: "Taxi rank", note: "Outside the terminal hall" }, { id: "c", mode: "Walk to town", note: "10 min along the quay" }]} />,
  "ferry-amend-row": () => <FerryAmendRow cutoff="Free changes until 24 h before sailing" changeFee={10} refund={62} />,
  "ferry-ref-row": () => <FerryRefRow reference="MR48K2" status="confirmed" summary="2 adults, 1 child, 1 car" />,
};

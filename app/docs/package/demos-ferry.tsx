"use client";

import * as React from "react";
import {
  BikeLuggageRow, BoardingGroupRow, CheckinClosingRow, CrossingFareRow, FootPassengerRow, GateBerthRow,
  MealPreorderRow, PetOnBoardRow, ReturnFlexRow, SailingClassRow, SailingDelayRow, VehicleOnBoardRow,
} from "@goatui/react";

const W = "flex w-full max-w-md flex-col gap-2";

export const FERRY_DEMOS: Record<string, () => React.ReactElement> = {
  "crossing-fare-row": () => <div className={W}><CrossingFareRow departs="09:30" arrives="11:15" duration="1 h 45 min" route="Harbour Quay to Island Pier" fare={24} defaultSelected /><CrossingFareRow departs="13:00" arrives="14:45" duration="1 h 45 min" route="Harbour Quay to Island Pier" fare={28} /></div>,
  "vehicle-on-board-row": () => <VehicleOnBoardRow defaultSelected="car" vehicles={[{ id: "car", name: "Car", limit: "up to 5.5 m long", fare: 65 }, { id: "van", name: "Van", limit: "up to 6.5 m long", fare: 95 }, { id: "moto", name: "Motorbike", fare: 18 }]} />,
  "foot-passenger-row": () => <FootPassengerRow adultFare={24} childFare={12} childAges="ages 5 to 15" defaultAdultCount={2} defaultChildCount={1} />,
  "sailing-class-row": () => <SailingClassRow defaultSelected="seat" classes={[{ id: "seat", name: "Standard seat", left: 84, detail: "Open seating" }, { id: "recl", name: "Reclining seat", extra: 12, left: 2, detail: "Reserved" }, { id: "cabin", name: "Private cabin", extra: 55, left: 0, detail: "Two berths" }]} />,
  "sailing-delay-row": () => <div className={W}><SailingDelayRow sailing="09:30 Harbour Quay" status="on-time" /><SailingDelayRow sailing="13:00 Harbour Quay" status="delayed" delayMinutes={25} newDeparture="13:25" note="Late arrival of the previous crossing" /><SailingDelayRow sailing="18:30 Harbour Quay" status="cancelled" note="See the operator for other sailings" /></div>,
  "checkin-closing-row": () => <div className={W}><CheckinClosingRow sailing="09:30 Harbour Quay" minutesLeft={80} closesAt="08:45" /><CheckinClosingRow sailing="13:00 Harbour Quay" minutesLeft={12} closesAt="12:15" /><CheckinClosingRow sailing="07:00 Harbour Quay" minutesLeft={-5} /></div>,
  "pet-on-board-row": () => <PetOnBoardRow defaultSelected="kennel" places={[{ id: "kennel", name: "Kennel deck", fee: 15, left: 2 }, { id: "cabin", name: "Pet friendly cabin", fee: 25, left: 0 }, { id: "car", name: "Stay in vehicle", fee: 0, left: 20 }]} />,
  "bike-luggage-row": () => <BikeLuggageRow bikeFee={6} bagFee={3} bagsIncluded={2} defaultBikes={1} defaultBags={4} />,
  "boarding-group-row": () => <div className={W}><BoardingGroupRow group="A" who="Vehicles, rows 1 to 4" state="boarding" /><BoardingGroupRow group="B" who="Vehicles, rows 5 to 8" state="waiting" starts="09:05" /><BoardingGroupRow group="C" who="Foot passengers" state="closed" /></div>,
  "meal-preorder-row": () => <MealPreorderRow defaultQuantities={{ fish: 2, veg: 1 }} meals={[{ id: "fish", name: "Fish and chips", price: 9.5 }, { id: "veg", name: "Vegetable curry", price: 8.5, note: "Vegetarian" }, { id: "kids", name: "Kids pasta", price: 5 }]} />,
  "return-flex-row": () => <div className={W}><ReturnFlexRow returnSailing="Return Sun 14 Sep, 16:00" fee={8} terms="change up to 2 hours before departure" defaultChecked /><ReturnFlexRow returnSailing="Return Sun 14 Sep, 18:30" fee={0} /></div>,
  "gate-berth-row": () => <div className={W}><GateBerthRow port="Harbour Quay" gate="Gate 3" berth="Berth 2" note="Shown by the operator at check in" /><GateBerthRow port="Island Pier" /></div>,
};

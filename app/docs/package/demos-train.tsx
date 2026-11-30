"use client";

import * as React from "react";
import {
  TrainTimesRow, TrainChangesRow, SeatCoachRow, FareTypeRow, RailcardDiscountRow, CarriagePreferenceRow, PlatformAnnouncedRow, TrainDelayStatusRow, BikeSpaceRow, SeasonTicketRow, TicketDeliveryRow, GroupSaveRow,
} from "@goatui/react";

const W = "flex w-full max-w-md flex-col gap-2";

export const TRAIN_DEMOS: Record<string, () => React.ReactElement> = {
  "train-times-row": () => <div className={W}><TrainTimesRow departs="09:30" arrives="11:45" from="Northgate" to="Harbour City" duration="2 h 15 min" /><TrainTimesRow departs="22:40" arrives="00:55" from="Northgate" to="Harbour City" duration="2 h 15 min" nextDay /></div>,
  "train-changes-row": () => <div className={W}><TrainChangesRow changes={[]} /><TrainChangesRow changes={[{ station: "Midford", waitMinutes: 12, note: "Same platform" }]} /><TrainChangesRow changes={[{ station: "Midford", waitMinutes: 4 }, { station: "Eastbridge", waitMinutes: 18, note: "Change platform" }]} /></div>,
  "seat-coach-row": () => <div className={W}><SeatCoachRow coach="C" seat="42" kind="window" reserved note="Facing the direction of travel" /><SeatCoachRow coach="C" reserved={false} /></div>,
  "fare-type-row": () => <FareTypeRow defaultSelected="adv" fares={[{ id: "flex", name: "Flexible", price: 78, terms: "Change or refund before departure" }, { id: "adv", name: "Advance", price: 34, terms: "Fixed train, change for a fee" }]} />,
  "railcard-discount-row": () => <div className={W}><RailcardDiscountRow card="Young Persons Railcard" percent={30} fare={60} terms="Not valid before 09:30 on weekdays" defaultChecked /><RailcardDiscountRow card="Senior Railcard" percent={33} fare={60} /></div>,
  "carriage-preference-row": () => <CarriagePreferenceRow defaultQuiet tableOffered={false} />,
  "platform-announced-row": () => <div className={W}><PlatformAnnouncedRow station="Northgate" platform="4" announced="09:12" /><PlatformAnnouncedRow station="Midford" /></div>,
  "train-delay-status-row": () => <div className={W}><TrainDelayStatusRow train="09:30 to Harbour City" status="on-time" scheduled="11:45" /><TrainDelayStatusRow train="10:30 to Harbour City" status="delayed" scheduled="12:45" expected="13:05" reason="Late arrival of the train set" /><TrainDelayStatusRow train="11:30 to Harbour City" status="cancelled" reason="See the operator for options" /></div>,
  "bike-space-row": () => <div className={W}><BikeSpaceRow left={3} fee={5} note="Reservation is required" /><BikeSpaceRow left={1} fee={0} /><BikeSpaceRow left={0} fee={5} /></div>,
  "season-ticket-row": () => <SeasonTicketRow route="Northgate to Harbour City" defaultSelected="m" lengths={[{ id: "w", label: "Weekly", price: 95, days: 7 }, { id: "m", label: "Monthly", price: 320, days: 30 }, { id: "y", label: "Annual", price: 3100, days: 365 }]} />,
  "ticket-delivery-row": () => <TicketDeliveryRow defaultSelected="mobile" options={[{ id: "mobile", name: "Mobile ticket", fee: 0, note: "Ready to scan on your phone" }, { id: "collect", name: "Collect at station", fee: 0, note: "Bring the card used to pay" }, { id: "post", name: "Posted ticket", fee: 3.5, note: "Sent to your address" }]} />,
  "group-save-row": () => <div className={W}><GroupSaveRow travellers={4} minTravellers={3} percent={20} fare={30} /><GroupSaveRow travellers={2} minTravellers={3} percent={20} fare={30} /></div>,
};

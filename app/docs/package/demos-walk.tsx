"use client";

import * as React from "react";
import {
  WalkRouteRow, WalkAscentRow, WalkGroupRow, WalkKitRow, WalkMeetingRow, WalkPaceRow, WalkHutRow, WalkStopRow, WalkWeatherRow, WalkLuggageRow, WalkPriceRow, WalkReportRow,
} from "@goatui/react";

const W = "flex w-full max-w-md flex-col gap-2";

export const WALK_DEMOS: Record<string, () => React.ReactElement> = {
  "walk-route-row": () => <WalkRouteRow route="Three huts ridge walk" defaultSelected="b" sections={[{ id: "a", from: "Valley car park", to: "Lower hut", km: 5.5 }, { id: "b", from: "Lower hut", to: "Stone Pass", km: 7 }, { id: "c", from: "Stone Pass", to: "Lake lodge", km: 4.5 }]} />,
  "walk-ascent-row": () => <WalkAscentRow ascent={940} descent={1020} profile={[820, 1180, 1460, 1710, 1500, 1240, 980]} />,
  "walk-group-row": () => <div className={W}><WalkGroupRow guide="Ana Petrova" guideNote="Mountain leader, 12 years guiding" booked={8} maxGroup={12} perGuide={8} defaultParty={2} /><WalkGroupRow guide="Tomas Reyes" booked={10} maxGroup={10} perGuide={8} /></div>,
  "walk-kit-row": () => <WalkKitRow items={[{ id: "a", label: "Waterproof jacket", required: true, packed: true }, { id: "b", label: "Walking boots", required: true }, { id: "c", label: "Headtorch" }, { id: "d", label: "Water bottle, 1.5 litres", required: true, packed: true }]} />,
  "walk-meeting-row": () => <WalkMeetingRow meeting="Valley car park" time="08:00" defaultSelected="own" transfers={[{ id: "own", name: "Meet at the start", detail: "Valley car park", fee: 0 }, { id: "bus", name: "Minibus from the station", detail: "Leaves 07:30", fee: 12 }]} />,
  "walk-pace-row": () => <div className={W}><WalkPaceRow grade={2} label="Gentle" pace="About 2.5 km/h with stops" hours="4 to 5 hours a day" /><WalkPaceRow grade={4} label="Demanding" pace="About 3.5 km/h with stops" hours="7 to 8 hours a day" /></div>,
  "walk-hut-row": () => <WalkHutRow nights={[{ id: "a", night: "Night 1", name: "Lower hut", height: "1,850 m", bedsLeft: 6, reserved: true }, { id: "b", night: "Night 2", name: "Stone Pass hut", height: "2,310 m", bedsLeft: 1 }, { id: "c", night: "Night 3", name: "Lake lodge", height: "1,420 m", bedsLeft: 0 }]} />,
  "walk-stop-row": () => <WalkStopRow stops={[{ id: "a", km: 3.2, place: "Spring at the boulder field", kind: "water" }, { id: "b", km: 8.5, place: "Lower hut terrace", kind: "meal", note: "Packed lunch handed out" }, { id: "c", km: 13, place: "Stone Pass stream", kind: "water" }]} />,
  "walk-weather-row": () => <div className={W}><WalkWeatherRow day="Friday" call="go" decided="at 07:00" /><WalkWeatherRow day="Saturday" call="watch" decided="at the meeting point" reason="Cloud expected on the ridge" /><WalkWeatherRow day="Sunday" call="called-off" decided="Saturday 18:00" reason="Operator decision" instead="Valley walk, same meeting point" /></div>,
  "walk-luggage-row": () => <WalkLuggageRow defaultSelected="own" options={[{ id: "own", name: "Carry your own bag", fee: 0 }, { id: "xfer", name: "Bag sent to the next hut", limit: "Up to 12 kg", fee: 35 }]} />,
  "walk-price-row": () => <WalkPriceRow price={420} deposit={90} walkers={2} balanceDue="6 weeks before the walk" />,
  "walk-report-row": () => <WalkReportRow walk="Three huts ridge walk" date="Sat 14 June" summary="Clear start, cloud on the pass, dry arrival at the lodge." defaultRating={4} stats={[{ label: "Distance walked", value: "17.4 km" }, { label: "Time out", value: "6 h 40 min" }]} />,
};

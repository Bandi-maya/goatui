"use client";

import * as React from "react";
import {
  TickworkRateRow, TickworkAmpRow, TickworkBeatRow, TickworkReserveRow, TickworkPositionRow, TickworkWaterRow, TickworkPartRow, TickworkStageRow, TickworkQuoteRow, TickworkServiceRow, TickworkChimeRow, TickworkHoldRow,
} from "@goatui/react";

export const TICK_DEMOS: Record<string, () => React.ReactElement> = {
  "tickwork-rate-row": () => <TickworkRateRow secondsPerDay={4} tolerance={6} />,
  "tickwork-amp-row": () => <TickworkAmpRow degrees={262} minDegrees={220} />,
  "tickwork-beat-row": () => <TickworkBeatRow beatMs={0.4} limitMs={0.8} />,
  "tickwork-reserve-row": () => <TickworkReserveRow ranHours={41} statedHours={44} />,
  "tickwork-position-row": () => <TickworkPositionRow maxSpread={10} positions={[{ id: "a", name: "Dial up", secondsPerDay: 3 }, { id: "b", name: "Dial down", secondsPerDay: -2 }, { id: "c", name: "Crown up", secondsPerDay: 5 }, { id: "d", name: "Crown down", secondsPerDay: 0 }]} />,
  "tickwork-water-row": () => <TickworkWaterRow statedBar={3} testedBar={5} held />,
  "tickwork-part-row": () => <TickworkPartRow parts={[{ id: "a", name: "Mainspring", state: "fitted" }, { id: "b", name: "Crystal", state: "ordered" }, { id: "c", name: "Crown stem", state: "needed" }, { id: "d", name: "Case gasket", state: "fitted" }]} />,
  "tickwork-stage-row": () => <TickworkStageRow current="c" stages={[{ id: "a", name: "Strip down" }, { id: "b", name: "Cleaning" }, { id: "c", name: "Regulating" }, { id: "d", name: "Case seal" }, { id: "e", name: "Final test" }]} />,
  "tickwork-quote-row": () => <TickworkQuoteRow defaultApproved={["a", "c"]} lines={[{ id: "a", label: "Full service", price: 120 }, { id: "b", label: "New crystal", price: 45 }, { id: "c", label: "New strap", price: 20 }]} />,
  "tickwork-service-row": () => <TickworkServiceRow yearsSince={6} intervalYears={5} />,
  "tickwork-chime-row": () => <TickworkChimeRow hour={4} struck={3} />,
  "tickwork-hold-row": () => <TickworkHoldRow daysReady={3} holdDays={30} />,
};

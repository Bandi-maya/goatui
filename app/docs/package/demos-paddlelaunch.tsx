"use client";

import * as React from "react";
import {
  PaddlelaunchWindRow, PaddlelaunchSwellRow, PaddlelaunchOutRow, PaddlelaunchRackRow, PaddlelaunchTripRow, PaddlelaunchCutoffRow, PaddlelaunchVestRow, PaddlelaunchKitRow, PaddlelaunchFeeRow, PaddlelaunchGroupRow, PaddlelaunchRampRow, PaddlelaunchBackRow,
} from "@goatui/react";

export const PADDLELAUNCH_DEMOS: Record<string, () => React.ReactElement> = {
  "paddlelaunch-wind-row": () => <PaddlelaunchWindRow value={8} low={2} high={12} />,
  "paddlelaunch-swell-row": () => <PaddlelaunchSwellRow value={0.5} low={0.2} high={1} />,
  "paddlelaunch-out-row": () => <PaddlelaunchOutRow out={9} craft={24} />,
  "paddlelaunch-rack-row": () => <PaddlelaunchRackRow kinds={[{ id: "k", label: "Kayak", count: 8 }, { id: "b", label: "Board", count: 6 }, { id: "c", label: "Canoe", count: 2 }]} />,
  "paddlelaunch-trip-row": () => <PaddlelaunchTripRow minutes={40} bookedMin={60} />,
  "paddlelaunch-cutoff-row": () => <PaddlelaunchCutoffRow lastMin={990} nowMin={945} />,
  "paddlelaunch-vest-row": () => <PaddlelaunchVestRow vests={3} riders={4} />,
  "paddlelaunch-kit-row": () => <PaddlelaunchKitRow items={[{ id: "a", label: "Paddle", done: true }, { id: "b", label: "Leash", done: true }, { id: "c", label: "Dry bag", done: false }, { id: "d", label: "Whistle", done: true }]} />,
  "paddlelaunch-fee-row": () => <PaddlelaunchFeeRow rate={15} hours={2} extras={[{ id: "a", label: "Leash", price: 2, qty: 2 }]} />,
  "paddlelaunch-group-row": () => <PaddlelaunchGroupRow riders={4} maxRiders={6} />,
  "paddlelaunch-ramp-row": () => <PaddlelaunchRampRow waiting={3} minEach={2} />,
  "paddlelaunch-back-row": () => <PaddlelaunchBackRow returned={5} wentOut={9} />,
};

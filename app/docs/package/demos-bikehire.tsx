"use client";

import * as React from "react";
import {
  BikehireDockRow, BikehireHireRow, BikehireTyreRow, BikehireSeatRow, BikehireFrameRow, BikehireChargeRow, BikehireFeeRow, BikehireDueRow, BikehireRiddenRow, BikehireFleetRow, BikehireCheckRow, BikehireHelmetRow,
} from "@goatui/react";

export const BIKEHIRE_DEMOS: Record<string, () => React.ReactElement> = {
  "bikehire-dock-row": () => <BikehireDockRow bikes={7} docks={12} />,
  "bikehire-hire-row": () => <BikehireHireRow minutes={45} blockMin={60} />,
  "bikehire-tyre-row": () => <BikehireTyreRow value={3.2} low={2.8} high={3.6} />,
  "bikehire-seat-row": () => <BikehireSeatRow value={82} low={78} high={86} />,
  "bikehire-frame-row": () => <BikehireFrameRow sizes={[{ id: "s", label: "S", count: 4 }, { id: "m", label: "M", count: 6 }, { id: "l", label: "L", count: 4 }]} />,
  "bikehire-charge-row": () => <BikehireChargeRow percent={62} rangeKm={31} />,
  "bikehire-fee-row": () => <BikehireFeeRow hireFee={12} deposit={50} extras={[{ id: "a", label: "Helmet", price: 2.5, qty: 2 }]} />,
  "bikehire-due-row": () => <BikehireDueRow dueMin={1050} nowMin={1030} />,
  "bikehire-ridden-row": () => <BikehireRiddenRow km={14} capKm={30} />,
  "bikehire-fleet-row": () => <BikehireFleetRow out={9} bikes={24} />,
  "bikehire-check-row": () => <BikehireCheckRow checks={[{ id: "a", label: "Brakes", done: true }, { id: "b", label: "Bell", done: false }, { id: "c", label: "Lights", done: true }]} />,
  "bikehire-helmet-row": () => <BikehireHelmetRow helmets={2} riders={3} />,
};

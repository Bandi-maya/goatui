"use client";

import * as React from "react";
import {
  SewfixStitchRow, SewfixTensionRow, SewfixBobbinRow, SewfixNeedleRow, SewfixOilRow, SewfixSpeedRow, SewfixBeltRow, SewfixFeetRow, SewfixTestRow, SewfixPartsRow, SewfixQueueRow, SewfixPickupRow,
} from "@goatui/react";

export const SEWFIX_DEMOS: Record<string, () => React.ReactElement> = {
  "sewfix-stitch-row": () => <SewfixStitchRow lengthMm={2.5} maxMm={5} />,
  "sewfix-tension-row": () => <SewfixTensionRow value={4} low={3} high={5} />,
  "sewfix-bobbin-row": () => <SewfixBobbinRow leftM={18} fullM={50} />,
  "sewfix-needle-row": () => <SewfixNeedleRow hours={6} limitHours={8} />,
  "sewfix-oil-row": () => <SewfixOilRow days={20} intervalDays={30} />,
  "sewfix-speed-row": () => <SewfixSpeedRow spm={600} maxSpm={1000} />,
  "sewfix-belt-row": () => <SewfixBeltRow value={8} low={6} high={10} />,
  "sewfix-feet-row": () => <SewfixFeetRow have={4} listed={6} />,
  "sewfix-test-row": () => <SewfixTestRow seams={[{ id: "a", label: "Straight seam", passed: true }, { id: "b", label: "Zigzag seam", passed: false }, { id: "c", label: "Buttonhole", passed: true }]} />,
  "sewfix-parts-row": () => <SewfixPartsRow labour={25} lines={[{ id: "a", label: "Needle pack", price: 4, qty: 2 }, { id: "b", label: "Belt", price: 10, qty: 1 }]} />,
  "sewfix-queue-row": () => <SewfixQueueRow ahead={3} inQueue={7} />,
  "sewfix-pickup-row": () => <SewfixPickupRow held={4} limitDays={14} />,
};

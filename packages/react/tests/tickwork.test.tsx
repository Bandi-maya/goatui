import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { TickworkRateRow } from "../src/components/tickwork-rate-row";
import { TickworkAmpRow } from "../src/components/tickwork-amp-row";
import { TickworkBeatRow } from "../src/components/tickwork-beat-row";
import { TickworkReserveRow } from "../src/components/tickwork-reserve-row";
import { TickworkPositionRow } from "../src/components/tickwork-position-row";
import { TickworkWaterRow } from "../src/components/tickwork-water-row";
import { TickworkPartRow } from "../src/components/tickwork-part-row";
import { TickworkStageRow } from "../src/components/tickwork-stage-row";
import { TickworkQuoteRow } from "../src/components/tickwork-quote-row";
import { TickworkServiceRow } from "../src/components/tickwork-service-row";
import { TickworkChimeRow } from "../src/components/tickwork-chime-row";
import { TickworkHoldRow } from "../src/components/tickwork-hold-row";

const st = () => screen.getByRole("status").textContent;

describe("Tickwork family", () => {
  it("TickworkRateRow shows its status", () => {
    render(<TickworkRateRow secondsPerDay={4} tolerance={6} />);
    expect(st()).toBe("Gains 4 s a day, within 6 s");
  });
  it("TickworkAmpRow shows its status", () => {
    render(<TickworkAmpRow degrees={262} minDegrees={220} />);
    expect(st()).toBe("Amplitude 262 degrees, above the 220 degree mark");
  });
  it("TickworkBeatRow shows its status", () => {
    render(<TickworkBeatRow beatMs={0.4} limitMs={0.8} />);
    expect(st()).toBe("Beat error 0.4 ms, within 0.8 ms");
  });
  it("TickworkReserveRow shows its status", () => {
    render(<TickworkReserveRow ranHours={41} statedHours={44} />);
    expect(st()).toBe("Ran 41 h, stated 44 h, 3 h under");
  });
  it("TickworkPositionRow shows its status", () => {
    render(<TickworkPositionRow maxSpread={10} positions={[{ id: "a", name: "Dial up", secondsPerDay: 3 }, { id: "b", name: "Dial down", secondsPerDay: -2 }, { id: "c", name: "Crown up", secondsPerDay: 5 }, { id: "d", name: "Crown down", secondsPerDay: 0 }]} />);
    expect(st()).toBe("Spread 7 s across 4 positions, within 10 s");
  });
  it("TickworkWaterRow shows its status", () => {
    render(<TickworkWaterRow statedBar={3} testedBar={5} held />);
    expect(st()).toBe("Tested to 5 bar, stated 3 bar, held");
  });
  it("TickworkPartRow shows its status", () => {
    render(<TickworkPartRow parts={[{ id: "a", name: "Mainspring", state: "fitted" }, { id: "b", name: "Crystal", state: "ordered" }, { id: "c", name: "Crown stem", state: "needed" }, { id: "d", name: "Case gasket", state: "fitted" }]} />);
    expect(st()).toBe("1 needed, 1 ordered, 2 fitted");
  });
  it("TickworkStageRow shows its status", () => {
    render(<TickworkStageRow current="c" stages={[{ id: "a", name: "Strip down" }, { id: "b", name: "Cleaning" }, { id: "c", name: "Regulating" }, { id: "d", name: "Case seal" }, { id: "e", name: "Final test" }]} />);
    expect(st()).toBe("Stage 3 of 5, Regulating");
  });
  it("TickworkQuoteRow shows its status", () => {
    render(<TickworkQuoteRow defaultApproved={["a", "c"]} lines={[{ id: "a", label: "Full service", price: 120 }, { id: "b", label: "New crystal", price: 45 }, { id: "c", label: "New strap", price: 20 }]} />);
    expect(st()).toBe("2 of 3 lines approved, $140.00");
  });
  it("TickworkServiceRow shows its status", () => {
    render(<TickworkServiceRow yearsSince={6} intervalYears={5} />);
    expect(st()).toBe("Serviced 6 years ago, interval 5 years, 1 year past");
  });
  it("TickworkChimeRow shows its status", () => {
    render(<TickworkChimeRow hour={4} struck={3} />);
    expect(st()).toBe("Struck 3 at 4 o'clock, 1 short");
  });
  it("TickworkHoldRow shows its status", () => {
    render(<TickworkHoldRow daysReady={3} holdDays={30} />);
    expect(st()).toBe("Ready 3 days, held for 30 days, 27 left");
  });
});

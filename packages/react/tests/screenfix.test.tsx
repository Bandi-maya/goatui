import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { ScreenfixHealthRow } from "../src/components/screenfix-health-row";
import { ScreenfixCyclesRow } from "../src/components/screenfix-cycles-row";
import { ScreenfixPartRow } from "../src/components/screenfix-part-row";
import { ScreenfixQueueRow } from "../src/components/screenfix-queue-row";
import { ScreenfixSpaceRow } from "../src/components/screenfix-space-row";
import { ScreenfixTestRow } from "../src/components/screenfix-test-row";
import { ScreenfixImeiRow } from "../src/components/screenfix-imei-row";
import { ScreenfixLiquidRow } from "../src/components/screenfix-liquid-row";
import { ScreenfixCoverRow } from "../src/components/screenfix-cover-row";
import { ScreenfixFitRow } from "../src/components/screenfix-fit-row";
import { ScreenfixZoneRow } from "../src/components/screenfix-zone-row";
import { ScreenfixTradeRow } from "../src/components/screenfix-trade-row";

const st = () => screen.getByRole("status").textContent;

describe("Screenfix family", () => {
  it("ScreenfixHealthRow shows its status", () => {
    render(<ScreenfixHealthRow healthPct={78} markPct={80} />);
    expect(st()).toBe("Battery health 78%, below the 80% mark");
  });
  it("ScreenfixCyclesRow shows its status", () => {
    render(<ScreenfixCyclesRow cycles={612} rated={500} />);
    expect(st()).toBe("612 cycles, rated for 500, 112 over");
  });
  it("ScreenfixPartRow shows its status", () => {
    render(<ScreenfixPartRow defaultSelected="b" parts={[{ id: "a", name: "Original screen", price: 129, left: 3 }, { id: "b", name: "Aftermarket screen", price: 79, left: 8 }, { id: "c", name: "OLED screen", price: 159, left: 0 }]} />);
    expect(st()).toBe("Aftermarket screen, $79.00");
  });
  it("ScreenfixQueueRow shows its status", () => {
    render(<ScreenfixQueueRow ahead={3} minutesPerJob={15} />);
    expect(st()).toBe("3 jobs ahead, about 45 min");
  });
  it("ScreenfixSpaceRow shows its status", () => {
    render(<ScreenfixSpaceRow backupGb={48} freeGb={64} />);
    expect(st()).toBe("Backup 48 GB, 64 GB free, 16 GB spare");
  });
  it("ScreenfixTestRow shows its status", () => {
    render(<ScreenfixTestRow tests={[{ id: "a", name: "Touch", before: "fail", after: "pass" }, { id: "b", name: "Display", before: "fail", after: "pass" }, { id: "c", name: "Camera", before: "pass", after: "pass" }, { id: "d", name: "Speaker", before: "pass", after: "fail" }, { id: "e", name: "Charging", before: "fail" }]} />);
    expect(st()).toBe("3 of 5 tests pass after repair");
  });
  it("ScreenfixImeiRow shows its status", () => {
    render(<ScreenfixImeiRow imei="490154203237518" />);
    expect(st()).toBe("IMEI 15 digits, check digit valid");
  });
  it("ScreenfixLiquidRow shows its status", () => {
    render(<ScreenfixLiquidRow indicators={[{ id: "a", name: "SIM tray", tripped: false }, { id: "b", name: "Charge port", tripped: true }, { id: "c", name: "Battery bay", tripped: false }]} />);
    expect(st()).toBe("1 of 3 indicators tripped");
  });
  it("ScreenfixCoverRow shows its status", () => {
    render(<ScreenfixCoverRow coverDays={90} daysUsed={12} />);
    expect(st()).toBe("Repair cover 90 days, 12 used, 78 left");
  });
  it("ScreenfixFitRow shows its status", () => {
    render(<ScreenfixFitRow model="Model A2" fits={["Model A1", "Model A2", "Model A3"]} />);
    expect(st()).toBe("Part fits 3 models, Model A2 is listed");
  });
  it("ScreenfixZoneRow shows its status", () => {
    render(<ScreenfixZoneRow defaultMarked={[0, 1, 4]} />);
    expect(st()).toBe("3 of 12 zones marked");
  });
  it("ScreenfixTradeRow shows its status", () => {
    render(<ScreenfixTradeRow baseValue={220} deductions={[{ id: "a", label: "Cracked screen", amount: 45 }, { id: "b", label: "Worn battery", amount: 30 }]} />);
    expect(st()).toBe("Offer $145.00, $220.00 less 2 deductions totalling $75.00");
  });
  it("ScreenfixImeiRow flags a bad check digit", () => {
    render(<ScreenfixImeiRow imei="490154203237519" />);
    expect(st()).toBe("IMEI 15 digits, check digit does not match");
  });
});

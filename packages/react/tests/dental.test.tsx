import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { ToothChartCell } from "../src/components/tooth-chart-cell";
import { PerioChartRow } from "../src/components/perio-chart-row";
import { PlaqueScoreTile } from "../src/components/plaque-score-tile";
import { BrushingStreakTile } from "../src/components/brushing-streak-tile";
import { FastingReminderRow } from "../src/components/fasting-reminder-row";
import { AlignerWearTile } from "../src/components/aligner-wear-tile";
import { TrayChangeRow } from "../src/components/tray-change-row";
import { FluorideTreatmentRow } from "../src/components/fluoride-treatment-row";
import { LabCaseStatusRow } from "../src/components/lab-case-status-row";
import { PaymentPlanRow } from "../src/components/payment-plan-row";
import { SensitiveToothWatchRow } from "../src/components/sensitive-tooth-watch-row";
import { KnockedOutToothCard } from "../src/components/knocked-out-tooth-card";

describe("ToothChartCell", () => {
  it("exposes tooth number and state, fires onSelect", () => {
    const onSelect = vi.fn();
    render(<ToothChartCell tooth={14} state="filled" onSelect={onSelect} />);
    const cell = screen.getByRole("button", { name: "Tooth 14: Filled" });
    fireEvent.click(cell);
    expect(onSelect).toHaveBeenCalledWith(14);
  });
});

describe("PerioChartRow", () => {
  it("renders depths and bleeding note", () => {
    render(<PerioChartRow tooth={36} depths={[2, 3, 5]} bleeding note="5 mm pocket, distal" />);
    expect(screen.getByRole("img", { name: /Pocket depths for tooth 36: 2, 3, 5 mm/ })).toBeTruthy();
    expect(screen.getByText(/Bleeding on probing/)).toBeTruthy();
  });
});

describe("PlaqueScoreTile", () => {
  it("shows score with change from previous", () => {
    render(<PlaqueScoreTile scorePct={28} previousPct={41} />);
    expect(screen.getByText("28%")).toBeTruthy();
    expect(screen.getByText(/down from 41%/)).toBeTruthy();
  });
});

describe("BrushingStreakTile", () => {
  it("renders streak count and week marks", () => {
    render(<BrushingStreakTile streak={12} />);
    expect(screen.getByText("12")).toBeTruthy();
    expect(screen.getByRole("img", { name: /12 day streak/ })).toBeTruthy();
  });
});

describe("FastingReminderRow", () => {
  it("shows cutoffs and fasting status", () => {
    render(<FastingReminderRow foodCutoff="no food after 06:30" waterCutoff="small sips until 08:30" fastingStarted />);
    expect(screen.getByText(/no food after 06:30/)).toBeTruthy();
    expect(screen.getByText("Fasting now")).toBeTruthy();
  });
});

describe("AlignerWearTile", () => {
  it("progressbar reflects hours worn", () => {
    render(<AlignerWearTile hoursToday={18.5} goalHours={22} />);
    const bar = screen.getByRole("progressbar", { name: /18.5 of 22 hours/ });
    expect(bar.getAttribute("aria-valuemax")).toBe("220");
  });
});

describe("TrayChangeRow", () => {
  it("shows tray number and change date", () => {
    render(<TrayChangeRow tray={9} totalTrays={26} changeDate="Sun, 6 Dec" daysLeft={3} />);
    expect(screen.getByRole("progressbar", { name: /tray 9 of 26/ })).toBeTruthy();
    expect(screen.getByText(/Sun, 6 Dec/)).toBeTruthy();
  });
});

describe("FluorideTreatmentRow", () => {
  it("shows next eligible date or eligible now", () => {
    render(<FluorideTreatmentRow nextEligible="14 Dec" />);
    expect(screen.getByText("Next 14 Dec")).toBeTruthy();
  });
});

describe("LabCaseStatusRow", () => {
  it("renders work, tooth and status", () => {
    render(<LabCaseStatusRow work="Zirconia crown" tooth={26} status="ready-to-seat" />);
    expect(screen.getByText(/Zirconia crown/)).toBeTruthy();
    expect(screen.getByText("Ready to seat")).toBeTruthy();
  });
});

describe("PaymentPlanRow", () => {
  it("shows paid installments and next due", () => {
    render(<PaymentPlanRow installment={3} totalInstallments={6} amountPerInstallment="₹7,500" nextDue="1 Dec" />);
    expect(screen.getByRole("img", { name: /3 of 6 installments paid/ })).toBeTruthy();
    expect(screen.getByText(/₹7,500/)).toBeTruthy();
  });
});

describe("SensitiveToothWatchRow", () => {
  it("renders tooth, triggers and review", () => {
    render(<SensitiveToothWatchRow tooth={24} triggers={["Cold water"]} nextReview="Hygiene visit, 14 Dec" />);
    expect(screen.getByText(/Cold water/)).toBeTruthy();
    expect(screen.getByText(/Hygiene visit, 14 Dec/)).toBeTruthy();
  });
});

describe("KnockedOutToothCard", () => {
  it("calls onCall from the call button", () => {
    const onCall = vi.fn();
    render(<KnockedOutToothCard minutesSinceInjury={25} storedIn="milk" onCall={onCall} />);
    fireEvent.click(screen.getByRole("button", { name: /call the clinic now/i }));
    expect(onCall).toHaveBeenCalledOnce();
    expect(screen.getByText(/Stored in milk/)).toBeTruthy();
  });
});

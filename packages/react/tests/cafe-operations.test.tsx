import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { MilkAlternativeOptionChip } from "../src/components/milk-alternative-option-chip";
import { TipPoolShareRow } from "../src/components/tip-pool-share-row";
import { WaterHardnessReadingTile } from "../src/components/water-hardness-reading-tile";
import { CupWastageLogRow } from "../src/components/cup-wastage-log-row";
import { ClosingCleanChecklistRow } from "../src/components/closing-clean-checklist-row";
import { EspressoExtractionTimerTile } from "../src/components/espresso-extraction-timer-tile";
import { GrindSettingLogRow } from "../src/components/grind-setting-log-row";
import { PastrySellThroughRow } from "../src/components/pastry-sell-through-row";
import { BeanBatchRoastDateRow } from "../src/components/bean-batch-roast-date-row";
import { CupSizePriceChip } from "../src/components/cup-size-price-chip";
import { CashDrawerReconcileTile } from "../src/components/cash-drawer-reconcile-tile";
import { DailySpecialNoteRow } from "../src/components/daily-special-note-row";

describe("cafe operations", () => {
  it("milk chip toggles", () => {
    const fn = vi.fn();
    render(<MilkAlternativeOptionChip onSelectedChange={fn} />);
    const b = screen.getByRole("button");
    expect(b.getAttribute("aria-pressed")).toBe("false");
    fireEvent.click(b);
    expect(fn).toHaveBeenCalledWith(true);
    expect(b.getAttribute("aria-pressed")).toBe("true");
  });
  it("milk chip no charge", () => {
    render(<MilkAlternativeOptionChip milk="Whole milk" extra={0} />);
    expect(screen.getByText("no charge")).toBeTruthy();
  });
  it("tip share by hours", () => {
    render(<TipPoolShareRow hours={6} totalHours={24} pool={3200} />);
    expect(screen.getByText("800")).toBeTruthy();
  });
  it("water hardness verdicts", () => {
    const { rerender } = render(<WaterHardnessReadingTile ppm={100} />);
    expect(screen.getByText("Good")).toBeTruthy();
    rerender(<WaterHardnessReadingTile ppm={150} />);
    expect(screen.getByText("Watch scale")).toBeTruthy();
    rerender(<WaterHardnessReadingTile ppm={220} />);
    expect(screen.getByText("Change filter")).toBeTruthy();
  });
  it("wastage cost", () => {
    render(<CupWastageLogRow count={4} unitCost={100} />);
    expect(screen.getByText("400")).toBeTruthy();
  });
  it("closing task toggles", () => {
    const fn = vi.fn();
    render(<ClosingCleanChecklistRow onDoneChange={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "Mark done" }));
    expect(fn).toHaveBeenCalledWith(true);
    expect(screen.getByRole("button", { name: "Done" })).toBeTruthy();
  });
  it("extraction window", () => {
    const { rerender } = render(<EspressoExtractionTimerTile seconds={27} />);
    expect(screen.getByText("In window")).toBeTruthy();
    rerender(<EspressoExtractionTimerTile seconds={20} />);
    expect(screen.getByText("Too fast")).toBeTruthy();
    rerender(<EspressoExtractionTimerTile seconds={35} />);
    expect(screen.getByText("Too slow")).toBeTruthy();
  });
  it("grind log", () => {
    render(<GrindSettingLogRow setting={21} />);
    expect(screen.getByText("21")).toBeTruthy();
  });
  it("pastry sell through", () => {
    const { rerender } = render(<PastrySellThroughRow baked={20} sold={10} />);
    expect(screen.getByRole("img", { name: "50 percent sold" })).toBeTruthy();
    rerender(<PastrySellThroughRow baked={20} sold={19} />);
    expect(screen.getByText(/nearly out/)).toBeTruthy();
  });
  it("roast freshness states", () => {
    const { rerender } = render(<BeanBatchRoastDateRow daysOff={2} />);
    expect(screen.getByText("Resting")).toBeTruthy();
    rerender(<BeanBatchRoastDateRow daysOff={10} />);
    expect(screen.getByText("Peak")).toBeTruthy();
    rerender(<BeanBatchRoastDateRow daysOff={30} />);
    expect(screen.getByText("Fading")).toBeTruthy();
    rerender(<BeanBatchRoastDateRow daysOff={50} />);
    expect(screen.getByText("Stale")).toBeTruthy();
  });
  it("cup size chip", () => {
    render(<CupSizePriceChip size="Large" ml={360} price={240} />);
    expect(screen.getByText("360 ml")).toBeTruthy();
    expect(screen.getByText("240")).toBeTruthy();
  });
  it("cash drawer difference", () => {
    const { rerender } = render(<CashDrawerReconcileTile expected={1000} counted={1000} />);
    expect(screen.getByText("Balanced")).toBeTruthy();
    rerender(<CashDrawerReconcileTile expected={1000} counted={900} />);
    expect(screen.getByText("Short by 100")).toBeTruthy();
    rerender(<CashDrawerReconcileTile expected={1000} counted={1050} />);
    expect(screen.getByText("Over by 50")).toBeTruthy();
  });
  it("daily special sold out", () => {
    const { rerender } = render(<DailySpecialNoteRow price={220} />);
    expect(screen.getByText("220")).toBeTruthy();
    rerender(<DailySpecialNoteRow soldOut />);
    expect(screen.getByText("Sold out")).toBeTruthy();
  });
});

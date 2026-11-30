import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { WindscreenDamageSizeMeasuredRow } from "../src/components/windscreen-damage-size-measured-row";
import { WindscreenGlassTypeMatchedRow } from "../src/components/windscreen-glass-type-matched-row";
import { WindscreenChipResinInjectedRow } from "../src/components/windscreen-chip-resin-injected-row";
import { WindscreenUvLampCuredRow } from "../src/components/windscreen-uv-lamp-cured-row";
import { WindscreenSensorRecalibratedRow } from "../src/components/windscreen-sensor-recalibrated-row";
import { WindscreenOldGlassRemovedRow } from "../src/components/windscreen-old-glass-removed-row";
import { WindscreenPrimerAppliedRow } from "../src/components/windscreen-primer-applied-row";
import { WindscreenNewGlassBeddedRow } from "../src/components/windscreen-new-glass-bedded-row";
import { WindscreenWipersRefittedRow } from "../src/components/windscreen-wipers-refitted-row";
import { WindscreenTrimClipsReplacedRow } from "../src/components/windscreen-trim-clips-replaced-row";
import { WindscreenDriveAwayTimeNotedRow } from "../src/components/windscreen-drive-away-time-noted-row";
import { WindscreenExcessCollectedRow } from "../src/components/windscreen-excess-collected-row";

describe("windscreen repair workshop desk", () => {
  it("WindscreenDamageSizeMeasuredRow", () => {
    const { rerender } = render(<WindscreenDamageSizeMeasuredRow />);
    expect(screen.getByText("Not measured")).toBeTruthy();
    rerender(<WindscreenDamageSizeMeasuredRow measured />);
    expect(screen.getByText("Measured")).toBeTruthy();
  });
  it("WindscreenGlassTypeMatchedRow", () => {
    const { rerender } = render(<WindscreenGlassTypeMatchedRow />);
    expect(screen.getByText("Not matched")).toBeTruthy();
    rerender(<WindscreenGlassTypeMatchedRow matched />);
    expect(screen.getByText("Matched")).toBeTruthy();
  });
  it("WindscreenChipResinInjectedRow", () => {
    const { rerender } = render(<WindscreenChipResinInjectedRow />);
    expect(screen.getByText("Not injected")).toBeTruthy();
    rerender(<WindscreenChipResinInjectedRow injected />);
    expect(screen.getByText("Injected")).toBeTruthy();
  });
  it("WindscreenUvLampCuredRow", () => {
    const { rerender } = render(<WindscreenUvLampCuredRow />);
    expect(screen.getByText("Not cured")).toBeTruthy();
    rerender(<WindscreenUvLampCuredRow cured />);
    expect(screen.getByText("Cured")).toBeTruthy();
  });
  it("WindscreenSensorRecalibratedRow", () => {
    const { rerender } = render(<WindscreenSensorRecalibratedRow />);
    expect(screen.getByText("Not recalibrated")).toBeTruthy();
    rerender(<WindscreenSensorRecalibratedRow recalibrated />);
    expect(screen.getByText("Recalibrated")).toBeTruthy();
  });
  it("WindscreenOldGlassRemovedRow", () => {
    const { rerender } = render(<WindscreenOldGlassRemovedRow />);
    expect(screen.getByText("Not removed")).toBeTruthy();
    rerender(<WindscreenOldGlassRemovedRow removed />);
    expect(screen.getByText("Removed")).toBeTruthy();
  });
  it("WindscreenPrimerAppliedRow", () => {
    const { rerender } = render(<WindscreenPrimerAppliedRow />);
    expect(screen.getByText("Not applied")).toBeTruthy();
    rerender(<WindscreenPrimerAppliedRow applied />);
    expect(screen.getByText("Applied")).toBeTruthy();
  });
  it("WindscreenNewGlassBeddedRow", () => {
    const { rerender } = render(<WindscreenNewGlassBeddedRow />);
    expect(screen.getByText("Not bedded")).toBeTruthy();
    rerender(<WindscreenNewGlassBeddedRow bedded />);
    expect(screen.getByText("Bedded")).toBeTruthy();
  });
  it("WindscreenWipersRefittedRow", () => {
    const { rerender } = render(<WindscreenWipersRefittedRow />);
    expect(screen.getByText("Not refitted")).toBeTruthy();
    rerender(<WindscreenWipersRefittedRow refitted />);
    expect(screen.getByText("Refitted")).toBeTruthy();
  });
  it("WindscreenTrimClipsReplacedRow", () => {
    const { rerender } = render(<WindscreenTrimClipsReplacedRow />);
    expect(screen.getByText("Not replaced")).toBeTruthy();
    rerender(<WindscreenTrimClipsReplacedRow replaced />);
    expect(screen.getByText("Replaced")).toBeTruthy();
  });
  it("WindscreenDriveAwayTimeNotedRow", () => {
    const { rerender } = render(<WindscreenDriveAwayTimeNotedRow />);
    expect(screen.getByText("Not noted")).toBeTruthy();
    rerender(<WindscreenDriveAwayTimeNotedRow noted />);
    expect(screen.getByText("Noted")).toBeTruthy();
  });
  it("WindscreenExcessCollectedRow", () => {
    const { rerender } = render(<WindscreenExcessCollectedRow />);
    expect(screen.getByText("Not collected")).toBeTruthy();
    rerender(<WindscreenExcessCollectedRow collected />);
    expect(screen.getByText("Collected")).toBeTruthy();
  });
});

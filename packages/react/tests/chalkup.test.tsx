import * as React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, it, expect } from "vitest";
import { ChalkupHangboardRow } from "../src/components/chalkup-hangboard-row";
import { ChalkupTapeRow } from "../src/components/chalkup-tape-row";
import { ChalkupPadRow } from "../src/components/chalkup-pad-row";
import { ChalkupWarmupRow } from "../src/components/chalkup-warmup-row";
import { ChalkupInductionRow } from "../src/components/chalkup-induction-row";
import { ChalkupBrushRow } from "../src/components/chalkup-brush-row";
import { ChalkupFirstAidRow } from "../src/components/chalkup-first-aid-row";
import { ChalkupBetaBoardRow } from "../src/components/chalkup-beta-board-row";
import { ChalkupSprayWallRow } from "../src/components/chalkup-spray-wall-row";
import { ChalkupMembersBoardRow } from "../src/components/chalkup-members-board-row";
import { ChalkupWaterRow } from "../src/components/chalkup-water-row";
import { ChalkupShiftBoardRow } from "../src/components/chalkup-shift-board-row";

describe("bouldering gym front desk UI", () => {
  it("ChalkupHangboardRow picks max hangs", () => {
    render(<ChalkupHangboardRow />);
    fireEvent.click(screen.getByRole("button", { name: /max hangs/i }));
    expect(screen.getByRole("status").textContent).toMatch(/strong fingers/i);
  });

  it("ChalkupTapeRow picks the mitten wrap", () => {
    render(<ChalkupTapeRow />);
    fireEvent.click(screen.getByRole("button", { name: /mitten/i }));
    expect(screen.getByRole("status").textContent).toMatch(/one more go/i);
  });

  it("ChalkupPadRow picks the traverse", () => {
    render(<ChalkupPadRow />);
    fireEvent.click(screen.getByRole("button", { name: /traverse/i }));
    expect(screen.getByRole("status").textContent).toMatch(/heels thank you/i);
  });

  it("ChalkupWarmupRow picks mobility", () => {
    render(<ChalkupWarmupRow />);
    fireEvent.click(screen.getByRole("button", { name: /mobility/i }));
    expect(screen.getByRole("status").textContent).toMatch(/desk worker special/i);
  });

  it("ChalkupInductionRow marks the induction given", () => {
    render(<ChalkupInductionRow />);
    fireEvent.click(screen.getByRole("button", { name: /mark it given/i }));
    expect(screen.getByRole("status").textContent).toMatch(/know their downclimbs/i);
  });

  it("ChalkupBrushRow marks the holds brushed", () => {
    render(<ChalkupBrushRow />);
    fireEvent.click(screen.getByRole("button", { name: /mark it brushed/i }));
    expect(screen.getByRole("status").textContent).toMatch(/tick marks are gone/i);
  });

  it("ChalkupFirstAidRow marks the kit counted", () => {
    render(<ChalkupFirstAidRow />);
    fireEvent.click(screen.getByRole("button", { name: /mark it counted/i }));
    expect(screen.getByRole("status").textContent).toMatch(/pen that works/i);
  });

  it("ChalkupBetaBoardRow marks the board updated", () => {
    render(<ChalkupBetaBoardRow />);
    fireEvent.click(screen.getByRole("button", { name: /mark it updated/i }));
    expect(screen.getByRole("status").textContent).toMatch(/doodles wiped/i);
  });

  it("ChalkupSprayWallRow marks the wall wiped", () => {
    render(<ChalkupSprayWallRow />);
    fireEvent.click(screen.getByRole("button", { name: /mark it wiped/i }));
    expect(screen.getByRole("status").textContent).toMatch(/lunch crowd is queuing/i);
  });

  it("ChalkupMembersBoardRow marks the board pinned", () => {
    render(<ChalkupMembersBoardRow />);
    fireEvent.click(screen.getByRole("button", { name: /mark it pinned/i }));
    expect(screen.getByRole("status").textContent).toMatch(/say hello/i);
  });

  it("ChalkupWaterRow marks the bottle swapped", () => {
    render(<ChalkupWaterRow />);
    fireEvent.click(screen.getByRole("button", { name: /mark it swapped/i }));
    expect(screen.getByRole("status").textContent).toMatch(/cups topped up/i);
  });

  it("ChalkupShiftBoardRow marks the board current", () => {
    render(<ChalkupShiftBoardRow />);
    fireEvent.click(screen.getByRole("button", { name: /mark it current/i }));
    expect(screen.getByRole("status").textContent).toMatch(/closer all named/i);
  });

  it("renders every component to static markup", () => {
    const html = renderToStaticMarkup(
      <>
        <ChalkupHangboardRow />
        <ChalkupTapeRow />
        <ChalkupPadRow />
        <ChalkupWarmupRow />
        <ChalkupInductionRow />
        <ChalkupBrushRow />
        <ChalkupFirstAidRow />
        <ChalkupBetaBoardRow />
        <ChalkupSprayWallRow />
        <ChalkupMembersBoardRow />
        <ChalkupWaterRow />
        <ChalkupShiftBoardRow />
      </>
    );
    expect(html).toContain("Hangboard");
    expect(html).toContain("The tape job");
    expect(html).toContain("Pad watch");
    expect(html).toContain("The warm-up");
    expect(html).toContain("The induction");
    expect(html).toContain("Hold brushing");
    expect(html).toContain("The kit");
    expect(html).toContain("The beta board");
    expect(html).toContain("The spray wall");
    expect(html).toContain("The members board");
    expect(html).toContain("Water station");
    expect(html).toContain("The shift board");
  });
});

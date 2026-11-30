import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { MouldlineFitRow } from "../src/components/mouldline-fit-row";
import { MouldlineCutRow } from "../src/components/mouldline-cut-row";
import { MouldlineCornerRow } from "../src/components/mouldline-corner-row";
import { MouldlineSquareRow } from "../src/components/mouldline-square-row";
import { MouldlineHookRow } from "../src/components/mouldline-hook-row";
import { MouldlineOffcutRow } from "../src/components/mouldline-offcut-row";
import { MouldlineGlassRow } from "../src/components/mouldline-glass-row";
import { MouldlineMatRow } from "../src/components/mouldline-mat-row";
import { MouldlineWeekRow } from "../src/components/mouldline-week-row";
import { MouldlineGapRow } from "../src/components/mouldline-gap-row";
import { MouldlineProfileRow } from "../src/components/mouldline-profile-row";
import { MouldlineRushRow } from "../src/components/mouldline-rush-row";

const st = () => screen.getByRole("status").textContent;

describe("Mouldline family", () => {
  it("MouldlineFitRow shows its status", () => {
    render(<MouldlineFitRow artW={30} artH={40} matCm={5} faceCm={3} />);
    expect(st()).toBe("Art 30 x 40 cm, mat 5 cm, frame 3 cm, outer size 46 x 56 cm");
  });
  it("MouldlineCutRow shows its status", () => {
    render(<MouldlineCutRow outerW={46} outerH={56} faceCm={3} stickM={1} />);
    expect(st()).toBe("2.28 m of moulding, 3 sticks of 1 m");
  });
  it("MouldlineCornerRow shows its status", () => {
    render(<MouldlineCornerRow gaps={[0.2, 0.8, 0.3, 0.1]} limitMm={0.5} />);
    expect(st()).toBe("1 of 4 corners over the 0.5 mm limit");
  });
  it("MouldlineSquareRow shows its status", () => {
    render(<MouldlineSquareRow diagA={62.4} diagB={62.7} tolMm={2} />);
    expect(st()).toBe("Diagonals 62.4 and 62.7 cm, 3 mm apart, over the 2 mm limit");
  });
  it("MouldlineHookRow shows its status", () => {
    render(<MouldlineHookRow weightKg={4.2} ratedKg={5} />);
    expect(st()).toBe("Frame 4.2 kg, hook rated 5 kg, 0.8 kg spare");
  });
  it("MouldlineOffcutRow shows its status", () => {
    render(<MouldlineOffcutRow needs={[55, 30, 70, 20]} offcuts={[62, 35, 25]} />);
    expect(st()).toBe("3 of 4 pieces from offcuts");
  });
  it("MouldlineGlassRow shows its status", () => {
    render(<MouldlineGlassRow widthCm={45} heightCm={55} rate={124} />);
    expect(st()).toBe("Glass 45 x 55 cm, 0.25 m2, $30.69");
  });
  it("MouldlineMatRow shows its status", () => {
    render(<MouldlineMatRow top={5} side={5} bottom={6} />);
    expect(st()).toBe("Top 5, sides 5, bottom 6 cm, bottom weighted");
  });
  it("MouldlineWeekRow shows its status", () => {
    render(<MouldlineWeekRow cap={5} days={[{ id: "a", label: "Mon", jobs: 2 }, { id: "b", label: "Tue", jobs: 3 }, { id: "c", label: "Wed", jobs: 6 }, { id: "d", label: "Thu", jobs: 4 }, { id: "e", label: "Fri", jobs: 1 }]} />);
    expect(st()).toBe("Busiest: Wed, 6 jobs, over the cap of 5");
  });
  it("MouldlineGapRow shows its status", () => {
    render(<MouldlineGapRow gaps={[5, 6, 8]} target={6} />);
    expect(st()).toBe("Gaps 5, 6, 8 cm, target 6 cm, 2 off target");
  });
  it("MouldlineProfileRow shows its status", () => {
    render(<MouldlineProfileRow defaultSelected="a" profiles={[{ id: "a", name: "Walnut", widthMm: 30, depthMm: 22, price: 14 }, { id: "b", name: "Slim oak", widthMm: 18, depthMm: 15, price: 9 }, { id: "c", name: "Deep box", widthMm: 45, depthMm: 35, price: 22 }]} />);
    expect(st()).toBe("Walnut, 30 x 22 mm, $14.00 a m");
  });
  it("MouldlineRushRow shows its status", () => {
    render(<MouldlineRushRow daysLeft={2} leadDays={5} fee={20} />);
    expect(st()).toBe("Rush job, 3 days short of the 5 day lead, rush fee $20.00");
  });
  it("MouldlineCornerRow says all corners within the limit", () => {
    render(<MouldlineCornerRow gaps={[0.1, 0.2]} limitMm={0.5} />);
    expect(st()).toBe("All 2 corners within the 0.5 mm limit");
  });
  it("MouldlineSquareRow says equal diagonals", () => {
    render(<MouldlineSquareRow diagA={60} diagB={60} tolMm={2} />);
    expect(st()).toBe("Diagonals 60 and 60 cm, equal");
  });
  it("MouldlineHookRow says over the rating", () => {
    render(<MouldlineHookRow weightKg={6} ratedKg={5} />);
    expect(st()).toBe("Frame 6 kg, hook rated 5 kg, 1 kg over");
  });
  it("MouldlineOffcutRow says no pieces from offcuts", () => {
    render(<MouldlineOffcutRow needs={[50]} offcuts={[20]} />);
    expect(st()).toBe("No pieces from offcuts");
  });
  it("MouldlineWeekRow says 1 job and no jobs", () => {
    render(<MouldlineWeekRow cap={5} days={[{ id: "a", label: "Mon", jobs: 1 }]} />);
    expect(st()).toBe("Busiest: Mon, 1 job");
  });
  it("MouldlineGapRow says all on target", () => {
    render(<MouldlineGapRow gaps={[6, 6.2]} target={6} />);
    expect(st()).toBe("Gaps 6, 6.2 cm, all on the 6 cm target");
  });
  it("MouldlineProfileRow asks for a pick and selects by click", () => {
    render(<MouldlineProfileRow profiles={[{ id: "a", name: "Walnut", widthMm: 30, depthMm: 22, price: 14 }]} />);
    expect(st()).toBe("Pick a profile");
    fireEvent.click(screen.getByRole("radio"));
    expect(st()).toBe("Walnut, 30 x 22 mm, $14.00 a m");
  });
  it("MouldlineRushRow says normal lead and 1 day", () => {
    render(<MouldlineRushRow daysLeft={1} leadDays={1} fee={20} />);
    expect(st()).toBe("Normal lead, 1 day left, 1 day lead");
  });
  it("MouldlineMatRow says even border", () => {
    render(<MouldlineMatRow top={5} side={5} bottom={5} />);
    expect(st()).toBe("Top 5, sides 5, bottom 5 cm, even border");
  });
});

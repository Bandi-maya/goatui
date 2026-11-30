import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { ArrowDrawRow } from "../src/components/arrow-draw-row";
import { ArrowSetRow } from "../src/components/arrow-set-row";
import { ArrowDistanceRow } from "../src/components/arrow-distance-row";
import { ArrowLaneRow } from "../src/components/arrow-lane-row";
import { ArrowRoundRow } from "../src/components/arrow-round-row";
import { ArrowSafetyRow } from "../src/components/arrow-safety-row";
import { ArrowQuiverRow } from "../src/components/arrow-quiver-row";
import { ArrowCourseRow } from "../src/components/arrow-course-row";
import { ArrowGuardRow } from "../src/components/arrow-guard-row";
import { ArrowFlagRow } from "../src/components/arrow-flag-row";
import { ArrowOfficerRow } from "../src/components/arrow-officer-row";
import { ArrowClubRow } from "../src/components/arrow-club-row";

const st = () => screen.getByRole("status").textContent;

describe("archery range family", () => {
  it("ArrowDrawRow picks a draw weight", () => {
    const fn = vi.fn();
    render(<ArrowDrawRow weights={[16, 20, 24]} onSelectedChange={fn} />);
    expect(st()).toBe("Pick a draw weight");
    fireEvent.click(screen.getAllByRole("radio")[2]);
    expect(fn).toHaveBeenCalledWith(24);
    expect(st()).toBe("Draw weight 24 lb");
  });
  it("ArrowSetRow disables a set with none left", () => {
    render(<ArrowSetRow sets={[{ id: "a", name: "Wooden", count: 6, inches: 28, left: 3 }, { id: "b", name: "Carbon", count: 6, inches: 29, left: 0 }]} />);
    expect(screen.getByText("None left")).toBeTruthy();
    expect((screen.getAllByRole("radio")[1] as HTMLButtonElement).disabled).toBe(true);
    fireEvent.click(screen.getAllByRole("radio")[0]);
    expect(st()).toBe("Wooden, 6 arrows, 28 in");
  });
  it("ArrowDistanceRow words the distance", () => {
    render(<ArrowDistanceRow distances={[10, 18, 30]} defaultSelected={18} />);
    expect(st()).toBe("Target at 18 m");
    fireEvent.click(screen.getAllByRole("radio")[2]);
    expect(st()).toBe("Target at 30 m");
  });
  it("ArrowLaneRow stops at the most lanes and skips taken ones", () => {
    const fn = vi.fn();
    render(<ArrowLaneRow when="Sat 10:00" maxLanes={2} onChosenChange={fn} lanes={[{ id: "1", label: "1", metres: 18, free: false }, { id: "2", label: "2", metres: 18, free: true }, { id: "3", label: "3", metres: 30, free: true }, { id: "4", label: "4", metres: 30, free: true }]} />);
    const b = screen.getAllByRole("button");
    expect((b[0] as HTMLButtonElement).disabled).toBe(true);
    fireEvent.click(b[1]);
    fireEvent.click(b[2]);
    expect(fn).toHaveBeenLastCalledWith(["2", "3"]);
    expect((b[3] as HTMLButtonElement).disabled).toBe(true);
    expect(st()).toBe("2 lanes, 18 m and 30 m");
  });
  it("ArrowRoundRow adds scores and counts a miss as zero", () => {
    render(<ArrowRoundRow round="Practice" ends={[[9, 10, 7], [8, 8, "M"]]} />);
    expect(st()).toBe("Total 42 of 60 after 2 ends");
    expect(screen.getByText("M")).toBeTruthy();
  });
  it("ArrowSafetyRow counts covered points", () => {
    const { rerender } = render(<ArrowSafetyRow points={[{ id: "a", text: "Shooting line", covered: true }, { id: "b", text: "Collecting arrows", covered: false }]} givenBy="Dee" />);
    expect(st()).toBe("1 of 2 points covered, given by Dee");
    rerender(<ArrowSafetyRow points={[{ id: "a", text: "Shooting line", covered: true }]} />);
    expect(st()).toBe("Briefing complete");
  });
  it("ArrowQuiverRow steps counts within stock and totals the fee", () => {
    const fn = vi.fn();
    render(<ArrowQuiverRow onCountsChange={fn} quivers={[{ id: "a", name: "Hip", fee: 2, left: 1 }, { id: "b", name: "Back", fee: 3, left: 0 }]} />);
    expect(st()).toBe("Nothing hired");
    expect((screen.getByRole("button", { name: "More Back" }) as HTMLButtonElement).disabled).toBe(true);
    fireEvent.click(screen.getByRole("button", { name: "More Hip" }));
    expect(fn).toHaveBeenCalledWith({ a: 1 });
    expect(st()).toBe("1 quiver, $2.00");
    expect((screen.getByRole("button", { name: "More Hip" }) as HTMLButtonElement).disabled).toBe(true);
  });
  it("ArrowCourseRow counts places and opens the sessions", () => {
    render(<ArrowCourseRow course="Beginner" startsOn="Mon" places={8} taken={5} price={60} sessions={[{ label: "Stance" }, { label: "Aiming" }]} />);
    expect(st()).toBe("3 places left");
    const b = screen.getByRole("button", { name: "Show 2 sessions" });
    expect(b.getAttribute("aria-expanded")).toBe("false");
    fireEvent.click(b);
    expect(screen.getByText("Aiming")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Hide sessions" }).getAttribute("aria-expanded")).toBe("true");
  });
  it("ArrowGuardRow writes the size and arm", () => {
    render(<ArrowGuardRow sizes={[{ id: "s", label: "Small", range: "18 cm", left: 0 }, { id: "m", label: "Medium", range: "22 cm", left: 3 }]} />);
    expect(st()).toBe("Pick a size");
    fireEvent.click(screen.getByRole("radio", { name: /Medium/ }));
    fireEvent.click(screen.getByRole("radio", { name: /Right arm/ }));
    expect(st()).toBe("Medium, right arm");
    expect((screen.getByRole("radio", { name: /Small/ }) as HTMLButtonElement).disabled).toBe(true);
  });
  it("ArrowFlagRow names the strongest level", () => {
    render(<ArrowFlagRow readAt="14:05" flags={[{ id: "a", label: "18 m", level: 1, from: "west" }, { id: "b", label: "50 m", level: 3, from: "north" }]} />);
    expect(st()).toBe("Read 14:05, strongest strong");
    expect(screen.getByText("Light")).toBeTruthy();
  });
  it("ArrowOfficerRow counts those on duty", () => {
    render(<ArrowOfficerRow officers={[{ id: "a", name: "Dee", shift: "10 to 14", duty: "on", lead: true }, { id: "b", name: "Tom", shift: "10 to 12", duty: "break" }, { id: "c", name: "Ines", shift: "14 to 18", duty: "off" }]} />);
    expect(st()).toBe("1 of 3 on duty");
    expect(screen.getByText("Lead")).toBeTruthy();
    expect(screen.getByText("On a break")).toBeTruthy();
  });
  it("ArrowClubRow words expiry and lapse", () => {
    const { rerender } = render(<ArrowClubRow plan="Adult" state="active" since="2023" expiresOn="12 Nov" daysLeft={24} used={4} included={10} />);
    expect(st()).toBe("4 of 10 sessions used, expires in 24 days");
    expect(screen.getByRole("meter").getAttribute("aria-valuenow")).toBe("4");
    rerender(<ArrowClubRow plan="Adult" state="lapsed" since="2023" expiresOn="12 Nov" daysLeft={-3} used={10} included={10} />);
    expect(st()).toBe("10 of 10 sessions used, lapsed 3 days ago");
  });
});

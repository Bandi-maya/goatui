import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { StudioLevelRow } from "../src/components/studio-level-row";
import { StudioPackRow } from "../src/components/studio-pack-row";
import { StudioDropRow } from "../src/components/studio-drop-row";
import { StudioCoverRow } from "../src/components/studio-cover-row";
import { StudioFloorRow } from "../src/components/studio-floor-row";
import { StudioShowRow } from "../src/components/studio-show-row";
import { StudioCostumeRow } from "../src/components/studio-costume-row";
import { StudioWaitRow } from "../src/components/studio-wait-row";
import { StudioMirrorRow } from "../src/components/studio-mirror-row";
import { StudioTrialRow } from "../src/components/studio-trial-row";
import { StudioStreakRow } from "../src/components/studio-streak-row";
import { StudioLockerRow } from "../src/components/studio-locker-row";

describe("dance studio family", () => {
  it("StudioLevelRow picks a style and names its level", () => {
    const fn = vi.fn();
    render(<StudioLevelRow onSelectedChange={fn} levels={["Beginner", "Improver"]} styles={[{ id: "a", name: "Ballet", levelIndex: 0, perWeek: 2 }, { id: "b", name: "Hip hop", levelIndex: 1 }]} />);
    expect(screen.getByRole("status").textContent).toBe("Pick a style");
    expect(screen.getAllByRole("radio")[0].textContent).toContain("Level 1 of 2, Beginner, 2 classes a week");
    fireEvent.click(screen.getAllByRole("radio")[1]);
    expect(fn).toHaveBeenCalledWith("b");
    expect(screen.getByRole("status").textContent).toBe("Hip hop, Improver");
  });
  it("StudioPackRow words classes left and expiry", () => {
    const { rerender } = render(<StudioPackRow pack="10 class pack" total={10} left={6} expiresOn="12 Nov" daysLeft={24} />);
    expect(screen.getByText("6 of 10 classes left")).toBeTruthy();
    expect(screen.getByRole("status").textContent).toBe("Expires in 24 days");
    rerender(<StudioPackRow pack="10 class pack" total={10} left={0} expiresOn="12 Nov" daysLeft={-3} />);
    expect(screen.getByText("No classes left")).toBeTruthy();
    expect(screen.getByRole("status").textContent).toBe("Expired 3 days ago");
  });
  it("StudioDropRow marks the member's rate", () => {
    const rates = [{ id: "a", label: "Peak", price: 16 }, { id: "b", label: "Student", price: 10 }];
    const { rerender } = render(<StudioDropRow rates={rates} yourId="b" packPerClass={9} />);
    expect(screen.getByRole("status").textContent).toBe("Your rate: Student, $10.00 a class");
    expect(screen.getByText("Pack price per class $9.00")).toBeTruthy();
    rerender(<StudioDropRow rates={rates} />);
    expect(screen.getByRole("status").textContent).toBe("No rate set for you");
  });
  it("StudioCoverRow words the three states", () => {
    const { rerender } = render(<StudioCoverRow lesson="Salsa" when="Thu" usualTeacher="Ana Reyes" state="usual" />);
    expect(screen.getByRole("status").textContent).toBe("Taught by Ana Reyes");
    rerender(<StudioCoverRow lesson="Salsa" when="Thu" usualTeacher="Ana Reyes" coverTeacher="Sam Brook" state="cover" />);
    expect(screen.getByRole("status").textContent).toBe("Cover teacher Sam Brook for Ana Reyes");
    rerender(<StudioCoverRow lesson="Salsa" when="Thu" usualTeacher="Ana Reyes" state="cancelled" />);
    expect(screen.getByRole("status").textContent).toBe("Class cancelled");
  });
  it("StudioFloorRow lists footwear rules", () => {
    render(<StudioFloorRow floors={[{ id: "a", room: "Studio 1", floor: "Sprung wood", footwear: [{ label: "Bare feet", allowed: true }, { label: "Tap shoes", allowed: false }] }]} />);
    expect(screen.getByText("Allowed")).toBeTruthy();
    expect(screen.getByText("Not allowed")).toBeTruthy();
    expect(screen.getByRole("status").textContent).toBe("1 room listed");
  });
  it("StudioShowRow counts rehearsals and days", () => {
    render(<StudioShowRow showcase="Autumn showcase" showcaseOn="Sat 9 Nov" daysToGo={26} attended={3} required={5} nextRehearsal="Sat 12 Oct" />);
    expect(screen.getByText("26 days to go")).toBeTruthy();
    expect(screen.getByRole("status").textContent).toBe("3 of 5 rehearsals attended, next Sat 12 Oct");
  });
  it("StudioCostumeRow counts arrived items and totals", () => {
    render(<StudioCostumeRow items={[{ id: "a", name: "Tunic", size: "M", price: 28, state: "arrived" }, { id: "b", name: "Leggings", price: 14, state: "ordered" }, { id: "c", name: "Clips", price: 5, state: "notOrdered" }]} />);
    expect(screen.getByText("Not ordered")).toBeTruthy();
    expect(screen.getByRole("status").textContent).toBe("1 of 3 items arrived, $47.00 in all");
  });
  it("StudioWaitRow handles an offered spot", () => {
    const take = vi.fn(); const pass = vi.fn();
    render(<StudioWaitRow lesson="Hip hop" place={3} queueLength={7} state="offered" holdUntil="18:30" onTake={take} onPass={pass} />);
    expect(screen.getByText("3rd of 7")).toBeTruthy();
    expect(screen.getByRole("status").textContent).toBe("Spot offered until 18:30");
    fireEvent.click(screen.getByRole("button", { name: "Take spot" }));
    fireEvent.click(screen.getByRole("button", { name: "Pass" }));
    expect(take).toHaveBeenCalled();
    expect(pass).toHaveBeenCalled();
  });
  it("StudioWaitRow shows Leave list while waiting", () => {
    const fn = vi.fn();
    render(<StudioWaitRow lesson="Hip hop" place={11} queueLength={12} state="waiting" onLeave={fn} />);
    expect(screen.getByText("11th of 12")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Leave list" }));
    expect(fn).toHaveBeenCalled();
  });
  it("StudioMirrorRow disables a booked room and picks a free one", () => {
    render(<StudioMirrorRow rooms={[{ id: "a", name: "Studio 1", mirrors: ["north"], capacity: 12, free: false }, { id: "b", name: "Studio 3", mirrors: [], capacity: 8, free: true }]} />);
    expect((screen.getAllByRole("radio")[0] as HTMLButtonElement).disabled).toBe(true);
    expect(screen.getByText("Booked")).toBeTruthy();
    fireEvent.click(screen.getAllByRole("radio")[1]);
    expect(screen.getByRole("status").textContent).toBe("Studio 3, up to 8");
  });
  it("StudioTrialRow words the state and shows Free", () => {
    render(<StudioTrialRow offer="First class trial" price={0} state="booked" booked="Salsa, Thu" />);
    expect(screen.getByText("Free")).toBeTruthy();
    expect(screen.getByRole("status").textContent).toBe("Trial booked");
    expect(screen.getByText("Salsa, Thu")).toBeTruthy();
  });
  it("StudioStreakRow counts weeks in a row up to the latest record", () => {
    render(<StudioStreakRow weeks={[{ id: "1", label: "a", attended: true }, { id: "2", label: "b", attended: false }, { id: "3", label: "c", attended: true }, { id: "4", label: "d", attended: true }, { id: "5", label: "e" }]} />);
    expect(screen.getByRole("status").textContent).toBe("2 weeks in a row, 3 attended in all");
  });
  it("StudioLockerRow words the rental and picks a term", () => {
    const { rerender } = render(<StudioLockerRow locker="14" endsOn="30 Nov" daysLeft={12} defaultSelected="m" terms={[{ id: "w", label: "One week", fee: 4 }, { id: "m", label: "One month", fee: 12 }]} />);
    expect(screen.getByText("Locker 14 until 30 Nov, 12 days left")).toBeTruthy();
    expect(screen.getByRole("status").textContent).toBe("One month, $12.00");
    fireEvent.click(screen.getAllByRole("radio")[0]);
    expect(screen.getByRole("status").textContent).toBe("One week, $4.00");
    rerender(<StudioLockerRow locker="14" endsOn="30 Nov" daysLeft={3} terms={[{ id: "w", label: "One week", fee: 4 }]} />);
    expect(screen.getByText("Locker 14 ends in 3 days")).toBeTruthy();
  });
});

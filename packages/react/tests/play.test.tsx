import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { PlaySignInRow } from "../src/components/play-sign-in-row";
import { PlayCollectRow } from "../src/components/play-collect-row";
import { PlayNapRow } from "../src/components/play-nap-row";
import { PlayMealRow } from "../src/components/play-meal-row";
import { PlayNappyRow } from "../src/components/play-nappy-row";
import { PlayRoomRow } from "../src/components/play-room-row";
import { PlayReportRow } from "../src/components/play-report-row";
import { PlayLateRow } from "../src/components/play-late-row";
import { PlayStampRow } from "../src/components/play-stamp-row";
import { PlayAgeRow } from "../src/components/play-age-row";
import { PlayMoveUpRow } from "../src/components/play-move-up-row";
import { PlayDoseRow } from "../src/components/play-dose-row";

const st = () => screen.getByRole("status").textContent;

describe("Play family", () => {
  it("PlaySignInRow shows state and calls handlers", () => {
    const f = vi.fn();
    const { rerender } = render(<PlaySignInRow child="Mia" state="expected" onSignIn={f} />);
    expect(st()).toBe("Not here yet");
    fireEvent.click(screen.getByText("Sign in"));
    expect(f).toHaveBeenCalled();
    rerender(<PlaySignInRow child="Mia" state="in" inAt="08:15" />);
    expect(st()).toBe("In since 08:15");
    rerender(<PlaySignInRow child="Mia" state="out" outAt="16:40" />);
    expect(st()).toBe("Signed out at 16:40");
  });
  it("PlayCollectRow disables unnamed adults", () => {
    const f = vi.fn();
    render(<PlayCollectRow defaultSelected="a" onSelectedChange={f} people={[{ id: "a", name: "Grace", relation: "Mother", named: true }, { id: "b", name: "Tobi", relation: "Grandparent", named: true }, { id: "c", name: "Sam", relation: "Friend", named: false }]} />);
    expect(st()).toBe("Collected by Grace, mother");
    expect((screen.getAllByRole("radio")[2] as HTMLButtonElement).disabled).toBe(true);
    fireEvent.click(screen.getAllByRole("radio")[1]);
    expect(f).toHaveBeenCalledWith("b");
    expect(st()).toBe("Collected by Tobi, grandparent");
  });
  it("PlayNapRow totals naps", () => {
    render(<PlayNapRow naps={[{ id: "a", start: 9.5, end: 10.25 }, { id: "b", start: 12.5, end: 13.75 }]} />);
    expect(st()).toBe("2 naps, 2 h asleep");
    expect(screen.getByText("12:30 to 13:45, 1 h 15 min")).toBeTruthy();
  });
  it("PlayMealRow counts eaten", () => {
    render(<PlayMealRow meals={[{ id: "a", label: "Lunch", amount: "all" }, { id: "b", label: "Snack", amount: "later" }]} />);
    expect(st()).toBe("1 of 2 meals eaten");
    expect(screen.getByText("Not served yet")).toBeTruthy();
  });
  it("PlayNappyRow counts changes", () => {
    render(<PlayNappyRow changes={[{ id: "a", time: "08:40", kind: "wet" }, { id: "b", time: "12:00", kind: "dry" }]} />);
    expect(st()).toBe("2 changes, 1 wet or dirty");
  });
  it("PlayRoomRow compares ratio", () => {
    const { rerender } = render(<PlayRoomRow room="Ducklings" kids={6} staff={2} limit={4} />);
    expect(st()).toBe("Within the stated ratio");
    rerender(<PlayRoomRow room="Ducklings" kids={9} staff={2} limit={4} />);
    expect(st()).toBe("Over the stated ratio");
  });
  it("PlayReportRow counts parts", () => {
    render(<PlayReportRow parts={[{ id: "a", part: "Morning", mood: "happy" }]} />);
    expect(st()).toBe("1 part of the day logged");
    expect(screen.getByText("Morning, Happy")).toBeTruthy();
  });
  it("PlayLateRow computes blocks and fee", () => {
    const { rerender } = render(<PlayLateRow closesAt="18:00" collectedAt="18:12" minutesLate={12} blockMinutes={15} feePerBlock={10} />);
    expect(st()).toBe("12 min late");
    expect(screen.getByText("1 block of 15 min, fee $10.00")).toBeTruthy();
    rerender(<PlayLateRow closesAt="18:00" collectedAt="18:20" minutesLate={20} blockMinutes={15} feePerBlock={10} />);
    expect(screen.getByText("2 blocks of 15 min, fee $20.00")).toBeTruthy();
    rerender(<PlayLateRow closesAt="18:00" collectedAt="17:50" minutesLate={0} blockMinutes={15} feePerBlock={10} />);
    expect(st()).toBe("Collected on time");
  });
  it("PlayStampRow counts stamps", () => {
    const { rerender } = render(<PlayStampRow total={10} stamped={6} reward="a free session" />);
    expect(st()).toBe("6 of 10 stamps, 4 to go for a free session");
    rerender(<PlayStampRow total={10} stamped={10} reward="a free session" />);
    expect(st()).toBe("Card full, a free session is yours");
  });
  it("PlayAgeRow disables closed zones", () => {
    render(<PlayAgeRow defaultSelected="a" zones={[{ id: "a", name: "Toddler zone", ages: "0 to 2", open: true }, { id: "b", name: "Climbing zone", ages: "6 to 11", open: false }]} />);
    expect(st()).toBe("Toddler zone, ages 0 to 2");
    expect((screen.getAllByRole("radio")[1] as HTMLButtonElement).disabled).toBe(true);
  });
  it("PlayMoveUpRow counts visits", () => {
    render(<PlayMoveUpRow from="Ducklings" to="Owls" date="4 Nov" daysLeft={12} visitsDone={2} visitsTotal={3} />);
    expect(st()).toBe("2 of 3 settling visits done");
    expect(screen.getByText("Moves 4 Nov, in 12 days")).toBeTruthy();
  });
  it("PlayDoseRow counts given doses", () => {
    render(<PlayDoseRow doses={[{ id: "a", time: "12:00", name: "Syrup", given: true, givenBy: "Ife" }, { id: "b", time: "15:30", name: "Syrup", given: false }]} />);
    expect(st()).toBe("1 of 2 doses given");
    expect(screen.getByText("Given by Ife")).toBeTruthy();
    expect(screen.getByText("Due")).toBeTruthy();
  });
});

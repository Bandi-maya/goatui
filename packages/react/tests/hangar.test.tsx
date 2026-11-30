import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { HangarHoursRow } from "../src/components/hangar-hours-row";
import { HangarAircraftRow } from "../src/components/hangar-aircraft-row";
import { HangarInstructorRow } from "../src/components/hangar-instructor-row";
import { HangarHobbsRow } from "../src/components/hangar-hobbs-row";
import { HangarWeatherRow } from "../src/components/hangar-weather-row";
import { HangarMedicalRow } from "../src/components/hangar-medical-row";
import { HangarStageRow } from "../src/components/hangar-stage-row";
import { HangarEndorseRow } from "../src/components/hangar-endorse-row";
import { HangarWrittenRow } from "../src/components/hangar-written-row";
import { HangarBillRow } from "../src/components/hangar-bill-row";
import { HangarExamRow } from "../src/components/hangar-exam-row";
import { HangarMaintRow } from "../src/components/hangar-maint-row";

const st = () => screen.getByRole("status").textContent;

describe("flight school family", () => {
  it("HangarHoursRow counts met requirements", () => {
    render(<HangarHoursRow categories={[{ id: "a", label: "Dual", logged: 22.5, required: 20 }, { id: "b", label: "Solo", logged: 6.5, required: 10 }, { id: "c", label: "Night", logged: 1 }]} />);
    expect(st()).toBe("1 of 2 requirements met");
    expect(screen.getByText(/22.5 of 20 h, Met/)).toBeTruthy();
    expect(screen.getByText("1 h")).toBeTruthy();
  });
  it("HangarAircraftRow disables unavailable aircraft", () => {
    const fn = vi.fn();
    render(<HangarAircraftRow onSelectedChange={fn} aircraft={[{ id: "a", tail: "N123AB", type: "Cessna 172", seats: 4, available: true }, { id: "b", tail: "N456CD", type: "Piper", seats: 1, available: false }]} />);
    expect((screen.getAllByRole("radio")[1] as HTMLButtonElement).disabled).toBe(true);
    expect(screen.getByText("Not available")).toBeTruthy();
    fireEvent.click(screen.getAllByRole("radio")[0]);
    expect(fn).toHaveBeenCalledWith("a");
    expect(st()).toBe("N123AB, Cessna 172");
  });
  it("HangarInstructorRow words next free lesson", () => {
    render(<HangarInstructorRow instructors={[{ id: "a", name: "Dana", rating: "Chief", nextFree: "Thu 09:00", taught: 3200, open: true }, { id: "b", name: "Ravi", rating: "Instructor", nextFree: "Fri", taught: 850, open: false }]} />);
    expect(screen.getByText("Booked out")).toBeTruthy();
    expect(screen.getByText("No lessons free")).toBeTruthy();
    fireEvent.click(screen.getAllByRole("radio")[0]);
    expect(st()).toBe("Dana, next free Thu 09:00");
  });
  it("HangarHobbsRow words hours flown and the charge", () => {
    const { rerender } = render(<HangarHobbsRow tail="N123AB" start={1204.3} end={1205.7} rate={145} />);
    expect(st()).toBe("Flown 1.4 h, $203.00");
    rerender(<HangarHobbsRow tail="N123AB" start={1204.3} />);
    expect(st()).toBe("Flight not closed");
  });
  it("HangarWeatherRow compares readings with the school's limits", () => {
    render(<HangarWeatherRow readings={[{ id: "w", label: "Wind", value: 18, unit: "kt", limit: 15, kind: "max" }, { id: "v", label: "Visibility", value: 8, unit: "km", limit: 5, kind: "min" }]} />);
    expect(st()).toBe("1 reading outside the school's limits");
    expect(screen.getByText("Outside")).toBeTruthy();
    expect(screen.getByText("Within")).toBeTruthy();
  });
  it("HangarMedicalRow words expiry", () => {
    const { rerender } = render(<HangarMedicalRow certificate="Class 2" state="expiring" expiresOn="27 Nov" daysLeft={40} />);
    expect(st()).toBe("Expires in 40 days");
    rerender(<HangarMedicalRow certificate="Class 2" state="expired" expiresOn="27 Nov" daysLeft={-3} />);
    expect(st()).toBe("Expired 3 days ago");
  });
  it("HangarStageRow names the stage and hours", () => {
    render(<HangarStageRow stages={["Pre-solo", "Solo", "Cross-country"]} stageIndex={1} hoursInStage={6.5} />);
    expect(st()).toBe("Stage 2 of 3, Solo, 6.5 h");
    expect(screen.getByText("Now")).toBeTruthy();
  });
  it("HangarEndorseRow counts endorsements held", () => {
    render(<HangarEndorseRow endorsements={[{ id: "a", name: "Solo", givenOn: "3 Sep" }, { id: "b", name: "Night" }]} />);
    expect(st()).toBe("1 of 2 endorsements held");
    expect(screen.getByText("Not yet")).toBeTruthy();
  });
  it("HangarWrittenRow gives the best score against the pass mark", () => {
    render(<HangarWrittenRow passMark={70} attempts={[{ id: "a", date: "2 Oct", score: 64 }, { id: "b", date: "16 Oct", score: 82 }]} />);
    expect(st()).toBe("Best 82 percent, pass mark 70");
    expect(screen.getByText(/64 percent, Below the pass mark/)).toBeTruthy();
  });
  it("HangarBillRow totals the lines", () => {
    render(<HangarBillRow lines={[{ id: "a", label: "Aircraft hire", qty: 1.4, unit: "h", rate: 145 }, { id: "b", label: "Landing fee", qty: 2, unit: "landings", rate: 8 }]} />);
    expect(st()).toBe("Total $219.00");
    expect(screen.getByText("1.4 h at $145.00")).toBeTruthy();
  });
  it("HangarExamRow words each state", () => {
    const { rerender } = render(<HangarExamRow test="Practical" examiner="Moira" when="Wed 10:00" state="requested" />);
    expect(st()).toBe("Waiting for the examiner");
    rerender(<HangarExamRow test="Practical" examiner="Moira" when="Wed 10:00" state="confirmed" />);
    expect(st()).toBe("Confirmed for Wed 10:00");
    rerender(<HangarExamRow test="Practical" examiner="Moira" when="Wed 10:00" state="cancelled" />);
    expect(st()).toBe("Cancelled");
  });
  it("HangarMaintRow counts inspections due", () => {
    render(<HangarMaintRow tail="N123AB" inspections={[{ id: "a", label: "100 hour", hoursLeft: 18.5, interval: 100 }, { id: "b", label: "50 hour", hoursLeft: 0, interval: 50 }]} />);
    expect(st()).toBe("1 of 2 inspections due");
    expect(screen.getByText("18.5 h left of 100 h")).toBeTruthy();
    expect(screen.getByText("Due")).toBeTruthy();
  });
});

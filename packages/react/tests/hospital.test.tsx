import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { VisitingHoursRow } from "../src/components/visiting-hours-row";
import { RoomBedTile } from "../src/components/room-bed-tile";
import { NurseCallStatusRow } from "../src/components/nurse-call-status-row";
import { MealTrayOrderRow } from "../src/components/meal-tray-order-row";
import { DischargeChecklistRow } from "../src/components/discharge-checklist-row";
import { VisitorLimitChip } from "../src/components/visitor-limit-chip";
import { MedicationRoundRow } from "../src/components/medication-round-row";
import { QuietHoursNotice } from "../src/components/quiet-hours-notice";
import { DoctorRoundTile } from "../src/components/doctor-round-tile";
import { WristbandCheckRow } from "../src/components/wristband-check-row";
import { ParkingValidationRow } from "../src/components/parking-validation-row";
import { CareTeamContactRow } from "../src/components/care-team-contact-row";

const W = [{ label: "Afternoon", from: "2:00 pm", to: "4:00 pm" }, { label: "Evening", from: "6:00 pm", to: "8:00 pm" }];

describe("hospital family", () => {
  it("VisitingHoursRow words open and closed from the window the parent names", () => {
    const { rerender } = render(<VisitingHoursRow ward="Ward 4" windows={W} openIndex={0} />);
    expect(screen.getByText("Open now until 4:00 pm")).toBeTruthy();
    rerender(<VisitingHoursRow ward="Ward 4" windows={W} openIndex={null} nextOpens="6:00 pm" />);
    expect(screen.getByText("Closed now, next opens 6:00 pm")).toBeTruthy();
    expect(screen.getByText("6:00 pm to 8:00 pm")).toBeTruthy();
    rerender(<VisitingHoursRow ward="Ward 4" windows={W} openIndex={null} />);
    expect(screen.getByText("Closed now")).toBeTruthy();
  });
  it("RoomBedTile shows room, bed, ward and the precaution only when given", () => {
    const { rerender } = render(<RoomBedTile room="412" bed="2" ward="Ward 4 East" floor={4} />);
    expect(screen.getByText("412")).toBeTruthy();
    expect(screen.getByText("Bed 2")).toBeTruthy();
    expect(screen.getByText("Ward 4 East, floor 4")).toBeTruthy();
    expect(screen.queryByRole("note")).toBeNull();
    rerender(<RoomBedTile room="412" bed="2" ward="Ward 4 East" floor={4} precaution="Masks required" />);
    expect(screen.getByRole("note").textContent).toContain("Masks required");
  });
  it("NurseCallStatusRow words each state and swaps the button", () => {
    const call = vi.fn(), cancel = vi.fn();
    const { rerender } = render(<NurseCallStatusRow state="idle" onCall={call} onCancel={cancel} />);
    expect(screen.getByText("No call active")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Call nurse" }));
    expect(call).toHaveBeenCalledTimes(1);
    rerender(<NurseCallStatusRow state="waiting" waitingMinutes={3} onCancel={cancel} />);
    expect(screen.getByText("Call sent, waiting 3 min")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Cancel call" }));
    expect(cancel).toHaveBeenCalledTimes(1);
    rerender(<NurseCallStatusRow state="coming" />);
    expect(screen.getByText("A nurse is on the way")).toBeTruthy();
    expect(screen.getByText(/emergency button/)).toBeTruthy();
  });
  it("MealTrayOrderRow picks one dish and says what is ordered", () => {
    const fn = vi.fn();
    render(<MealTrayOrderRow meal="Lunch" cutoff="10:30 am" onValueChange={fn} choices={[{ id: "a", label: "Soup", note: "Vegetarian" }, { id: "b", label: "Rice" }]} />);
    expect(screen.getByText("Nothing picked yet")).toBeTruthy();
    fireEvent.click(screen.getByRole("radio", { name: /Rice/ }));
    expect(screen.getByText("Ordered: Rice")).toBeTruthy();
    expect(screen.getByRole("radio", { name: /Rice/ }).getAttribute("aria-checked")).toBe("true");
    expect(fn).toHaveBeenCalledWith("b");
  });
  it("DischargeChecklistRow counts tasks and says Ready to go home at the end", () => {
    const fn = vi.fn();
    render(<DischargeChecklistRow items={[{ id: "a", label: "Meds" }, { id: "b", label: "Letter" }]} onCheckedChange={fn} />);
    expect(screen.getByText("0 of 2 done")).toBeTruthy();
    fireEvent.click(screen.getByRole("checkbox", { name: "Meds" }));
    expect(screen.getByText("1 of 2 done")).toBeTruthy();
    expect(screen.queryByText("Ready to go home")).toBeNull();
    fireEvent.click(screen.getByRole("checkbox", { name: "Letter" }));
    expect(screen.getByText("Ready to go home")).toBeTruthy();
    expect(fn).toHaveBeenLastCalledWith(["a", "b"]);
    fireEvent.click(screen.getByRole("checkbox", { name: "Meds" }));
    expect(screen.getByText("1 of 2 done")).toBeTruthy();
  });
  it("VisitorLimitChip words room left, full and over", () => {
    const { rerender } = render(<VisitorLimitChip current={1} limit={2} />);
    expect(screen.getByText("1 of 2 visitors, 1 more welcome")).toBeTruthy();
    rerender(<VisitorLimitChip current={2} limit={2} />);
    expect(screen.getByText("2 of 2 visitors, room is full")).toBeTruthy();
    rerender(<VisitorLimitChip current={3} limit={2} />);
    expect(screen.getByText("3 of 2 visitors, over the limit")).toBeTruthy();
  });
  it("MedicationRoundRow words given, late, due and later", () => {
    const { rerender } = render(<MedicationRoundRow round="Morning" time="8:00 am" items={4} given minutesUntil={-90} />);
    expect(screen.getByText("Given")).toBeTruthy();
    rerender(<MedicationRoundRow round="Morning" time="8:00 am" items={4} given={false} minutesUntil={-15} />);
    expect(screen.getByText("Late by 15 min")).toBeTruthy();
    rerender(<MedicationRoundRow round="Morning" time="8:00 am" items={1} given={false} minutesUntil={0} />);
    expect(screen.getByText("Due now")).toBeTruthy();
    expect(screen.getByText("1 item")).toBeTruthy();
    rerender(<MedicationRoundRow round="Morning" time="8:00 am" items={4} given={false} minutesUntil={45} />);
    expect(screen.getByText("In 45 min")).toBeTruthy();
  });
  it("QuietHoursNotice words on and off and lists the asks", () => {
    const { rerender } = render(<QuietHoursNotice from="9:00 pm" to="7:00 am" active />);
    expect(screen.getByText("Quiet hours are on until 7:00 am")).toBeTruthy();
    expect(screen.getByText("Keep voices low")).toBeTruthy();
    rerender(<QuietHoursNotice from="9:00 pm" to="7:00 am" active={false} asks={["Plan late visits early"]} />);
    expect(screen.getByText("Quiet hours start at 9:00 pm")).toBeTruthy();
    expect(screen.getByText("Plan late visits early")).toBeTruthy();
    expect(screen.queryByText("Keep voices low")).toBeNull();
  });
  it("DoctorRoundTile marks the current step and words the state", () => {
    const { rerender } = render(<DoctorRoundTile team="Team B" from="9:00 am" to="11:00 am" state="before" />);
    expect(screen.getByText("Round has not started, please stay near")).toBeTruthy();
    expect(screen.getByText("Not yet").closest("li")?.getAttribute("aria-current")).toBe("step");
    rerender(<DoctorRoundTile team="Team B" from="9:00 am" to="11:00 am" state="during" />);
    expect(screen.getByText("Round").closest("li")?.getAttribute("aria-current")).toBe("step");
    rerender(<DoctorRoundTile team="Team B" from="9:00 am" to="11:00 am" state="done" />);
    expect(screen.getByText("Round finished for today")).toBeTruthy();
  });
  it("WristbandCheckRow confirms fields one by one", () => {
    const fn = vi.fn();
    render(<WristbandCheckRow fields={[{ label: "Name", value: "J Okafor" }, { label: "Date of birth", value: "14 Mar 1962" }]} onConfirmedChange={fn} />);
    expect(screen.getByText("0 of 2 checked")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Confirm Name" }));
    expect(screen.getByText("1 of 2 checked")).toBeTruthy();
    expect(screen.getByText("Confirmed")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Confirm Date of birth" }));
    expect(screen.getByText("All checked")).toBeTruthy();
    expect(fn).toHaveBeenLastCalledWith(["Name", "Date of birth"]);
  });
  it("ParkingValidationRow words each state and shows Validate ticket until done", () => {
    const fn = vi.fn();
    const { rerender } = render(<ParkingValidationRow carPark="B" ticket="B-1" status="pending" onValidate={fn} />);
    expect(screen.getByText("Not validated")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Validate ticket" }));
    expect(fn).toHaveBeenCalledTimes(1);
    rerender(<ParkingValidationRow carPark="B" ticket="B-1" status="expired" />);
    expect(screen.getByText("Validation expired")).toBeTruthy();
    rerender(<ParkingValidationRow carPark="B" ticket="B-1" status="validated" until="6:00 pm" />);
    expect(screen.getByText("Validated until 6:00 pm")).toBeTruthy();
    expect(screen.queryByRole("button")).toBeNull();
  });
  it("CareTeamContactRow shows initials and the call back button only on shift", () => {
    const fn = vi.fn();
    const { rerender } = render(<CareTeamContactRow name="Grace Mwangi" role="Ward nurse" extension="4120" onShift shiftNote="7:00 pm" onRequest={fn} />);
    expect(screen.getByText("GM")).toBeTruthy();
    expect(screen.getByText("On shift until 7:00 pm")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Ask for a call back" }));
    expect(fn).toHaveBeenCalledTimes(1);
    rerender(<CareTeamContactRow name="Grace Mwangi" role="Ward nurse" extension="4120" onShift={false} shiftNote="Mon" />);
    expect(screen.getByText("Off shift, back Mon")).toBeTruthy();
    expect(screen.queryByRole("button")).toBeNull();
  });
  it("forwards refs and className", () => {
    const r = React.createRef<HTMLDivElement>();
    render(<CareTeamContactRow ref={r} name="a b" role="r" extension="1" onShift shiftNote="x" className="zz" />);
    expect(r.current?.className).toContain("zz");
  });
});

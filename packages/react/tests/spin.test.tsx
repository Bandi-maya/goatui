import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { SpinMachineRow } from "../src/components/spin-machine-row";
import { SpinCycleRow } from "../src/components/spin-cycle-row";
import { SpinSizeRow } from "../src/components/spin-size-row";
import { SpinDryRow } from "../src/components/spin-dry-row";
import { SpinCardRow } from "../src/components/spin-card-row";
import { SpinDoneRow } from "../src/components/spin-done-row";
import { SpinLoadRow } from "../src/components/spin-load-row";
import { SpinSoapRow } from "../src/components/spin-soap-row";
import { SpinLastRow } from "../src/components/spin-last-row";
import { SpinFaultRow } from "../src/components/spin-fault-row";
import { SpinFoldRow } from "../src/components/spin-fold-row";
import { SpinCoinRow } from "../src/components/spin-coin-row";

const st = () => screen.getByRole("status").textContent;

describe("Spin family", () => {
  it("SpinMachineRow counts free machines", () => {
    render(<SpinMachineRow machines={[{ id: "a", label: "Washer 1", kind: "washer", state: "running", minutesLeft: 12 }, { id: "b", label: "Washer 2", kind: "washer", state: "free" }, { id: "c", label: "Washer 3", kind: "washer", state: "broken" }]} />);
    expect(st()).toBe("1 of 3 machines free");
    expect(screen.getByText("Running, 12 min left")).toBeTruthy();
    expect(screen.getByText("Out of order")).toBeTruthy();
  });
  it("SpinCycleRow names the stage", () => {
    const { rerender } = render(<SpinCycleRow program="Warm 40" stages={["Fill", "Wash", "Rinse", "Spin"]} stageIndex={2} minutesLeft={12} totalMinutes={38} />);
    expect(st()).toBe("Rinse, 12 min left of 38");
    rerender(<SpinCycleRow program="Warm 40" stages={["Fill", "Wash", "Rinse", "Spin"]} stageIndex={3} minutesLeft={0} totalMinutes={38} />);
    expect(st()).toBe("Cycle finished");
  });
  it("SpinSizeRow disables sizes with none free", () => {
    const f = vi.fn();
    render(<SpinSizeRow defaultSelected="a" onSelectedChange={f} sizes={[{ id: "a", name: "Regular", kg: 8, price: 4.5, open: true }, { id: "b", name: "Large", kg: 12, price: 6.5, open: true }, { id: "c", name: "Extra large", kg: 18, price: 9, open: false }]} />);
    expect(st()).toBe("Regular, up to 8 kg, $4.50");
    expect((screen.getAllByRole("radio")[2] as HTMLButtonElement).disabled).toBe(true);
    fireEvent.click(screen.getAllByRole("radio")[1]);
    expect(f).toHaveBeenCalledWith("b");
  });
  it("SpinDryRow steps and stops at the ends", () => {
    const f = vi.fn();
    render(<SpinDryRow defaultMinutes={0} step={10} max={20} pricePerStep={1} onMinutesChange={f} />);
    expect(st()).toBe("No time");
    expect((screen.getByLabelText("Less dry time") as HTMLButtonElement).disabled).toBe(true);
    fireEvent.click(screen.getByLabelText("More dry time"));
    expect(st()).toBe("10 min, $1.00");
    fireEvent.click(screen.getByLabelText("More dry time"));
    expect(st()).toBe("20 min, $2.00");
    expect((screen.getByLabelText("More dry time") as HTMLButtonElement).disabled).toBe(true);
    expect(f).toHaveBeenLastCalledWith(20);
  });
  it("SpinCardRow works what the balance covers", () => {
    const { rerender } = render(<SpinCardRow balance={6.5} washPrice={3} dryPrice={2} />);
    expect(st()).toBe("Balance $6.50, 2 washes or 3 dries");
    rerender(<SpinCardRow balance={1} washPrice={3} dryPrice={2} />);
    expect(st()).toBe("Balance $1.00, 0 washes or 0 dries");
  });
  it("SpinDoneRow words inside and past the allowance", () => {
    const { rerender } = render(<SpinDoneRow machine="Washer 1" minutesAgo={12} graceMinutes={20} />);
    expect(st()).toBe("Finished 12 min ago, still inside");
    rerender(<SpinDoneRow machine="Washer 1" minutesAgo={25} graceMinutes={20} />);
    expect(st()).toBe("Finished 25 min ago, past the 20 min the shop allows");
  });
  it("SpinLoadRow words the load", () => {
    const { rerender } = render(<SpinLoadRow kg={5.5} capacity={8} />);
    expect(st()).toBe("5.5 of 8 kg");
    rerender(<SpinLoadRow kg={9} capacity={8} />);
    expect(st()).toBe("9 kg, over the 8 kg capacity");
  });
  it("SpinSoapRow counts low dispensers", () => {
    render(<SpinSoapRow dispensers={[{ id: "a", name: "Detergent", percent: 80 }, { id: "b", name: "Softener", percent: 10 }, { id: "c", name: "Powder", percent: 0 }]} />);
    expect(st()).toBe("2 of 3 dispensers low");
    expect(screen.getByText("Low, 10% left")).toBeTruthy();
    expect(screen.getByText("Empty")).toBeTruthy();
  });
  it("SpinLastRow words the clock", () => {
    const { rerender } = render(<SpinLastRow lastStart="21:00" closes="22:00" minutesToLast={40} />);
    expect(st()).toBe("Last wash in 40 min");
    rerender(<SpinLastRow lastStart="21:00" closes="22:00" minutesToLast={0} />);
    expect(st()).toBe("Last wash is now");
    rerender(<SpinLastRow lastStart="21:00" closes="22:00" minutesToLast={-5} />);
    expect(st()).toBe("Last wash has passed");
  });
  it("SpinFaultRow words the state", () => {
    const { rerender } = render(<SpinFaultRow machine="Washer 3" fault="Door" state="seen" reportedAt="10:20" />);
    expect(st()).toBe("Seen by staff, reported 10:20");
    rerender(<SpinFaultRow machine="Washer 3" fault="Door" state="fixed" />);
    expect(st()).toBe("Fixed");
  });
  it("SpinFoldRow counts free tables", () => {
    render(<SpinFoldRow tables={[{ id: "a", name: "Table 1", taken: true }, { id: "b", name: "Table 2", taken: false }]} />);
    expect(st()).toBe("1 of 2 tables free");
  });
  it("SpinCoinRow counts accepted", () => {
    render(<SpinCoinRow coins={[{ id: "a", label: "Quarter", accepted: true }, { id: "b", label: "20 note", accepted: false }]} />);
    expect(st()).toBe("1 of 2 accepted");
    expect(screen.getByText("Not accepted")).toBeTruthy();
  });
});

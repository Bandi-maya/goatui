import { render, screen, fireEvent } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import {
  TruckTodayLocationRow,
  CashDrawerCountTile,
  GeneratorFuelRow,
  CommissaryCheckInRow,
  CardReaderStatusChip,
  HealthGradeRow,
  CashlessOnlyNoticeRow,
  OrderReadyBuzzerRow,
  WasteOilDisposalRow,
  ShareLocationPromptRow,
  FreezerTempRow,
  IceRunTimerRow,
} from "../src";

describe("food truck and street vendor UI", () => {
  it("TruckTodayLocationRow copies the directions", () => {
    render(<TruckTodayLocationRow />);
    expect(screen.getByText(/sample square/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /copy directions link/i }));
    expect(screen.getByText(/opens straight to the pin/i)).toBeInTheDocument();
  });

  it("CashDrawerCountTile logs the count with variance", () => {
    const onCount = vi.fn();
    render(<CashDrawerCountTile onCount={onCount} />);
    expect(screen.getByText("Not yet")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /log the count/i }));
    expect(onCount).toHaveBeenCalledWith("-Rs 20");
    expect(screen.getByText(/within the rs 50/i)).toBeInTheDocument();
  });

  it("GeneratorFuelRow refuels from low", () => {
    render(<GeneratorFuelRow />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "35");
    expect(screen.getByText("Low")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /log a refuel/i }));
    expect(screen.getByText("Full")).toBeInTheDocument();
    expect(screen.getByText(/topped up and logged/i)).toBeInTheDocument();
  });

  it("CommissaryCheckInRow checks in and undoes", () => {
    const onChange = vi.fn();
    render(<CommissaryCheckInRow onChange={onChange} />);
    fireEvent.click(screen.getByRole("button", { name: /check in the truck/i }));
    expect(onChange).toHaveBeenCalledWith(true);
    expect(screen.getByText(/bay is occupied/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /undo check-in/i }));
    expect(onChange).toHaveBeenCalledWith(false);
  });

  it("CardReaderStatusChip shows online state", () => {
    render(<CardReaderStatusChip />);
    expect(screen.getByText(/taking cards/i)).toBeInTheDocument();
    expect(screen.getByText(/battery 62%/i)).toBeInTheDocument();
  });

  it("CardReaderStatusChip retries when offline", () => {
    const onRetry = vi.fn();
    render(<CardReaderStatusChip batteryPercent={8} onRetry={onRetry} />);
    expect(screen.getByText(/card reader,/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /retry/i }));
    expect(onRetry).toHaveBeenCalled();
  });

  it("HealthGradeRow notes the next visit", () => {
    render(<HealthGradeRow />);
    expect(screen.getByText("A")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /note the next visit/i }));
    expect(screen.getByText(/on the calendar a week before/i)).toBeInTheDocument();
  });

  it("CashlessOnlyNoticeRow flips the notice", () => {
    render(<CashlessOnlyNoticeRow />);
    expect(screen.getByText(/cash and cards both welcome/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("switch", { name: /cards only notice/i }));
    expect(screen.getByText(/cards only, no change in the drawer/i)).toBeInTheDocument();
  });

  it("OrderReadyBuzzerRow serves a number", () => {
    const onServe = vi.fn();
    render(<OrderReadyBuzzerRow onServe={onServe} />);
    fireEvent.click(screen.getByRole("button", { name: "#12" }));
    expect(onServe).toHaveBeenCalledWith("12");
    expect(screen.queryByRole("button", { name: "#12" })).toBeNull();
    expect(screen.getByText(/next up: #15/i)).toBeInTheDocument();
  });

  it("WasteOilDisposalRow empties the container", () => {
    render(<WasteOilDisposalRow />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "70");
    fireEvent.click(screen.getByRole("button", { name: /log the pickup/i }));
    expect(screen.getByText(/manifest number/i)).toBeInTheDocument();
  });

  it("ShareLocationPromptRow posts the spot", () => {
    render(<ShareLocationPromptRow />);
    fireEvent.click(screen.getByRole("button", { name: /post today's spot/i }));
    expect(screen.getByText(/menu photo from yesterday/i)).toBeInTheDocument();
  });

  it("FreezerTempRow logs the temps", () => {
    render(<FreezerTempRow />);
    expect(screen.getByText(/3.2 c, safe/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /log these temps/i }));
    expect(screen.getByText(/in the health file/i)).toBeInTheDocument();
  });

  it("IceRunTimerRow resets the clock", () => {
    render(<IceRunTimerRow />);
    expect(screen.getByText(/1 h 40 min/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /back with ice/i }));
    expect(screen.getByText(/starts again from zero/i)).toBeInTheDocument();
  });
});

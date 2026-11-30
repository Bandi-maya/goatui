import { render, screen, fireEvent, act } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { DeviceBatteryRowCatalog as DeviceBatteryRow,
  FirmwareUpdateRow,
  GuestAccessCodeCard,
  DevicePairingCard,
  VacationModeCard,
  LeakSensorAlertCard,
  MaintenanceFilterRow,
  IntercomDoorbellCard,
  EnergyTariffRow,
  SmokeAlarmStatusRow,
  AwayReportCard,
  DeviceUsageInsightCard,
} from "../src";

describe("smart home & IoT components", () => {
  it("DeviceBatteryRow flags low batteries and offers replace", () => {
    const onReplace = vi.fn();
    render(<DeviceBatteryRow onReplace={onReplace} />);
    expect(screen.getByText("2 low")).toBeInTheDocument();
    expect(screen.getByLabelText("Front door lock battery")).toHaveAttribute("aria-valuenow", "7");
    fireEvent.click(screen.getAllByRole("button", { name: /replace/i })[1]);
    expect(onReplace).toHaveBeenCalledWith("d3");
  });

  it("FirmwareUpdateRow walks idle -> updating -> done", () => {
    vi.useFakeTimers();
    render(<FirmwareUpdateRow />);
    fireEvent.click(screen.getByRole("button", { name: /update/i }));
    expect(screen.getByText(/installing v2\.5\.0/i)).toBeInTheDocument();
    act(() => {
      vi.advanceTimersByTime(1400);
    });
    expect(screen.getByText(/updated to v2\.5\.0/i)).toBeInTheDocument();
    vi.useRealTimers();
  });

  it("GuestAccessCodeCard renders code digits and copies", () => {
    render(<GuestAccessCodeCard code="4821" />);
    expect(screen.getByText("4")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /copy code/i }));
    expect(screen.getByRole("button", { name: /copied/i })).toBeInTheDocument();
  });

  it("DevicePairingCard gates pairing on a 6-digit code", () => {
    const onPair = vi.fn();
    render(<DevicePairingCard onPair={onPair} />);
    const btn = screen.getByRole("button", { name: /pair device/i });
    expect(btn).toBeDisabled();
    fireEvent.change(screen.getByLabelText(/device setup code/i), { target: { value: "123456" } });
    expect(btn).toBeEnabled();
    fireEvent.click(btn);
    expect(screen.getByText(/paired\./i)).toBeInTheDocument();
    expect(onPair).toHaveBeenCalledWith("123456");
  });

  it("VacationModeCard arms and disarms", () => {
    const onChange = vi.fn();
    render(<VacationModeCard onChange={onChange} />);
    fireEvent.click(screen.getByRole("button", { name: /arm away mode/i }));
    expect(screen.getByText("Armed")).toBeInTheDocument();
    expect(onChange).toHaveBeenCalledWith(true);
    fireEvent.click(screen.getByRole("button", { name: /disarm/i }));
    expect(onChange).toHaveBeenCalledWith(false);
  });

  it("LeakSensorAlertCard closes the valve", () => {
    const onShutoff = vi.fn();
    render(<LeakSensorAlertCard onShutoff={onShutoff} />);
    expect(screen.getByRole("alert")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /close main valve/i }));
    expect(screen.getByText(/main water valve closed/i)).toBeInTheDocument();
    expect(onShutoff).toHaveBeenCalled();
  });

  it("MaintenanceFilterRow orders a replacement when low", () => {
    render(<MaintenanceFilterRow lifePct={22} />);
    fireEvent.click(screen.getByRole("button", { name: /order rs 899/i }));
    expect(screen.getByText(/replacement ordered/i)).toBeInTheDocument();
  });

  it("IntercomDoorbellCard answers the ring", () => {
    const onAnswer = vi.fn();
    render(<IntercomDoorbellCard onAnswer={onAnswer} />);
    fireEvent.click(screen.getByRole("button", { name: /answer/i }));
    expect(screen.getByText(/on the intercom/i)).toBeInTheDocument();
    expect(onAnswer).toHaveBeenCalled();
  });

  it("EnergyTariffRow highlights the current rate", () => {
    render(<EnergyTariffRow />);
    expect(screen.getByText("Rs 6.80/kWh")).toBeInTheDocument();
    expect(screen.getByText("Peak")).toBeInTheDocument();
  });

  it("SmokeAlarmStatusRow tests the failing alarm", () => {
    const onTest = vi.fn();
    render(<SmokeAlarmStatusRow onTest={onTest} />);
    expect(screen.getByText("1 needs a test")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /test now/i }));
    expect(screen.getByText("all clear")).toBeInTheDocument();
    expect(onTest).toHaveBeenCalledWith("a3");
  });

  it("AwayReportCard renders the digest stats", () => {
    render(<AwayReportCard />);
    expect(screen.getByText("41.5")).toBeInTheDocument();
    expect(screen.getByText("doorbell rings")).toBeInTheDocument();
  });

  it("DeviceUsageInsightCard applies the suggestion", () => {
    const onApply = vi.fn();
    render(<DeviceUsageInsightCard onApply={onApply} />);
    fireEvent.click(screen.getByRole("button", { name: /set it up/i }));
    expect(screen.getByText(/schedule created/i)).toBeInTheDocument();
    expect(onApply).toHaveBeenCalled();
  });
});

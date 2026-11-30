import { render, screen, fireEvent } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import {
  CommunityGrantApplicationRow,
  ServiceRequestReferenceRow,
  RecyclingSortingGuideRow,
  PublicConsultationRow,
  ElectoralRegisterRow,
  CertificateCopyOrderRow,
  CouncilMeetingAgendaRow,
  PollingStationRow,
  TaxBandCheckRow,
  BusinessRateReliefRow,
  WinterGrittingRouteRow,
  CommunityFridgeRow,
} from "../src";

describe("local council services and citizen requests UI", () => {
  it("CommunityGrantApplicationRow withdraws the bid", () => {
    const onWithdraw = vi.fn();
    render(<CommunityGrantApplicationRow onWithdraw={onWithdraw} />);
    expect(screen.getByText(/£4,800/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /withdraw the bid/i }));
    expect(onWithdraw).toHaveBeenCalledTimes(1);
    expect(screen.getByText(/panel will not score this bid/i)).toBeInTheDocument();
  });

  it("ServiceRequestReferenceRow copies the reference", () => {
    render(<ServiceRequestReferenceRow />);
    expect(screen.getByText("ENV-2026-08417")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /^copy$/i }));
    expect(screen.getByText(/reference copied/i)).toBeInTheDocument();
  });

  it("RecyclingSortingGuideRow answers for the picked item", () => {
    render(<RecyclingSortingGuideRow />);
    fireEvent.click(screen.getByRole("button", { name: /pizza box/i }));
    expect(screen.getByText(/grey general waste/i)).toBeInTheDocument();
  });

  it("PublicConsultationRow records a response once", () => {
    const onRespond = vi.fn();
    render(<PublicConsultationRow onRespond={onRespond} />);
    fireEvent.click(screen.getByRole("button", { name: /^support$/i }));
    expect(onRespond).toHaveBeenCalledTimes(1);
    expect(screen.getByText(/response recorded/i)).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /^object$/i })).not.toBeInTheDocument();
  });

  it("ElectoralRegisterRow registers by the deadline", () => {
    render(<ElectoralRegisterRow />);
    expect(screen.getByText(/not registered/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /register by 16 april/i }));
    expect(screen.getByText(/your poll card arrives/i)).toBeInTheDocument();
  });

  it("CertificateCopyOrderRow totals the copies and orders", () => {
    const onOrder = vi.fn();
    render(<CertificateCopyOrderRow onOrder={onOrder} />);
    fireEvent.click(screen.getByRole("button", { name: /marriage/i }));
    fireEvent.click(screen.getByRole("button", { name: /one more copy/i }));
    fireEvent.click(screen.getByRole("button", { name: /order for £25.00/i }));
    expect(onOrder).toHaveBeenCalledWith("Marriage", 2);
    expect(screen.getByText(/2 marriage certificates ordered/i)).toBeInTheDocument();
  });

  it("CouncilMeetingAgendaRow sets the reminder", () => {
    render(<CouncilMeetingAgendaRow />);
    expect(screen.getByText(/item 6: elm road/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /remind me to watch the webcast/i }));
    expect(screen.getByText(/reminder set for an hour before/i)).toBeInTheDocument();
  });

  it("PollingStationRow saves the voting plan", () => {
    render(<PollingStationRow />);
    fireEvent.click(screen.getByRole("button", { name: /save my voting plan/i }));
    expect(screen.getByText(/vote before work, home by 8/i)).toBeInTheDocument();
  });

  it("TaxBandCheckRow reveals the challenge steps", () => {
    render(<TaxBandCheckRow />);
    expect(screen.getByText(/band c/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /think the band is wrong/i }));
    expect(screen.getByText(/listing officer/i)).toBeInTheDocument();
  });

  it("BusinessRateReliefRow applies for the relief", () => {
    render(<BusinessRateReliefRow />);
    expect(screen.getByText(/£5,686 a year/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /apply for the relief/i }));
    expect(screen.getByText(/shows on your next rates bill/i)).toBeInTheDocument();
  });

  it("WinterGrittingRouteRow expands the forecast", () => {
    render(<WinterGrittingRouteRow />);
    fireEvent.click(screen.getByRole("button", { name: /tonight's forecast/i }));
    expect(screen.getByText(/ice expected overnight/i)).toBeInTheDocument();
  });

  it("CommunityFridgeRow pledges a low item", () => {
    render(<CommunityFridgeRow />);
    fireEvent.click(screen.getByRole("button", { name: /tinned tomatoes/i }));
    expect(screen.getByText(/watch for tinned tomatoes/i)).toBeInTheDocument();
  });
});

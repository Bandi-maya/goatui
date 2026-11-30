import { render, screen, fireEvent } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import {
  ExtraPaymentWhatIfRow,
  PayoffForecastTile,
  EmiScheduleRow,
  EligibilityCheckerTile,
  PrepaymentPenaltyNoteRow,
  CoApplicantRow,
  LoanStatementDownloadRow,
  BalanceTransferCard,
  PartPrepaymentRow,
  LoanTopUpTile,
  ForeclosureQuoteRow,
  EmiHolidayRow,
} from "../src";

describe("loans & mortgage components", () => {
  it("ExtraPaymentWhatIfRow zeroes savings at zero extra", () => {
    const onChange = vi.fn();
    render(<ExtraPaymentWhatIfRow onChange={onChange} />);
    expect(screen.getByText("Rs 3.1 lakh")).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText(/extra amount/i), { target: { value: "0" } });
    expect(onChange).toHaveBeenCalledWith(0);
    expect(screen.getByText("Rs 0")).toBeInTheDocument();
  });

  it("PayoffForecastTile shows the pulled-in date", () => {
    render(<PayoffForecastTile />);
    expect(screen.getByText("Mar 2041")).toBeInTheDocument();
    expect(screen.getByText("Jul 2043")).toBeInTheDocument();
    expect(screen.getByText(/22% of principal repaid/i)).toBeInTheDocument();
  });

  it("EmiScheduleRow splits principal and interest", () => {
    render(<EmiScheduleRow />);
    expect(screen.getByText("Dec 2026")).toBeInTheDocument();
    expect(screen.getByText("Rs 8,100")).toBeInTheDocument();
    expect(screen.getByText("Rs 16,200")).toBeInTheDocument();
  });

  it("EligibilityCheckerTile computes an indicative amount", () => {
    const onCheck = vi.fn();
    render(<EligibilityCheckerTile onCheck={onCheck} />);
    fireEvent.click(screen.getByRole("button", { name: /check eligibility/i }));
    expect(onCheck).toHaveBeenCalledWith(120000, 18000);
    expect(screen.getByRole("status")).toHaveTextContent(/30,60,000/);
  });

  it("PrepaymentPenaltyNoteRow expands the fine print", () => {
    render(<PrepaymentPenaltyNoteRow />);
    fireEvent.click(screen.getByRole("button", { name: /details/i }));
    expect(screen.getByText(/part-pay up to 25%/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /^less$/i }));
    expect(screen.queryByText(/part-pay up to 25%/i)).not.toBeInTheDocument();
  });

  it("CoApplicantRow adds and shows the boost", () => {
    const onAdd = vi.fn();
    render(<CoApplicantRow onAdd={onAdd} />);
    fireEvent.click(screen.getByRole("button", { name: /^add$/i }));
    expect(onAdd).toHaveBeenCalled();
    expect(screen.getByRole("status")).toHaveTextContent(/rs 18 lakh/i);
  });

  it("LoanStatementDownloadRow marks a document saved", () => {
    const onDownload = vi.fn();
    render(<LoanStatementDownloadRow onDownload={onDownload} />);
    fireEvent.click(screen.getAllByRole("button", { name: /pdf/i })[0]);
    expect(onDownload).toHaveBeenCalledWith("interest-cert");
    expect(screen.getByRole("button", { name: /saved/i })).toBeDisabled();
  });

  it("BalanceTransferCard starts a transfer", () => {
    const onStart = vi.fn();
    render(<BalanceTransferCard onStart={onStart} />);
    expect(screen.getByText("8.35%")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /start transfer/i }));
    expect(onStart).toHaveBeenCalled();
  });

  it("PartPrepaymentRow picks an effect and applies", () => {
    const onApply = vi.fn();
    render(<PartPrepaymentRow onApply={onApply} />);
    fireEvent.click(screen.getByRole("radio", { name: /reduce emi/i }));
    fireEvent.click(screen.getByRole("button", { name: /apply prepayment/i }));
    expect(onApply).toHaveBeenCalledWith(100000, "reduce-emi");
    expect(screen.getByRole("status")).toHaveTextContent(/emi drops/i);
  });

  it("LoanTopUpTile applies or keeps the offer", () => {
    const onApply = vi.fn();
    render(<LoanTopUpTile onApply={onApply} />);
    fireEvent.click(screen.getByRole("button", { name: /apply in 2 steps/i }));
    expect(onApply).toHaveBeenCalled();
    expect(screen.getByRole("status")).toHaveTextContent(/application started/i);
  });

  it("ForeclosureQuoteRow totals and requests the letter", () => {
    render(<ForeclosureQuoteRow />);
    expect(screen.getByText("Rs 31,98,420")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /get foreclosure letter/i }));
    expect(screen.getByRole("button", { name: /letter requested/i })).toBeDisabled();
  });

  it("EmiHolidayRow shows the cost and requests", () => {
    const onRequest = vi.fn();
    render(<EmiHolidayRow onRequest={onRequest} />);
    expect(screen.getByText(/rs 16,200/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /request/i }));
    expect(onRequest).toHaveBeenCalled();
    expect(screen.getByRole("status")).toHaveTextContent(/deferment requested/i);
  });
});

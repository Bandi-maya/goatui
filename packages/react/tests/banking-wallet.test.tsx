import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { TransferAmountKeypad } from "../src/components/transfer-amount-keypad";
import { BeneficiaryRow } from "../src/components/beneficiary-row";
import { StatementMonthPicker } from "../src/components/statement-month-picker";
import { SecurityLimitSliderRow } from "../src/components/security-limit-slider-row";
import { CardSpendControlsRow } from "../src/components/card-spend-controls-row";
import { RecurringTransferRow } from "../src/components/recurring-transfer-row";
import { PayeeSearchBar } from "../src/components/payee-search-bar";
import { PinEntryDots } from "../src/components/pin-entry-dots";
import { TransactionDisputeCard } from "../src/components/transaction-dispute-card";
import { RoundUpRuleTile } from "../src/components/round-up-rule-tile";
import { CashbackTierProgress } from "../src/components/cashback-tier-progress";
import { AccountNumberCopyRow } from "../src/components/account-number-copy-row";

describe("TransferAmountKeypad", () => {
  it("builds an amount, blocks repeats and submits", () => {
    const onChange = vi.fn();
    const onSubmit = vi.fn();
    render(<TransferAmountKeypad onChange={onChange} onSubmit={onSubmit} />);
    const cont = screen.getByRole("button", { name: "Continue" });
    expect(cont).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: "Digit 2" }));
    fireEvent.click(screen.getByRole("button", { name: "Digit 5" }));
    fireEvent.click(screen.getByRole("button", { name: "Digit 0" }));
    expect(onChange).toHaveBeenLastCalledWith("250");
    fireEvent.click(screen.getByRole("button", { name: "Delete digit" }));
    expect(onChange).toHaveBeenLastCalledWith("25");
    fireEvent.click(cont);
    expect(onSubmit).toHaveBeenCalledWith("25");
  });

  it("clamps at the max amount", () => {
    const onChange = vi.fn();
    render(<TransferAmountKeypad maxAmount={100} onChange={onChange} />);
    fireEvent.click(screen.getByRole("button", { name: "Digit 9" }));
    fireEvent.click(screen.getByRole("button", { name: "Digit 9" }));
    fireEvent.click(screen.getByRole("button", { name: "Digit 9" }));
    expect(onChange).toHaveBeenLastCalledWith("99");
    expect(onChange).toHaveBeenCalledTimes(2);
  });
});

describe("BeneficiaryRow", () => {
  it("shows verified tick and pays", () => {
    const onPay = vi.fn();
    const onSelect = vi.fn();
    render(<BeneficiaryRow onPay={onPay} onSelect={onSelect} />);
    expect(screen.getByLabelText("Verified")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Open beneficiary Asha Verma" }));
    expect(onSelect).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByRole("button", { name: "Pay" }));
    expect(onPay).toHaveBeenCalledTimes(1);
  });
});

describe("StatementMonthPicker", () => {
  it("selects a month and disables future months", () => {
    const onSelect = vi.fn();
    render(<StatementMonthPicker onSelect={onSelect} />);
    expect(screen.getByRole("radio", { name: "Dec" })).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: "Previous year" }));
    const dec = screen.getByRole("radio", { name: "Dec" });
    expect(dec).not.toBeDisabled();
    fireEvent.click(dec);
    expect(onSelect).toHaveBeenCalledWith(2025, 11);
    expect(screen.getByRole("button", { name: "Download Dec 2025 statement" })).toBeInTheDocument();
  });
});

describe("SecurityLimitSliderRow", () => {
  it("moves the limit and warns above the verification threshold", () => {
    const onChange = vi.fn();
    render(<SecurityLimitSliderRow onChange={onChange} />);
    expect(screen.getByText(/Instant approve/)).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText("Online payments daily limit"), { target: { value: "150000" } });
    expect(onChange).toHaveBeenCalledWith(150000);
    expect(screen.getByText(/needs extra verification/)).toBeInTheDocument();
  });
});


describe("RecurringTransferRow", () => {
  it("pauses the schedule and opens edit", () => {
    const onToggle = vi.fn();
    const onEdit = vi.fn();
    render(<RecurringTransferRow onToggle={onToggle} onEdit={onEdit} />);
    expect(screen.getByText("Next: 5 Dec")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Edit recurring transfer to Asha Verma" }));
    expect(onEdit).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByRole("switch", { name: "Recurring transfer active" }));
    expect(onToggle).toHaveBeenCalledWith(false);
    expect(screen.getByText("Paused")).toBeInTheDocument();
  });
});

describe("PayeeSearchBar", () => {
  it("filters recent chips and selects one", () => {
    const onSearch = vi.fn();
    const onSelect = vi.fn();
    render(<PayeeSearchBar onSearch={onSearch} onSelect={onSelect} />);
    expect(screen.getByRole("button", { name: /Meera/ })).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText("Search payees"), { target: { value: "ro" } });
    expect(onSearch).toHaveBeenCalledWith("ro");
    expect(screen.queryByRole("button", { name: /Meera/ })).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Rohan/ }));
    expect(onSelect).toHaveBeenCalledWith({ id: "p2", name: "Rohan" });
  });
});

describe("PinEntryDots", () => {
  it("fills dots and announces an error", () => {
    const { rerender } = render(<PinEntryDots value="12" />);
    expect(screen.getByRole("img", { name: "2 of 4 PIN digits entered" })).toBeInTheDocument();
    rerender(<PinEntryDots value="1234" error />);
    expect(screen.getByRole("img", { name: "4 of 4 PIN digits entered" })).toBeInTheDocument();
    expect(screen.getByText("Incorrect PIN, try again")).toBeInTheDocument();
  });
});

describe("TransactionDisputeCard", () => {
  it("needs a reason before raising", () => {
    const onSubmit = vi.fn();
    render(<TransactionDisputeCard onSubmit={onSubmit} />);
    expect(screen.getByRole("button", { name: "Raise dispute" })).toBeDisabled();
    fireEvent.click(screen.getByRole("radio", { name: "Charged twice" }));
    fireEvent.click(screen.getByRole("button", { name: "Raise dispute" }));
    expect(onSubmit).toHaveBeenCalledWith("duplicate");
  });
});

describe("RoundUpRuleTile", () => {
  it("toggles the rule", () => {
    const onToggle = vi.fn();
    render(<RoundUpRuleTile onToggle={onToggle} />);
    expect(screen.getByText("₹312 saved this month")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("switch", { name: "Round up rule" }));
    expect(onToggle).toHaveBeenCalledWith(false);
    expect(screen.getByText("Round ups paused")).toBeInTheDocument();
  });
});

describe("CashbackTierProgress", () => {
  it("shows the current tier and distance to the next", () => {
    render(<CashbackTierProgress />);
    expect(screen.getByText(/Gold tier - 2% cashback/)).toBeInTheDocument();
    expect(screen.getByText(/32,500 more spend to reach Platinum/)).toBeInTheDocument();
    expect(screen.getByRole("progressbar")).toBeInTheDocument();
  });
});


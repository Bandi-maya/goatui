import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import {
  BalanceCard,
  FinanceTransactionList,
  TransactionDetailSheet,
  BudgetCategoryBars,
  CreditCardVisual,
  TransferForm,
  SpendingBreakdown,
  InvoiceListPanel,
  PaymentScheduleList,
  CurrencyConverter,
  PortfolioHoldingsList,
  SavingsGoalRing,
  CashflowBars,
  UpcomingBillsPanel,
  SplitExpenseCard,
} from "../src";

describe("BalanceCard", () => {
  it("hides and shows the balance", () => {
    const onHideChange = vi.fn();
    render(<BalanceCard balance={2450.75} onHideChange={onHideChange} />);
    expect(screen.getByText("$2,450.75")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Hide balance" }));
    expect(onHideChange).toHaveBeenCalledWith(true);
    expect(screen.getByText("••••••")).toBeInTheDocument();
  });
  it("shows a negative trend chip", () => {
    render(<BalanceCard balance={100} changePct={-2.5} />);
    expect(screen.getByText(/-2.5%/)).toBeInTheDocument();
  });
});

describe("FinanceTransactionList", () => {
  it("groups by day, signs amounts and opens a transaction", () => {
    const onOpen = vi.fn();
    render(<FinanceTransactionList onOpen={onOpen} />);
    expect(screen.getByText("+$3200.00")).toBeInTheDocument();
    expect(screen.getByText("−$18.40")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Swiggy/ }));
    expect(onOpen).toHaveBeenCalledWith("t1");
  });
});


describe("BudgetCategoryBars", () => {
  it("flags over-budget categories", () => {
    render(<BudgetCategoryBars />);
    expect(screen.getByText("1 category is over budget")).toBeInTheDocument();
    expect(screen.getByRole("meter", { name: "Fun budget" })).toHaveAttribute("aria-valuenow", "210");
  });
});

describe("CreditCardVisual", () => {
  it("freezes and unfreezes", () => {
    const onFrozenChange = vi.fn();
    render(<CreditCardVisual onFrozenChange={onFrozenChange} />);
    fireEvent.click(screen.getByRole("button", { name: "Freeze card" }));
    expect(onFrozenChange).toHaveBeenCalledWith(true);
    expect(screen.getByText("Frozen")).toBeInTheDocument();
  });
});

describe("TransferForm", () => {
  it("blocks over-balance amounts and submits a valid transfer", async () => {
    const onTransfer = vi.fn();
    render(<TransferForm onTransfer={onTransfer} />);
    fireEvent.change(screen.getByLabelText("Amount"), { target: { value: "99999" } });
    expect(screen.getByRole("button", { name: /Send transfer|Send \$/ })).toBeDisabled();
    fireEvent.change(screen.getByLabelText("Amount"), { target: { value: "100" } });
    fireEvent.click(screen.getByRole("button", { name: "Send $100.00" }));
    await waitFor(() => expect(onTransfer).toHaveBeenCalledWith({ fromId: "checking", toId: "savings", amount: 100, note: "" }));
  });
  it("swaps accounts", () => {
    render(<TransferForm />);
    fireEvent.click(screen.getByRole("button", { name: "Swap accounts" }));
    expect(screen.getByLabelText("From")).toHaveValue("savings");
  });
});

describe("SpendingBreakdown", () => {
  it("spotlights a slice and restores the total", () => {
    render(<SpendingBreakdown />);
    expect(screen.getByText("$1150")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Food/ }));
    expect(screen.getByText("$320")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Food/ }));
    expect(screen.getByText("$1150")).toBeInTheDocument();
  });
});

describe("InvoiceListPanel", () => {
  it("shows the outstanding total and opens an invoice", () => {
    const onOpen = vi.fn();
    render(<InvoiceListPanel onOpen={onOpen} />);
    expect(screen.getByText("$4,150")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Kite Works/ }));
    expect(onOpen).toHaveBeenCalledWith("INV-2039");
  });
});

describe("PaymentScheduleList", () => {
  it("pays an unscheduled bill and updates the due total", () => {
    const onPayNow = vi.fn();
    render(<PaymentScheduleList onPayNow={onPayNow} />);
    expect(screen.getByText("$1025.00")).toBeInTheDocument();
    fireEvent.click(screen.getAllByRole("button", { name: "Pay" })[0]);
    expect(onPayNow).toHaveBeenCalledWith("p3");
    expect(screen.getByText("$995.00")).toBeInTheDocument();
  });
});

describe("CurrencyConverter", () => {
  it("converts with the unit rate and swaps", () => {
    render(<CurrencyConverter defaultAmount={100} />);
    expect(screen.getByText(/INR 8,340.00/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Swap currencies" }));
    expect(screen.getByText(/USD 1.20/)).toBeInTheDocument();
  });
});

describe("PortfolioHoldingsList", () => {
  it("shows signed day changes and opens a holding", () => {
    const onOpen = vi.fn();
    render(<PortfolioHoldingsList onOpen={onOpen} />);
    expect(screen.getByText("-1.2%")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Apple Inc/ }));
    expect(onOpen).toHaveBeenCalledWith("h3");
  });
});

describe("SavingsGoalRing", () => {
  it("shows percent funded and quick-adds", () => {
    const onAddFunds = vi.fn();
    render(<SavingsGoalRing saved={1500} target={3000} onAddFunds={onAddFunds} />);
    expect(screen.getByText("50%")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "$50" }));
    expect(onAddFunds).toHaveBeenCalledWith(50);
  });
});

describe("CashflowBars", () => {
  it("shows the latest net and switches months", () => {
    render(<CashflowBars />);
    expect(screen.getByText("+$1,400")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("listitem", { name: /Jun:/ }));
    expect(screen.getByText("+$1,100")).toBeInTheDocument();
  });
});

describe("UpcomingBillsPanel", () => {
  it("labels overdue and pays a bill", () => {
    const onPay = vi.fn();
    render(<UpcomingBillsPanel onPay={onPay} />);
    expect(screen.getByText("2d overdue")).toBeInTheDocument();
    expect(screen.getByText("Due tomorrow")).toBeInTheDocument();
    fireEvent.click(screen.getAllByRole("button", { name: "Pay" })[0]);
    expect(onPay).toHaveBeenCalledWith("b1");
    expect(screen.getByText("Paid")).toBeInTheDocument();
  });
});

describe("SplitExpenseCard", () => {
  it("settles shares and tracks the collected strip", async () => {
    const onSettle = vi.fn();
    render(<SplitExpenseCard onSettle={onSettle} />);
    const strip = screen.getByText("collected", { exact: false });
    expect(strip.textContent).toContain("$24.50");
    fireEvent.click(screen.getAllByRole("button", { name: "Settle" })[0]);
    expect(onSettle).toHaveBeenCalledWith("s2");
    expect(screen.getByText("$49.00")).toBeInTheDocument();
  });
  it("shows all-paid state when every share is settled", () => {
    render(<SplitExpenseCard shares={[{ id: "x", name: "Arjun", initials: "AR", amount: 10, settled: true }]} total={10} />);
    expect(screen.getByText("Everyone has paid")).toBeInTheDocument();
  });
});

describe("restored tests (recovered from worker patches)", () => {
  it("renders facts and reports", () => {
    const onReport = vi.fn();
    render(<TransactionDetailSheet onReport={onReport} />);
    expect(screen.getByText("TXN-90412")).toBeInTheDocument();
    expect(screen.getByText("−$18.40")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Report a problem" }));
    expect(onReport).toHaveBeenCalledWith("TXN-90412");
  });
});

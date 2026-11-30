import { render, screen, fireEvent } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import {
  CardNumberField,
  ExpressCheckoutRow,
  SecureCheckoutStrip,
  InvoiceDownloadRow,
  InstallmentPlanPicker,
  CheckoutAddonsList,
  GiftOptionsCard,
  CreditApplyRow,
  SplitPaymentPanel,
  AddressConfirmCard,
  BankTransferCard,
  CodOptionCard,
} from "../src";

describe("CardNumberField", () => {
  it("formats the card number in groups of four and detects Visa", () => {
    render(<CardNumberField />);
    const input = screen.getByLabelText(/card number/i);
    fireEvent.change(input, { target: { value: "4242424242424242" } });
    expect((input as HTMLInputElement).value).toBe("4242 4242 4242 4242");
    expect(screen.getByText(/visa looks good/i)).toBeTruthy();
  });
  it("flags a number that fails the Luhn check", () => {
    render(<CardNumberField />);
    const input = screen.getByLabelText(/card number/i);
    fireEvent.change(input, { target: { value: "4242424242424241" } });
    expect(screen.getByText(/does not check out/i)).toBeTruthy();
  });
});

describe("ExpressCheckoutRow", () => {
  it("calls onSelect with the chosen wallet", () => {
    const onExpress = vi.fn();
    render(<ExpressCheckoutRow onExpress={onExpress} />);
    fireEvent.click(screen.getByRole("button", { name: /gpay/i }));
    expect(onExpress).toHaveBeenCalledWith("gpay");
  });
});

describe("SecureCheckoutStrip", () => {
  it("renders the assurance badges", () => {
    render(<SecureCheckoutStrip />);
    expect(screen.getByText(/256-bit/i)).toBeTruthy();
  });
});

describe("InvoiceDownloadRow", () => {
  it("calls onDownload", () => {
    const onDownload = vi.fn();
    render(<InvoiceDownloadRow onDownload={onDownload} />);
    fireEvent.click(screen.getByRole("button", { name: /download/i }));
    expect(onDownload).toHaveBeenCalled();
  });
});

describe("InstallmentPlanPicker", () => {
  it("selects a plan and reports its id", () => {
    const onChange = vi.fn();
    render(<InstallmentPlanPicker onChange={onChange} />);
    fireEvent.click(screen.getByLabelText(/12 x/i));
    expect(onChange).toHaveBeenCalledWith("em-3");
  });
});

describe("CheckoutAddonsList", () => {
  it("computes the price delta from selected addons", () => {
    const onChange = vi.fn();
    render(<CheckoutAddonsList onChange={onChange} />);
    fireEvent.click(screen.getByLabelText(/priority dispatch/i));
    // default has Rs 79 selected; adding 49 -> 128
    expect(onChange).toHaveBeenCalledWith(expect.arrayContaining(["ad-2"]), 128);
  });
});

describe("GiftOptionsCard", () => {
  it("counts gift message characters", () => {
    render(<GiftOptionsCard />);
    fireEvent.change(screen.getByLabelText(/gift message/i), { target: { value: "Happy birthday" } });
    expect(screen.getByText("14/200")).toBeTruthy();
  });
});

describe("CreditApplyRow", () => {
  it("shows the remaining total after applying credit", () => {
    render(<CreditApplyRow credit={640} orderTotal={5499} />);
    fireEvent.click(screen.getByRole("switch", { name: /apply credit/i }));
    expect(screen.getByText(/remaining to pay/i)).toBeTruthy();
    expect(screen.getByText(/4,859/)).toBeTruthy();
  });
});

describe("SplitPaymentPanel", () => {
  it("allocates the remainder to the second method", () => {
    const onChange = vi.fn();
    render(<SplitPaymentPanel total={5499} onChange={onChange} />);
    fireEvent.change(screen.getByLabelText(/amount on visa/i), { target: { value: "2000" } });
    expect(onChange).toHaveBeenCalledWith({ "sp-1": 2000, "sp-2": 3499 });
  });
});

describe("AddressConfirmCard", () => {
  it("selects the entered address over the suggested one", () => {
    const onSelect = vi.fn();
    render(<AddressConfirmCard onSelect={onSelect} />);
    fireEvent.click(screen.getByLabelText(/you entered/i));
    expect(onSelect).toHaveBeenCalledWith("entered");
  });
});

describe("BankTransferCard", () => {
  it("shows a copied confirmation after copying details", () => {
    render(<BankTransferCard />);
    fireEvent.click(screen.getByRole("button", { name: /copy details/i }));
    expect(screen.getByText("Copied")).toBeTruthy();
  });
});

describe("CodOptionCard", () => {
  it("reveals the courier note when selected", () => {
    const onChange = vi.fn();
    render(<CodOptionCard onChange={onChange} />);
    fireEvent.click(screen.getByRole("checkbox", { name: /cash on delivery/i }));
    expect(onChange).toHaveBeenCalledWith(true);
    expect(screen.getByText(/exact change/i)).toBeTruthy();
  });
});

import * as React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import {
  CurrentPlanCard,
  PaymentMethodsCard,
  TeamMembersTable,
  ProfilePhotoCard,
  UpcomingInvoiceCard,
  SeatManagementCard,
  TaxIdCard,
  BillingContactsCard,
  FailedPaymentAlert,
  SpendingLimitCard,
  AutoRechargeCard,
  LanguageRegionCard,
} from "../src";

describe("CurrentPlanCard", () => {
  it("renders plan details and fires upgrade", () => {
    const onUpgrade = vi.fn();
    const onManage = vi.fn();
    render(<CurrentPlanCard onUpgrade={onUpgrade} onManage={onManage} />);
    expect(screen.getByText("Growth")).toBeTruthy();
    expect(screen.getByText("1 Jan 2027")).toBeTruthy();
    expect(screen.getByText("25 seats")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Upgrade" }));
    expect(onUpgrade).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByRole("button", { name: "Manage" }));
    expect(onManage).toHaveBeenCalledTimes(1);
  });
});

describe("PaymentMethodsCard", () => {
  it("shows default badge and fires set-default and remove", () => {
    const onSetDefault = vi.fn();
    const onRemove = vi.fn();
    render(<PaymentMethodsCard onSetDefault={onSetDefault} onRemove={onRemove} />);
    expect(screen.getByText("Default")).toBeTruthy();
    const makeDefault = screen.getAllByRole("button", { name: "Make default" });
    expect(makeDefault.length).toBe(2);
    fireEvent.click(makeDefault[0]);
    expect(onSetDefault).toHaveBeenCalledWith("pm-2");
    fireEvent.click(screen.getByLabelText("Remove Visa ending 4242"));
    expect(onRemove).toHaveBeenCalledWith("pm-1");
  });
});

describe("TeamMembersTable", () => {
  it("changes roles, hides remove for the current user", () => {
    const onRoleChange = vi.fn();
    const onRemove = vi.fn();
    render(<TeamMembersTable onRoleChange={onRoleChange} onRemove={onRemove} />);
    expect(screen.getByText("(you)")).toBeTruthy();
    expect(screen.queryByLabelText("Remove Bandi Maya")).toBeNull();
    fireEvent.change(screen.getByLabelText("Role for Dev Patel"), { target: { value: "Admin" } });
    expect(onRoleChange).toHaveBeenCalledWith("u-3", "Admin");
    fireEvent.click(screen.getByLabelText("Remove Lena Kim"));
    expect(onRemove).toHaveBeenCalledWith("u-4");
  });
});

describe("ProfilePhotoCard", () => {
  it("renders initials fallback and uploads a chosen file", () => {
    const onUpload = vi.fn();
    render(<ProfilePhotoCard onUpload={onUpload} />);
    expect(screen.getByText("BM")).toBeTruthy();
    expect(screen.queryByRole("button", { name: /Remove/ })).toBeNull();
    const file = new File(["img"], "me.png", { type: "image/png" });
    fireEvent.change(screen.getByLabelText("Choose a profile photo"), { target: { files: [file] } });
    expect(onUpload).toHaveBeenCalledWith(file);
  });
});

describe("UpcomingInvoiceCard", () => {
  it("renders lines, proration note and computed total", () => {
    const onView = vi.fn();
    render(<UpcomingInvoiceCard onView={onView} />);
    expect(screen.getByText("Dec 2026")).toBeTruthy();
    expect(screen.getByText("Proration credit")).toBeTruthy();
    // 4999 + 897 - 450 = 5446
    expect(screen.getByText("Rs 5,446")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: /View billing history/ }));
    expect(onView).toHaveBeenCalledTimes(1);
  });
});

describe("SeatManagementCard", () => {
  it("gates confirm until the count changes and reports the new count", () => {
    const onSeatsChange = vi.fn();
    render(<SeatManagementCard used={18} total={25} onSeatsChange={onSeatsChange} />);
    expect(screen.queryByRole("button", { name: "Confirm" })).toBeNull();
    fireEvent.click(screen.getByLabelText("Add a seat"));
    fireEvent.click(screen.getByLabelText("Add a seat"));
    fireEvent.click(screen.getByRole("button", { name: "Confirm" }));
    expect(onSeatsChange).toHaveBeenCalledWith(27);
  });

  it("never drops below the used seat count", () => {
    render(<SeatManagementCard used={25} total={25} />);
    const remove = screen.getByLabelText("Remove a seat") as HTMLButtonElement;
    expect(remove.disabled).toBe(true);
  });
});

describe("TaxIdCard", () => {
  it("rejects a malformed GSTIN and accepts a valid one", () => {
    const onAdd = vi.fn();
    render(<TaxIdCard onAdd={onAdd} />);
    fireEvent.change(screen.getByLabelText("Country"), { target: { value: "India" } });
    fireEvent.change(screen.getByLabelText("ID type"), { target: { value: "GSTIN" } });
    fireEvent.change(screen.getByLabelText("Tax ID number"), { target: { value: "nope" } });
    fireEvent.click(screen.getByRole("button", { name: /Add/ }));
    expect(screen.getByRole("alert").textContent).toMatch(/valid GSTIN/);
    expect(onAdd).not.toHaveBeenCalled();
    fireEvent.change(screen.getByLabelText("Tax ID number"), { target: { value: "29ABCDE1234F1Z5" } });
    fireEvent.click(screen.getByRole("button", { name: /Add/ }));
    expect(onAdd).toHaveBeenCalledWith({ country: "India", label: "GSTIN", value: "29ABCDE1234F1Z5" });
  });
});

describe("BillingContactsCard", () => {
  it("validates the email and fires add", () => {
    const onAdd = vi.fn();
    render(<BillingContactsCard onAdd={onAdd} />);
    fireEvent.change(screen.getByLabelText("Billing email"), { target: { value: "not-an-email" } });
    fireEvent.click(screen.getByRole("button", { name: /Add/ }));
    expect(screen.getByRole("alert")).toBeTruthy();
    expect(onAdd).not.toHaveBeenCalled();
    fireEvent.change(screen.getByLabelText("Billing email"), { target: { value: "cfo@studio.example" } });
    fireEvent.click(screen.getByRole("button", { name: /Add/ }));
    expect(onAdd).toHaveBeenCalledWith("cfo@studio.example");
  });
});

describe("FailedPaymentAlert", () => {
  it("fires retry and update actions and dismisses", () => {
    const onRetry = vi.fn();
    const onUpdateCard = vi.fn();
    const onDismiss = vi.fn();
    render(<FailedPaymentAlert onRetry={onRetry} onUpdateCard={onUpdateCard} onDismiss={onDismiss} />);
    expect(screen.getByRole("alert")).toBeTruthy();
    expect(screen.getByText("INV-2026-1184")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Update payment method" }));
    expect(onUpdateCard).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByRole("button", { name: /Retry now/ }));
    expect(onRetry).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByLabelText("Dismiss payment alert"));
    expect(onDismiss).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole("alert")).toBeNull();
  });
});

describe("SpendingLimitCard", () => {
  it("keeps save disabled until the draft is a changed positive number", () => {
    const onSave = vi.fn();
    render(<SpendingLimitCard spent={3200} limit={5000} onSave={onSave} />);
    const save = screen.getByRole("button", { name: "Save" }) as HTMLButtonElement;
    expect(save.disabled).toBe(true);
    fireEvent.change(screen.getByLabelText("Monthly spending limit"), { target: { value: "-10" } });
    expect(save.disabled).toBe(true);
    expect(screen.getByRole("alert")).toBeTruthy();
    fireEvent.change(screen.getByLabelText("Monthly spending limit"), { target: { value: "8000" } });
    expect(save.disabled).toBe(false);
    fireEvent.click(save);
    expect(onSave).toHaveBeenCalledWith(8000);
  });
});

describe("AutoRechargeCard", () => {
  it("toggles the switch and reports settings changes", () => {
    const onChange = vi.fn();
    render(<AutoRechargeCard onChange={onChange} />);
    const toggle = screen.getByRole("switch", { name: "Auto recharge" });
    expect(toggle.getAttribute("aria-checked")).toBe("true");
    fireEvent.click(toggle);
    expect(toggle.getAttribute("aria-checked")).toBe("false");
    expect(onChange).toHaveBeenCalledWith(expect.objectContaining({ enabled: false }));
    expect((screen.getByLabelText("Recharge amount") as HTMLInputElement).disabled).toBe(true);
  });
});

describe("LanguageRegionCard", () => {
  it("emits a merged settings object on any select change", () => {
    const onChange = vi.fn();
    render(<LanguageRegionCard onChange={onChange} />);
    fireEvent.change(screen.getByLabelText("Display currency"), { target: { value: "USD ($)" } });
    expect(onChange).toHaveBeenCalledWith(
      expect.objectContaining({ currency: "USD ($)", language: "English (India)" })
    );
  });
});

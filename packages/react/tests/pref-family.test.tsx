import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { PrefThemePicker, PrefLocaleRow, PrefShortcutRow, PrefQuietHours, PrefDataExportCard, PrefConnectedAppRow, PrefSessionRow, PrefTwoFactorSteps, PrefPhotoCard, PrefDeleteAccountCard, PrefA11yOptions, PrefStorageRow, prefFormatBytes, prefIsQuietNow, prefQuietLabel, prefKeyCombo, prefIsValidOtp } from "../src/prefs";

const key = (o: Partial<{ key: string; ctrlKey: boolean; metaKey: boolean; altKey: boolean; shiftKey: boolean }>) => ({ key: "a", ctrlKey: false, metaKey: false, altKey: false, shiftKey: false, ...o });

describe("pref utils", () => {
  it("formats bytes", () => {
    expect(prefFormatBytes(0)).toBe("0 B");
    expect(prefFormatBytes(-5)).toBe("0 B");
    expect(prefFormatBytes(NaN)).toBe("0 B");
    expect(prefFormatBytes(999)).toBe("999 B");
    expect(prefFormatBytes(1500)).toBe("1.5 KB");
    expect(prefFormatBytes(1_500_000)).toBe("1.5 MB");
    expect(prefFormatBytes(250_000_000)).toBe("250 MB");
    expect(prefFormatBytes(5e15)).toBe("5000 TB");
  });
  it("quiet hours across midnight and same day", () => {
    const at = (h: number, m = 0) => new Date(2026, 0, 1, h, m);
    expect(prefIsQuietNow("22:00", "07:00", at(23))).toBe(true);
    expect(prefIsQuietNow("22:00", "07:00", at(6, 59))).toBe(true);
    expect(prefIsQuietNow("22:00", "07:00", at(7))).toBe(false);
    expect(prefIsQuietNow("22:00", "07:00", at(12))).toBe(false);
    expect(prefIsQuietNow("13:00", "15:00", at(14))).toBe(true);
    expect(prefIsQuietNow("13:00", "15:00", at(15))).toBe(false);
    expect(prefIsQuietNow("08:00", "08:00", at(8))).toBe(false);
    expect(prefIsQuietNow("", "08:00", at(8))).toBe(false);
    expect(prefIsQuietNow("25:00", "08:00", at(8))).toBe(false);
  });
  it("labels quiet hours", () => {
    expect(prefQuietLabel("22:00", "07:00")).toBe("10:00 PM to 7:00 AM (next day)");
    expect(prefQuietLabel("00:30", "12:00")).toBe("12:30 AM to 12:00 PM");
    expect(prefQuietLabel("x", "07:00")).toBe("");
  });
  it("builds key combos", () => {
    expect(prefKeyCombo(key({ key: "k", ctrlKey: true, shiftKey: true }))).toBe("Ctrl+Shift+K");
    expect(prefKeyCombo(key({ key: " " }))).toBe("Space");
    expect(prefKeyCombo(key({ key: "ArrowUp", altKey: true }))).toBe("Alt+ArrowUp");
    expect(prefKeyCombo(key({ key: "Shift", shiftKey: true }))).toBeNull();
  });
  it("validates otp", () => {
    expect(prefIsValidOtp("123456")).toBe(true);
    expect(prefIsValidOtp("12345")).toBe(false);
    expect(prefIsValidOtp("12345a")).toBe(false);
  });
});

describe("PrefThemePicker", () => {
  const options = [{ id: "light", label: "Light", swatches: ["#ffffff", "#111111"] }, { id: "dark", label: "Dark", swatches: ["#0a0a0a", "#fafafa"] }, { id: "sys", label: "System", swatches: ["#ffffff", "#0a0a0a"] }];
  it("selects by click and arrows, one tab stop", async () => {
    const fn = vi.fn();
    render(<PrefThemePicker options={options} defaultValue="light" onValueChange={fn} />);
    const r = screen.getAllByRole("radio");
    expect(r.map((x) => x.tabIndex)).toEqual([0, -1, -1]);
    r[0].focus();
    await userEvent.keyboard("{ArrowRight}");
    expect(fn).toHaveBeenLastCalledWith("dark");
    expect(screen.getByRole("radio", { name: "Dark" })).toBeChecked();
    expect(screen.getByRole("radiogroup", { name: "Theme" })).toBeInTheDocument();
  });
  it("controlled value stays put, empty renders nothing", () => {
    const { container, rerender } = render(<PrefThemePicker options={options} value="sys" />);
    expect(screen.getByRole("radio", { name: "System" })).toBeChecked();
    rerender(<PrefThemePicker options={[]} />);
    expect(container).toBeEmptyDOMElement();
  });
});

describe("PrefLocaleRow", () => {
  it("labels and reports both selects", async () => {
    const l = vi.fn(), r = vi.fn();
    render(<PrefLocaleRow languages={[{ value: "en", label: "English" }, { value: "hi", label: "Hindi" }]} regions={[{ value: "IN", label: "India" }, { value: "US", label: "United States" }]} language="en" region="IN" onLanguageChange={l} onRegionChange={r} preview="29/11/2026" />);
    await userEvent.selectOptions(screen.getByLabelText("Language"), "hi");
    await userEvent.selectOptions(screen.getByLabelText("Region"), "US");
    expect(l).toHaveBeenCalledWith("hi");
    expect(r).toHaveBeenCalledWith("US");
    expect(screen.getByText("29/11/2026")).toBeInTheDocument();
  });
});

describe("PrefShortcutRow", () => {
  it("captures the next key, ignores modifiers, Escape cancels", async () => {
    const fn = vi.fn();
    render(<PrefShortcutRow label="Open search" combo="Ctrl+K" onRebind={fn} />);
    expect(screen.getByText("Ctrl")).toBeInTheDocument();
    const b = screen.getByRole("button", { name: "Rebind Open search" });
    await userEvent.click(b);
    expect(screen.getByRole("button", { name: "Press new keys for Open search" })).toHaveTextContent("Press keys...");
    await userEvent.keyboard("{Shift}");
    expect(fn).not.toHaveBeenCalled();
    await userEvent.keyboard("{Escape}");
    expect(screen.getByRole("button", { name: "Rebind Open search" })).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Rebind Open search" }));
    await userEvent.keyboard("{Control>}{Shift>}p{/Shift}{/Control}");
    expect(fn).toHaveBeenCalledWith("Ctrl+Shift+P");
    expect(screen.getByRole("button", { name: "Rebind Open search" })).toBeInTheDocument();
  });
  it("shows Not set, reset and conflict", async () => {
    const reset = vi.fn();
    const { rerender } = render(<PrefShortcutRow label="Go home" onRebind={() => {}} onReset={reset} />);
    expect(screen.getByText("Not set")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Reset Go home" })).toBeNull();
    rerender(<PrefShortcutRow label="Go home" combo="G" onReset={reset} conflict="Already used by Search." />);
    await userEvent.click(screen.getByRole("button", { name: "Reset Go home" }));
    expect(reset).toHaveBeenCalled();
    expect(screen.getByRole("alert")).toHaveTextContent("Already used");
  });
});

describe("PrefQuietHours", () => {
  it("toggles, edits times, describes the range", () => {
    const fn = vi.fn();
    const { rerender } = render(<PrefQuietHours value={{ enabled: false, start: "22:00", end: "07:00" }} onChange={fn} />);
    expect(screen.getByLabelText("From")).toBeDisabled();
    expect(screen.queryByRole("status")).toBeNull();
    fireEvent.click(screen.getByRole("switch"));
    expect(fn).toHaveBeenCalledWith({ enabled: true, start: "22:00", end: "07:00" });
    rerender(<PrefQuietHours value={{ enabled: true, start: "22:00", end: "07:00" }} onChange={fn} now={new Date(2026, 0, 1, 23, 0)} />);
    expect(screen.getByRole("status")).toHaveTextContent("Quiet 10:00 PM to 7:00 AM (next day). Quiet now.");
    fireEvent.change(screen.getByLabelText("To"), { target: { value: "06:30" } });
    expect(fn).toHaveBeenLastCalledWith({ enabled: true, start: "22:00", end: "06:30" });
    rerender(<PrefQuietHours value={{ enabled: true, start: "08:00", end: "08:00" }} onChange={fn} />);
    expect(screen.getByRole("status")).toHaveTextContent("nothing is paused");
  });
});

describe("PrefDataExportCard", () => {
  it("covers each state", async () => {
    const fn = vi.fn();
    const { rerender } = render(<PrefDataExportCard status="idle" onRequest={fn} />);
    await userEvent.click(screen.getByRole("button", { name: "Request export" }));
    expect(fn).toHaveBeenCalledTimes(1);
    rerender(<PrefDataExportCard status="pending" onRequest={fn} note="Requested Nov 29" />);
    expect(screen.getByRole("button", { name: "Requested" })).toBeDisabled();
    expect(screen.getByText("Requested Nov 29")).toBeInTheDocument();
    rerender(<PrefDataExportCard status="failed" onRequest={fn} />);
    expect(screen.getByRole("alert")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Try again" })).toBeEnabled();
    rerender(<PrefDataExportCard status="ready" onRequest={fn} downloadHref="/x.zip" />);
    expect(screen.getByRole("link", { name: "Download" })).toHaveAttribute("href", "/x.zip");
    expect(screen.queryByRole("button")).toBeNull();
  });
});

describe("PrefConnectedAppRow", () => {
  it("asks twice before revoking, Cancel and Escape back out", async () => {
    const fn = vi.fn();
    render(<PrefConnectedAppRow name="Calendar Sync" scopes={["Read events", "Write events"]} connected="Connected Oct 12" onRevoke={fn} />);
    expect(screen.getByText("Write events")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Revoke access for Calendar Sync" }));
    expect(fn).not.toHaveBeenCalled();
    await userEvent.click(screen.getByRole("button", { name: "Cancel" }));
    await userEvent.click(screen.getByRole("button", { name: "Revoke access for Calendar Sync" }));
    await userEvent.keyboard("{Escape}");
    expect(screen.getByRole("button", { name: "Revoke access for Calendar Sync" })).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Revoke access for Calendar Sync" }));
    await userEvent.click(screen.getByRole("button", { name: "Confirm revoke" }));
    expect(fn).toHaveBeenCalledTimes(1);
  });
  it("says so with no scopes and no revoke handler", () => {
    render(<PrefConnectedAppRow name="Zed" />);
    expect(screen.getByText("No special access.")).toBeInTheDocument();
    expect(screen.queryByRole("button")).toBeNull();
  });
});

describe("PrefSessionRow", () => {
  it("current session has a label and no sign-out", async () => {
    const fn = vi.fn();
    const { rerender } = render(<PrefSessionRow device="MacBook" location="Hyderabad" lastActive="Active now" current onSignOut={fn} />);
    expect(screen.getByText("This device")).toBeInTheDocument();
    expect(screen.queryByRole("button")).toBeNull();
    rerender(<PrefSessionRow device="iPhone" location="Pune" lastActive="2 days ago" onSignOut={fn} />);
    expect(screen.getByText("Pune · 2 days ago")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Sign out iPhone" }));
    expect(fn).toHaveBeenCalled();
  });
});

describe("PrefTwoFactorSteps", () => {
  it("walks the three steps, digits only, verify gated", async () => {
    const verify = vi.fn(), done = vi.fn();
    const { rerender } = render(<PrefTwoFactorSteps secret="ABCD EFGH" onVerify={verify} recoveryCodes={["aaaa-1111", "bbbb-2222"]} onDone={done} />);
    expect(screen.getByText("Step 1 of 3")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "I have an app" }));
    expect(screen.getByText("Step 2 of 3")).toBeInTheDocument();
    expect(screen.getByText("ABCD EFGH")).toBeInTheDocument();
    const input = screen.getByLabelText("6-digit code");
    await userEvent.type(input, "12a34");
    expect(input).toHaveValue("1234");
    expect(screen.getByRole("button", { name: "Verify" })).toBeDisabled();
    await userEvent.type(input, "56{Enter}");
    expect(verify).toHaveBeenCalledWith("123456");
    rerender(<PrefTwoFactorSteps secret="ABCD EFGH" onVerify={verify} verified recoveryCodes={["aaaa-1111", "bbbb-2222"]} onDone={done} />);
    expect(screen.getByText("Step 3 of 3")).toBeInTheDocument();
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
    await userEvent.click(screen.getByRole("button", { name: "I saved them" }));
    expect(done).toHaveBeenCalled();
  });
  it("shows a verification error on the field", async () => {
    render(<PrefTwoFactorSteps secret="K" onVerify={() => {}} error="That code did not work." />);
    await userEvent.click(screen.getByRole("button", { name: "I have an app" }));
    expect(screen.getByRole("alert")).toHaveTextContent("did not work");
    expect(screen.getByLabelText("6-digit code")).toHaveAttribute("aria-invalid", "true");
  });
});

describe("PrefPhotoCard", () => {
  it("adjusts and saves, disabled with no photo", async () => {
    const save = vi.fn(), change = vi.fn(), rm = vi.fn();
    const { rerender } = render(<PrefPhotoCard onSave={save} />);
    expect(screen.getByText("No photo")).toBeInTheDocument();
    expect(screen.getByLabelText("Zoom")).toBeDisabled();
    expect(screen.getByRole("button", { name: "Save" })).toBeDisabled();
    rerender(<PrefPhotoCard src="/me.jpg" onSave={save} onValueChange={change} onRemove={rm} />);
    fireEvent.change(screen.getByLabelText("Zoom"), { target: { value: "2" } });
    expect(change).toHaveBeenCalledWith({ zoom: 2, x: 50, y: 50 });
    await userEvent.click(screen.getByRole("button", { name: "Save" }));
    expect(save).toHaveBeenCalledWith({ zoom: 2, x: 50, y: 50 });
    await userEvent.click(screen.getByRole("button", { name: "Remove" }));
    expect(rm).toHaveBeenCalled();
    expect(screen.getByAltText("Profile photo preview")).toBeInTheDocument();
  });
});

describe("PrefDeleteAccountCard", () => {
  it("enables only on an exact match", async () => {
    const fn = vi.fn();
    render(<PrefDeleteAccountCard confirmText="delete maya" onDelete={fn} />);
    const b = screen.getByRole("button", { name: "Delete my account" });
    expect(b).toBeDisabled();
    await userEvent.type(screen.getByLabelText(/Type/), "Delete maya");
    expect(b).toBeDisabled();
    await userEvent.clear(screen.getByLabelText(/Type/));
    await userEvent.type(screen.getByLabelText(/Type/), "delete maya");
    expect(b).toBeEnabled();
    await userEvent.click(b);
    expect(fn).toHaveBeenCalledTimes(1);
  });
  it("busy state disables and never double fires", async () => {
    const fn = vi.fn();
    render(<PrefDeleteAccountCard confirmText="x" onDelete={fn} deleting />);
    expect(screen.getByRole("button", { name: "Deleting..." })).toBeDisabled();
    await userEvent.type(screen.getByLabelText(/Type/), "x{Enter}");
    expect(fn).not.toHaveBeenCalled();
  });
});

describe("PrefA11yOptions", () => {
  it("toggles by switch, disabled stays off", async () => {
    const fn = vi.fn();
    render(<PrefA11yOptions onChange={fn} options={[{ id: "motion", label: "Reduce motion", description: "Fewer animations", checked: false }, { id: "contrast", label: "High contrast", checked: true }, { id: "x", label: "Locked", checked: false, disabled: true }]} />);
    expect(screen.getByRole("group", { name: "Accessibility" })).toBeInTheDocument();
    await userEvent.click(screen.getByRole("switch", { name: /Reduce motion/ }));
    expect(fn).toHaveBeenCalledWith("motion", true);
    await userEvent.click(screen.getByRole("switch", { name: /High contrast/ }));
    expect(fn).toHaveBeenLastCalledWith("contrast", false);
    expect(screen.getByRole("switch", { name: /Locked/ })).toBeDisabled();
  });
});

describe("PrefStorageRow", () => {
  it("shows usage, segments, no warning under 90", () => {
    render(<PrefStorageRow used={2_500_000_000} total={10_000_000_000} segments={[{ id: "a", label: "Photos", bytes: 1_500_000_000 }]} />);
    expect(screen.getByText("2.5 GB of 10 GB")).toBeInTheDocument();
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "25");
    expect(screen.getByText("Photos 1.5 GB")).toBeInTheDocument();
    expect(screen.queryByRole("status")).toBeNull();
  });
  it("warns near full, clamps, handles zero total", async () => {
    const manage = vi.fn();
    const { rerender } = render(<PrefStorageRow used={95} total={100} onManage={manage} />);
    expect(screen.getByRole("status")).toHaveTextContent("Almost full");
    await userEvent.click(screen.getByRole("button", { name: "Manage storage" }));
    expect(manage).toHaveBeenCalled();
    rerender(<PrefStorageRow used={500} total={100} />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "100");
    rerender(<PrefStorageRow used={5} total={0} />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "0");
  });
});

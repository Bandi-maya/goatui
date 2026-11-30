import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import {
  ThemeSwatchPicker,
  DensitySelector,
  FontSizeSlider,
  ShortcutEditorRow,
  ConnectedAppsList,
  TwoFactorSetupCard,
  PasskeyManagerRow,
  LanguagePickerList,
  DataUsageToggles,
  AccessibilityOptionsPanel,
  ImportExportSettingsCard,
  ResetDefaultsConfirm,
} from "../src";

describe("ThemeSwatchPicker", () => {
  it("selects a theme and previews on hover", () => {
    const onSelect = vi.fn();
    render(<ThemeSwatchPicker onSelect={onSelect} />);
    expect(screen.getByText("Daybreak preview")).toBeInTheDocument();
    const ember = screen.getByRole("radio", { name: /Ember/ });
    fireEvent.mouseEnter(ember);
    expect(screen.getByText("Ember preview")).toBeInTheDocument();
    fireEvent.click(ember);
    expect(onSelect).toHaveBeenCalledWith("ember");
    expect(ember).toHaveAttribute("aria-checked", "true");
  });
});

describe("DensitySelector", () => {
  it("picks compact", () => {
    const onChange = vi.fn();
    render(<DensitySelector onChange={onChange} />);
    fireEvent.click(screen.getByRole("radio", { name: /compact/i }));
    expect(onChange).toHaveBeenCalledWith("compact");
    expect(screen.getByRole("radio", { name: /compact/i })).toHaveAttribute("aria-checked", "true");
  });
});

describe("FontSizeSlider", () => {
  it("moves with the slider and presets", () => {
    const onChange = vi.fn();
    render(<FontSizeSlider onChange={onChange} />);
    const slider = screen.getByRole("slider", { name: "Text size in pixels" });
    fireEvent.change(slider, { target: { value: "18" } });
    expect(onChange).toHaveBeenCalledWith(18);
    expect(screen.getByText("18px")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Small" }));
    expect(onChange).toHaveBeenCalledWith(13);
  });
});

describe("ShortcutEditorRow", () => {
  it("records a new shortcut and resets", () => {
    const onChange = vi.fn();
    render(<ShortcutEditorRow onChange={onChange} />);
    fireEvent.click(screen.getByRole("button", { name: "Edit" }));
    const row = screen.getByText(/Press the new shortcut/).closest("div")!.parentElement!;
    fireEvent.keyDown(row, { key: "J", ctrlKey: true });
    expect(onChange).toHaveBeenCalledWith(["Ctrl", "J"]);
    fireEvent.click(screen.getByRole("button", { name: "Reset shortcut to default" }));
    expect(onChange).toHaveBeenCalledWith(["Ctrl", "K"]);
  });
});

describe("ConnectedAppsList", () => {
  it("revokes with inline confirm", async () => {
    const onRevoke = vi.fn();
    render(<ConnectedAppsList onRevoke={onRevoke} />);
    fireEvent.click(screen.getAllByRole("button", { name: "Revoke" })[2]);
    fireEvent.click(screen.getByRole("button", { name: "Confirm" }));
    expect(onRevoke).toHaveBeenCalledWith("analytics");
    await waitFor(() => expect(screen.queryByText("Acme Analytics")).not.toBeInTheDocument());
  });
});



describe("LanguagePickerList", () => {
  it("searches and selects", () => {
    const onSelect = vi.fn();
    render(<LanguagePickerList onSelect={onSelect} />);
    fireEvent.change(screen.getByLabelText("Search languages"), { target: { value: "tel" } });
    expect(screen.getByText("తెలుగు")).toBeInTheDocument();
    expect(screen.queryByText("Deutsch")).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("option", { name: /Telugu/ }));
    expect(onSelect).toHaveBeenCalledWith("te");
  });
});

describe("DataUsageToggles", () => {
  it("toggles one setting and essential-only mode", () => {
    const onChange = vi.fn();
    const onModeChange = vi.fn();
    render(<DataUsageToggles onChange={onChange} onModeChange={onModeChange} />);
    const personalization = screen.getByRole("switch", { name: "Personalization" });
    fireEvent.click(personalization);
    expect(onChange).toHaveBeenCalledWith("personalization", true);
    fireEvent.click(screen.getByRole("radio", { name: "Essential only" }));
    expect(onModeChange).toHaveBeenCalledWith("essential");
    expect(screen.getByRole("switch", { name: "Usage analytics" })).toHaveAttribute("aria-checked", "false");
  });
});

describe("AccessibilityOptionsPanel", () => {
  it("flips options and reflects them in the preview", () => {
    const onChange = vi.fn();
    render(<AccessibilityOptionsPanel onChange={onChange} />);
    fireEvent.click(screen.getByRole("switch", { name: "Always underline links" }));
    expect(onChange).toHaveBeenCalledWith(expect.objectContaining({ underlineLinks: true }));
    const link = screen.getByRole("link", { name: "your public pages" });
    expect(link.className).toContain("underline");
    fireEvent.click(screen.getByRole("switch", { name: "Larger text" }));
    expect(onChange).toHaveBeenCalledWith(expect.objectContaining({ largerText: true }));
  });
});

describe("ImportExportSettingsCard", () => {
  it("exports the checked scopes", () => {
    const onExport = vi.fn();
    render(<ImportExportSettingsCard onExport={onExport} />);
    fireEvent.click(screen.getByLabelText("Notifications"));
    fireEvent.click(screen.getByRole("button", { name: /Export/ }));
    expect(onExport).toHaveBeenCalledWith(["appearance", "shortcuts"]);
  });
});

describe("ResetDefaultsConfirm", () => {
  it("requires the confirm word and finishes", async () => {
    const onReset = vi.fn().mockResolvedValue(undefined);
    render(<ResetDefaultsConfirm onReset={onReset} />);
    const confirmBtn = screen.getByRole("button", { name: "Reset everything" });
    expect(confirmBtn).toBeDisabled();
    fireEvent.change(screen.getByLabelText(/Type RESET to confirm/), { target: { value: "reset" } });
    expect(confirmBtn).toBeEnabled();
    fireEvent.click(confirmBtn);
    await waitFor(() => expect(screen.getByText("Back to defaults")).toBeInTheDocument());
    expect(onReset).toHaveBeenCalledTimes(1);
  });
});

describe("restored tests (recovered from worker patches)", () => {
  it("walks scan, verify and codes", async () => {
    const onVerify = vi.fn().mockResolvedValue(undefined);
    const onDone = vi.fn();
    render(<TwoFactorSetupCard onVerify={onVerify} onDone={onDone} />);
    fireEvent.click(screen.getByRole("button", { name: "Continue" }));
    await waitFor(() => expect(screen.getByRole("button", { name: "Verify" })).toBeInTheDocument());
    fireEvent.click(screen.getByRole("button", { name: "Verify" }));
    expect(screen.getByText("Enter the 6-digit code from your app.")).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText(/Enter the 6-digit code/), { target: { value: "123456" } });
    fireEvent.click(screen.getByRole("button", { name: "Verify" }));
    await waitFor(() => expect(onVerify).toHaveBeenCalledWith("123456"));
    await waitFor(() => expect(screen.getByText("8f3k-29dm")).toBeInTheDocument());
    fireEvent.click(screen.getByRole("button", { name: "Done" }));
    expect(onDone).toHaveBeenCalledTimes(1);
  });

  it("renames and removes with confirm", () => {
    const onRename = vi.fn();
    const onRemove = vi.fn();
    render(<PasskeyManagerRow onRename={onRename} onRemove={onRemove} />);
    fireEvent.click(screen.getByRole("button", { name: "MacBook Pro Touch ID" }));
    fireEvent.change(screen.getByLabelText("Passkey name"), { target: { value: "Office Mac" } });
    fireEvent.click(screen.getByRole("button", { name: "Save name" }));
    expect(onRename).toHaveBeenCalledWith("Office Mac");
    fireEvent.click(screen.getByRole("button", { name: /Remove passkey/ }));
    fireEvent.click(screen.getByRole("button", { name: "Remove" }));
    expect(onRemove).toHaveBeenCalledTimes(1);
  });
});

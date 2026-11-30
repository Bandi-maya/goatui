import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import {
  CookieCategoryRow,
  DataDownloadRow,
  ConnectedAccountScopes,
  AdPersonalizationCard,
  RetentionPicker,
  PrivacyCheckupCard,
  LocationSharingCard,
  DataDeletionBanner,
  ThirdPartyAppRow,
  PrivacyLabelChips,
  SecurityKeyStepCard,
} from "../src";

describe("Privacy and data controls extras", () => {
  it("CookieCategoryRow toggles a category and reports it", () => {
    const onChange = vi.fn();
    render(<CookieCategoryRow name="Analytics cookies" defaultEnabled onChange={onChange} />);
    const sw = screen.getByRole("switch", { name: /analytics cookies/i });
    expect(sw).toHaveAttribute("aria-checked", "true");
    fireEvent.click(sw);
    expect(onChange).toHaveBeenCalledWith(false);
  });

  it("CookieCategoryRow locks required categories without a switch", () => {
    render(<CookieCategoryRow name="Strictly necessary" required />);
    expect(screen.queryByRole("switch")).not.toBeInTheDocument();
    expect(screen.getByLabelText(/strictly necessary always on/i)).toBeInTheDocument();
  });

  it("DataDownloadRow shows status and download action when ready", () => {
    const onDownload = vi.fn();
    render(<DataDownloadRow status="ready" expiresIn="6 days" onDownload={onDownload} />);
    expect(screen.getByText(/ready to download/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /download/i }));
    expect(onDownload).toHaveBeenCalled();
  });

  it("DataDownloadRow shows processing text and requests export when none", () => {
    render(<DataDownloadRow status="processing" />);
    expect(screen.getByText(/preparing your data/i)).toBeInTheDocument();
    const onRequest = vi.fn();
    render(<DataDownloadRow status="not-requested" onRequest={onRequest} />);
    fireEvent.click(screen.getByRole("button", { name: /request export/i }));
    expect(onRequest).toHaveBeenCalled();
  });

  it("ConnectedAccountScopes lists scopes and supports disconnect", () => {
    const onDisconnect = vi.fn();
    render(
      <ConnectedAccountScopes
        provider="Google"
        scopes={[{ id: "email", label: "Read your email" }]}
        onDisconnect={onDisconnect}
      />,
    );
    expect(screen.getByText("Read your email")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /disconnect/i }));
    expect(onDisconnect).toHaveBeenCalled();
  });

  it("AdPersonalizationCard toggles personalization on", () => {
    const onChange = vi.fn();
    render(<AdPersonalizationCard onChange={onChange} />);
    const sw = screen.getByRole("switch", { name: /ad personalization/i });
    expect(sw).toHaveAttribute("aria-checked", "false");
    fireEvent.click(sw);
    expect(onChange).toHaveBeenCalledWith(true);
  });

  it("RetentionPicker selects an option as radio", () => {
    const onChange = vi.fn();
    render(<RetentionPicker onChange={onChange} />);
    const opt = screen.getByRole("radio", { name: "90 days" });
    fireEvent.click(opt);
    expect(onChange).toHaveBeenCalledWith("90d");
    expect(opt).toHaveAttribute("aria-checked", "true");
  });

  it("PrivacyCheckupCard shows step progress and score", () => {
    render(<PrivacyCheckupCard step={2} totalSteps={5} score={72} />);
    expect(screen.getByText(/step 2 of 5/i)).toBeInTheDocument();
    expect(screen.getByTestId("checkup-score")).toHaveTextContent("72");
  });

  it("LocationSharingCard picks a mode", () => {
    const onChange = vi.fn();
    render(<LocationSharingCard onChange={onChange} />);
    const off = screen.getByRole("radio", { name: /off/i });
    fireEvent.click(off);
    expect(onChange).toHaveBeenCalledWith("off");
    expect(off).toHaveAttribute("aria-checked", "true");
  });

  it("DataDeletionBanner announces alert and supports undo", () => {
    const onUndo = vi.fn();
    render(<DataDeletionBanner onUndo={onUndo} />);
    expect(screen.getByRole("alert")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /undo deletion/i }));
    expect(onUndo).toHaveBeenCalled();
  });

  it("ThirdPartyAppRow revokes access", () => {
    const onRevoke = vi.fn();
    render(<ThirdPartyAppRow appName="Figma" onRevoke={onRevoke} />);
    fireEvent.click(screen.getByRole("button", { name: /revoke access/i }));
    expect(onRevoke).toHaveBeenCalled();
  });

  it("PrivacyLabelChips renders tone-coded chips", () => {
    render(<PrivacyLabelChips labels={[{ id: "x", label: "Data never sold", tone: "good" }]} />);
    const chip = screen.getByText("Data never sold");
    expect(chip).toHaveAttribute("data-tone", "good");
  });

  it("SecurityKeyStepCard advances on action when active", () => {
    const onAction = vi.fn();
    render(<SecurityKeyStepCard status="active" onAction={onAction} />);
    fireEvent.click(screen.getByRole("button", { name: /i touched the key/i }));
    expect(onAction).toHaveBeenCalled();
  });

  it("SecurityKeyStepCard hides action when done", () => {
    render(<SecurityKeyStepCard status="done" onAction={vi.fn()} />);
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });
});

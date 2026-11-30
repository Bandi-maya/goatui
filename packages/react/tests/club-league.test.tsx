import * as React from "react";
import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { render, screen, fireEvent } from "@testing-library/react";

import { PitchAndRefereeRow } from "../src/components/pitch-and-referee-row";
import { SubsRotationRow } from "../src/components/subs-rotation-row";
import { LiftShareRow } from "../src/components/lift-share-row";
import { EndOfSeasonAwardsRow } from "../src/components/end-of-season-awards-row";
import { CupDrawRow } from "../src/components/cup-draw-row";
import { PlayerTransferRow } from "../src/components/player-transfer-row";
import { ClubFinesRow } from "../src/components/club-fines-row";
import { NewSigningRow } from "../src/components/new-signing-row";
import { FriendlyRequestRow } from "../src/components/friendly-request-row";
import { PitchInspectionRow } from "../src/components/pitch-inspection-row";
import { GoalkeeperRotaRow } from "../src/components/goalkeeper-rota-row";
import { MatchBallSponsorRow } from "../src/components/match-ball-sponsor-row";

describe("amateur sports team and club league management UI", () => {
  it("PitchAndRefereeRow confirms the booking", () => {
    render(<PitchAndRefereeRow />);
    fireEvent.click(screen.getByRole("button", { name: /confirm the pitch booking/i }));
    expect(screen.getByRole("status").textContent).toMatch(/ref fee/i);
  });

  it("SubsRotationRow shows the rotation plan", () => {
    render(<SubsRotationRow />);
    fireEvent.click(screen.getByRole("button", { name: /see the rotation plan/i }));
    expect(screen.getByText(/half-time on the left/i)).toBeTruthy();
    expect(screen.getByRole("status").textContent).toMatch(/team sheet/i);
  });

  it("LiftShareRow picks a driver", () => {
    render(<LiftShareRow />);
    fireEvent.click(screen.getByRole("button", { name: /sanjay/i }));
    expect(screen.getByRole("status").textContent).toMatch(/north side/i);
  });

  it("EndOfSeasonAwardsRow lists the categories", () => {
    render(<EndOfSeasonAwardsRow />);
    fireEvent.click(screen.getByRole("button", { name: /see the categories/i }));
    expect(screen.getByText(/most improved/i)).toBeTruthy();
    expect(screen.getByRole("status").textContent).toMatch(/voting slips/i);
  });

  it("CupDrawRow accepts the fixture", () => {
    render(<CupDrawRow />);
    fireEvent.click(screen.getByRole("button", { name: /accept the fixture/i }));
    expect(screen.getByRole("status").textContent).toMatch(/fixture list/i);
  });

  it("PlayerTransferRow flips to departures", () => {
    render(<PlayerTransferRow />);
    fireEvent.click(screen.getByRole("button", { name: /departures/i }));
    expect(screen.getByText(/aberdeen/i)).toBeTruthy();
    expect(screen.getByRole("status").textContent).toMatch(/shirt number/i);
  });

  it("ClubFinesRow adds a fine and updates the pot", () => {
    render(<ClubFinesRow />);
    expect(screen.getByText(/£23.50/)).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: /own up to a fine/i }));
    expect(screen.getByText(/£24.00/)).toBeTruthy();
  });

  it("NewSigningRow welcomes the new lad", () => {
    render(<NewSigningRow />);
    fireEvent.click(screen.getByRole("button", { name: /give him a welcome/i }));
    expect(screen.getByRole("status").textContent).toMatch(/good bibs/i);
  });

  it("FriendlyRequestRow picks a club", () => {
    render(<FriendlyRequestRow />);
    fireEvent.click(screen.getByRole("button", { name: /railway arms/i }));
    expect(screen.getByRole("status").textContent).toMatch(/rings their sec/i);
  });

  it("PitchInspectionRow subscribes to the decision", () => {
    render(<PitchInspectionRow />);
    fireEvent.click(screen.getByRole("button", { name: /text me the decision/i }));
    expect(screen.getByRole("status").textContent).toMatch(/had your tea/i);
  });

  it("GoalkeeperRotaRow takes a volunteer", () => {
    render(<GoalkeeperRotaRow />);
    fireEvent.click(screen.getByRole("button", { name: /volunteer for a week/i }));
    expect(screen.getByRole("status").textContent).toMatch(/owes you a pint/i);
  });

  it("MatchBallSponsorRow sponsors the ball", () => {
    render(<MatchBallSponsorRow />);
    fireEvent.click(screen.getByRole("button", { name: /sponsor this week's ball/i }));
    expect(screen.getByRole("status").textContent).toMatch(/brown envelope/i);
  });

  it("all twelve render from props on the server", () => {
    const html = renderToStaticMarkup(
      <div>
        <PitchAndRefereeRow pitch="Pitch 1" />
        <SubsRotationRow note="everyone plays" />
        <LiftShareRow opponent="Oldcastle" />
        <EndOfSeasonAwardsRow when="Saturday 20 June" />
        <CupDrawRow opponent="Northgate" />
        <PlayerTransferRow ins={[{ player: "Jo", detail: "signed" }]} />
        <ClubFinesRow pot="£10.00" />
        <NewSigningRow player="Ravi" />
        <FriendlyRequestRow date="the 29th" />
        <PitchInspectionRow when="9:00" />
        <GoalkeeperRotaRow note="gloves in the bag" />
        <MatchBallSponsorRow fixture="the derby" />
      </div>
    );
    expect(html).toMatch(/Oldcastle/);
    expect(html).toMatch(/Northgate/);
    expect(html).toMatch(/Ravi/);
  });
});
